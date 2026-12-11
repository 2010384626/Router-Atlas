import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { addStop, type Me, type TripDetail, type TripListItem, toSnapshot } from "@route-atlas/core"
import { eq } from "drizzle-orm"
import { jwtVerify, SignJWT } from "jose"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import * as Y from "yjs"
import { createApp } from "../app"
import { SESSION_SECONDS } from "../auth/session"
import { createDatabase, type ServerDatabase } from "../db/client"
import { identityTransfers, tripDocs, tripMembers, trips, users } from "../db/schema"
import { parseServerEnv, type ServerEnv } from "../env"

let directory: string
let database: ServerDatabase
let app: ReturnType<typeof createApp>
let env: ServerEnv
let clock: number

beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), "route-atlas-server-"))
  clock = Date.now()
  env = parseServerEnv({
    NODE_ENV: "test",
    SESSION_SECRET: "only-for-tests-at-least-32-characters",
    PUBLIC_ORIGIN: "http://localhost:5174",
    GEO_PROVIDER: "mock",
  })
  database = createDatabase(join(directory, "test.db"))
  app = createApp({ env, database, now: () => clock })
})

afterEach(async () => {
  await app.collab.destroy()
  database.close()
  const target = resolve(directory)
  if (
    !target.startsWith(`${resolve(tmpdir())}\\route-atlas-server-`) &&
    !target.startsWith(`${resolve(tmpdir())}/route-atlas-server-`)
  ) {
    throw new Error("Unexpected test directory")
  }
  rmSync(target, { recursive: true, force: true })
  vi.restoreAllMocks()
})

function request(path: string, method = "GET", cookie?: string, body?: unknown) {
  return app.request(`/api${path}`, {
    method,
    headers: {
      ...(cookie ? { Cookie: cookie } : {}),
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  })
}

async function guest(locale: "zh-CN" | "en" = "en") {
  const response = await request("/auth/guest", "POST", undefined, { locale })
  expect(response.status).toBe(201)
  const cookie = response.headers.get("set-cookie")?.split(";")[0]
  if (!cookie) throw new Error("Missing test session")
  return { cookie, user: (await response.json()) as Me, response }
}

async function createTrip(cookie: string, title = "A trip") {
  const response = await request("/trips", "POST", cookie, {
    title,
    region: { name: "成都", lat: 30.65712349, lng: 104.06545678 },
  })
  expect(response.status).toBe(201)
  const { id } = (await response.json()) as { id: string }
  return id
}

async function detail(cookie: string, id: string) {
  const response = await request(`/trips/${id}`, "GET", cookie)
  expect(response.status).toBe(200)
  return response.json() as Promise<TripDetail>
}

function token(url: string | undefined): string {
  if (!url) throw new Error("Missing test invitation")
  return new URL(url).pathname.split("/").at(-1) ?? ""
}

async function expectError(response: Response, status: number, code: string) {
  expect(response.status).toBe(status)
  expect(await response.json()).toEqual({ error: { code, message: expect.any(String) } })
}

const credentials = { username: "Cloud_User-1", password: "a private sample password" }
function responseCookie(response: Response): string {
  const cookie = response.headers.get("set-cookie")?.split(";")[0]
  if (!cookie) throw new Error("Missing test session")
  return cookie
}
async function roles(cookie: string) {
  const response = await request("/trips", "GET", cookie)
  expect(response.status).toBe(200)
  const items = (await response.json()) as TripListItem[]
  return Object.fromEntries(items.map(({ id, role }) => [id, role]))
}
async function transfer(cookie: string) {
  const response = await request("/me/transfer", "POST", cookie)
  expect(response.status).toBe(201)
  return ((await response.json()) as { token: string }).token
}

describe("M12 accounts with independent cookie jars and temporary SQLite", () => {
  it("blocks cross-site session changes and keeps same-origin access through a dev proxy", async () => {
    for (const site of ["cross-site", "same-site"]) {
      for (const action of ["register", "login", "logout"]) {
        const denied = await app.request(`/api/auth/${action}`, {
          method: "POST",
          headers: { origin: "https://other.example", "sec-fetch-site": site },
        })
        await expectError(denied, 403, "FORBIDDEN")
        expect(denied.headers.has("set-cookie")).toBe(false)
      }
    }
    await expectError(
      await app.request("/api/auth/logout", {
        method: "POST",
        headers: { origin: "https://other.example" },
      }),
      403,
      "FORBIDDEN",
    )
    const local = await app.request("/api/auth/guest", {
      method: "POST",
      headers: {
        origin: "http://127.0.0.1:5173",
        "sec-fetch-site": "same-origin",
        "content-type": "application/json",
      },
      body: JSON.stringify({ locale: "en" }),
    })
    expect(local.status).toBe(201)
  })
  it("upgrades the guest in place, retires legacy cookies and QR grants, and returns only a public profile", async () => {
    const prior = await guest()
    const issuedAt = Math.floor(clock / 1_000)
    const legacy = `ra_session=${await new SignJWT({ uid: prior.user.id })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuer("route-atlas")
      .setAudience("route-atlas/session")
      .setIssuedAt(issuedAt)
      .setExpirationTime(issuedAt + SESSION_SECONDS)
      .sign(new TextEncoder().encode(env.SESSION_SECRET))}`
    expect(await (await request("/me", "GET", legacy)).json()).toEqual({
      ...prior.user,
      isGuest: true,
      username: null,
    })
    const trip = await createTrip(legacy)
    const staleGrant = await transfer(prior.cookie)
    const registered = await request("/auth/register", "POST", legacy, {
      ...credentials,
      nickname: "  A traveler  ",
    })
    expect(registered.status).toBe(201)
    const me = {
      id: prior.user.id,
      color: prior.user.color,
      nickname: "A traveler",
      username: "cloud_user-1",
      isGuest: false,
    }
    expect(await registered.json()).toEqual(me)
    const cookie = responseCookie(registered)
    expect(await (await request("/auth/guest", "POST", cookie, { locale: "en" })).json()).toEqual(
      me,
    )
    expect(await roles(cookie)).toEqual({ [trip]: "owner" })
    for (const old of [legacy, prior.cookie]) {
      await expectError(await request("/me", "GET", old), 401, "UNAUTHORIZED")
      await expectError(await request("/me/transfer", "POST", old), 401, "UNAUTHORIZED")
    }
    await expectError(
      await request(`/auth/transfer/${staleGrant}`, "POST"),
      400,
      "TRANSFER_INVALID",
    )
    // The old signed guest uid still exists in users, but cannot be upgraded again or
    // used to migrate the registered user's trips into a different authenticated account.
    const alternate = { ...credentials, username: "other-observer" }
    await expectError(
      await request("/auth/register", "POST", legacy, alternate),
      401,
      "UNAUTHORIZED",
    )
    expect((await request("/auth/register", "POST", undefined, alternate)).status).toBe(201)
    const alternateLogin = await request("/auth/login", "POST", prior.cookie, alternate)
    expect(await roles(responseCookie(alternateLogin))).toEqual({})
    const recovered = await request("/auth/guest", "POST", legacy, { locale: "en" })
    expect(recovered.status).toBe(201)
    expect(await recovered.json()).toMatchObject({ isGuest: true, username: null })
    const nextGrant = await transfer(cookie)
    const claimed = await request(`/auth/transfer/${nextGrant}`, "POST")
    expect(await claimed.json()).toEqual(me)
    const phone = responseCookie(claimed)
    const logout = await request("/auth/logout", "POST", cookie)
    expect(logout.status).toBe(204)
    expect(await logout.text()).toBe("")
    expect(logout.headers.get("set-cookie")).toMatch(/ra_session=;.*Max-Age=0/i)
    expect(await roles(phone)).toEqual({ [trip]: "owner" })
    const fresh = await guest()
    expect(fresh.user).toMatchObject({ username: null, isGuest: true })
    expect(await roles(fresh.cookie)).toEqual({})
    const otherDevice = await request("/auth/login", "POST", fresh.cookie, credentials)
    expect(otherDevice.status).toBe(200)
    expect(await otherDevice.json()).toEqual(me)
    expect(await roles(responseCookie(otherDevice))).toEqual({ [trip]: "owner" })
  })

  it("rejects invalid input, case-folded duplicate names and unknown/wrong credentials without moving the guest", async () => {
    const browser = await guest()
    const id = await createTrip(browser.cookie)
    const created = await request("/auth/register", "POST", undefined, credentials)
    expect(((await created.json()) as Me).nickname).toBe("cloud_user-1")
    await expectError(
      await request("/auth/register", "POST", browser.cookie, {
        ...credentials,
        username: "CLOUD_USER-1",
      }),
      409,
      "USERNAME_TAKEN",
    )
    await expectError(
      await request("/auth/register", "POST", browser.cookie, {
        ...credentials,
        password: "short",
      }),
      400,
      "INVALID_REQUEST",
    )
    const wrong = await request("/auth/login", "POST", browser.cookie, {
      ...credentials,
      password: "incorrect password",
    })
    const unknown = await request("/auth/login", "POST", browser.cookie, {
      ...credentials,
      username: "unknown-user",
    })
    expect(wrong.status).toBe(401)
    expect(unknown.status).toBe(401)
    expect(await wrong.json()).toEqual(await unknown.json())
    expect(wrong.headers.has("set-cookie")).toBe(false)
    await expectError(
      await request("/auth/login", "POST", browser.cookie, { ...credentials, password: "bad" }),
      401,
      "INVALID_CREDENTIALS",
    )
    expect(await roles(browser.cookie)).toEqual({ [id]: "owner" })
    expect(await (await request("/me", "GET", browser.cookie)).json()).toEqual(browser.user)
  })

  it("atomically unions trips and memberships without lowering either side's higher role", async () => {
    const account = await request("/auth/register", "POST", undefined, credentials)
    const me = (await account.json()) as Me
    const a = responseCookie(account)
    const b = await guest()
    const host = await guest()
    const grant = await transfer(b.cookie)
    const ownedA = await createTrip(a)
    const ownedB = await createTrip(b.cookie)
    const sharedA = await createTrip(host.cookie)
    const sharedB = await createTrip(host.cookie)
    const sharedC = await createTrip(host.cookie)
    const sharedD = await createTrip(host.cookie)
    const joinRole = async (
      owner: string,
      id: string,
      member: string,
      mode: "editUrl" | "viewUrl",
    ) => {
      const link = (await detail(owner, id))[mode]
      expect((await request(`/join/${token(link)}`, "POST", member)).status).toBe(200)
    }
    await joinRole(a, ownedA, b.cookie, "editUrl")
    await joinRole(b.cookie, ownedB, a, "viewUrl")
    await joinRole(host.cookie, sharedA, b.cookie, "editUrl")
    await joinRole(host.cookie, sharedA, a, "viewUrl")
    await joinRole(host.cookie, sharedB, b.cookie, "viewUrl")
    await joinRole(host.cookie, sharedB, a, "editUrl")
    await joinRole(host.cookie, sharedC, b.cookie, "viewUrl")
    await joinRole(host.cookie, sharedD, b.cookie, "editUrl")
    const login = await request("/auth/login", "POST", b.cookie, credentials)
    expect(login.status).toBe(200)
    expect(await login.json()).toEqual(me)
    const expected = {
      [ownedA]: "owner",
      [ownedB]: "owner",
      [sharedA]: "editor",
      [sharedB]: "editor",
      [sharedC]: "viewer",
      [sharedD]: "editor",
    }
    expect(await roles(a)).toEqual(expected)
    expect(await roles(responseCookie(login))).toEqual(expected)
    expect(database.db.select().from(trips).where(eq(trips.id, ownedB)).get()?.ownerId).toBe(me.id)
    expect(
      database.db.select().from(tripMembers).where(eq(tripMembers.userId, b.user.id)).all(),
    ).toEqual([])
    await expectError(await request("/me", "GET", b.cookie), 401, "UNAUTHORIZED")
    await expectError(await request(`/auth/transfer/${grant}`, "POST"), 400, "TRANSFER_INVALID")
  })

  it("does not transfer a registered account's or an expired guest's trips", async () => {
    const a = responseCookie(await request("/auth/register", "POST", undefined, credentials))
    const bCred = { ...credentials, username: "another-account" }
    const b = responseCookie(await request("/auth/register", "POST", undefined, bCred))
    const idA = await createTrip(a)
    const idB = await createTrip(b)
    await expectError(
      await request("/auth/register", "POST", a, { ...credentials, username: "unwanted-account" }),
      403,
      "FORBIDDEN",
    )
    const switched = await request("/auth/login", "POST", a, bCred)
    expect(await roles(responseCookie(switched))).toEqual({ [idB]: "owner" })
    expect(await roles(a)).toEqual({ [idA]: "owner" })
    const old = await guest()
    const oldTrip = await createTrip(old.cookie)
    clock += (SESSION_SECONDS + 1) * 1000
    const login = await request("/auth/login", "POST", old.cookie, credentials)
    expect(login.status).toBe(200)
    expect(await roles(responseCookie(login))).toEqual({ [idA]: "owner" })
    expect(database.db.select().from(trips).where(eq(trips.id, oldTrip)).get()?.ownerId).toBe(
      old.user.id,
    )
  })

  it("serializes concurrent registrations and competing claims on the same guest", async () => {
    const browser = await guest()
    const registrations = await Promise.all(
      ["cloud_user-1", "CLOUD_USER-1"].map((username) =>
        request("/auth/register", "POST", browser.cookie, { ...credentials, username }),
      ),
    )
    expect(registrations.map((r) => r.status).sort()).toEqual([201, 409])
    const a = responseCookie(registrations.find((r) => r.ok) as Response)
    const bCred = { ...credentials, username: "other-account" }
    const b = responseCookie(await request("/auth/register", "POST", undefined, bCred))
    const guestToMerge = await guest()
    const id = await createTrip(guestToMerge.cookie)
    const claims = await Promise.all(
      [credentials, bCred].map((body) => request("/auth/login", "POST", guestToMerge.cookie, body)),
    )
    expect(claims.map((r) => r.status)).toEqual([200, 200])
    const granted = [await roles(a), await roles(b)].filter((trips) => trips[id] === "owner")
    expect(granted).toHaveLength(1)
  })

  it("rolls back ownership, members and credentials together when a merge cannot commit", async () => {
    const a = responseCookie(await request("/auth/register", "POST", undefined, credentials))
    const b = await guest()
    const id = await createTrip(b.cookie)
    const qr = await transfer(b.cookie)
    vi.spyOn(console, "error").mockImplementation(() => {})
    database.sqlite.exec(
      "CREATE TRIGGER reject_retire BEFORE DELETE ON users BEGIN SELECT RAISE(ABORT,'test'); END",
    )
    const failed = await request("/auth/login", "POST", b.cookie, credentials)
    await expectError(failed, 500, "INTERNAL")
    expect(failed.headers.has("set-cookie")).toBe(false)
    expect(await roles(a)).toEqual({})
    expect(await roles(b.cookie)).toEqual({ [id]: "owner" })
    expect(database.db.select().from(trips).where(eq(trips.id, id)).get()?.ownerId).toBe(b.user.id)
    expect((await request(`/auth/transfer/${qr}`, "POST")).status).toBe(200)
  })
})

describe("M4 identity and trip HTTP integration with temporary SQLite", () => {
  it("keeps health public and requires a valid persisted user for private APIs", async () => {
    expect((await request("/health")).status).toBe(200)
    await expectError(await request("/me"), 401, "UNAUTHORIZED")
    await expectError(await request("/trips", "GET", "ra_session=invalid"), 401, "UNAUTHORIZED")
    const identity = await guest()
    database.db.delete(users).where(eq(users.id, identity.user.id)).run()
    await expectError(await request("/me", "GET", identity.cookie), 401, "UNAUTHORIZED")
  })

  it("creates a localized guest once, with a 400 day HttpOnly session", async () => {
    const identity = await guest("zh-CN")
    expect(identity.user.nickname).toMatch(/^旅行者\d{4}$/)
    expect(identity.user.color).toBeGreaterThanOrEqual(0)
    expect(identity.user.color).toBeLessThan(8)
    const setCookie = identity.response.headers.get("set-cookie")
    expect(setCookie).toContain("HttpOnly")
    expect(setCookie).toContain("SameSite=Lax")
    expect(setCookie).toContain(`Max-Age=${SESSION_SECONDS}`)
    expect(setCookie).not.toContain("Secure")
    expect(identity.response.headers.get("cache-control")).toBe("no-store")
    const again = await request("/auth/guest", "POST", identity.cookie, { locale: "en" })
    expect(again.status).toBe(200)
    expect(await again.json()).toEqual(identity.user)
    expect(database.db.select().from(users).all()).toHaveLength(1)
    const { payload } = await jwtVerify(
      identity.cookie.slice("ra_session=".length),
      new TextEncoder().encode(env.SESSION_SECRET),
      { audience: "route-atlas/session" },
    )
    expect(payload.exp).toBe(Number(payload.iat) + SESSION_SECONDS)
  })

  it("sets Secure for HTTPS production and expires the session after 400 days", async () => {
    await app.collab.destroy()
    app = createApp({
      env: { ...env, NODE_ENV: "production", PUBLIC_ORIGIN: "https://route-atlas.example" },
      database,
      now: () => clock,
    })
    const identity = await guest()
    expect(identity.response.headers.get("set-cookie")).toContain("Secure")
    clock += (SESSION_SECONDS + 1) * 1000
    await expectError(await request("/me", "GET", identity.cookie), 401, "UNAUTHORIZED")
  })

  it("validates nickname and locale, malformed JSON and the 64 KB body limit", async () => {
    await expectError(
      await request("/auth/guest", "POST", undefined, { locale: "fr" }),
      400,
      "INVALID_REQUEST",
    )
    const identity = await guest()
    expect(identity.user.nickname).toMatch(/^Traveler \d{4}$/)
    await expectError(
      await request("/me", "PATCH", identity.cookie, { nickname: "  " }),
      400,
      "INVALID_REQUEST",
    )
    await expectError(
      await request("/me", "PATCH", identity.cookie, { nickname: "a".repeat(21) }),
      400,
      "INVALID_REQUEST",
    )
    const renamed = await request("/me", "PATCH", identity.cookie, { nickname: "  Traveler 🌍  " })
    expect(await renamed.json()).toEqual({ ...identity.user, nickname: "Traveler 🌍" })
    expect(await (await request("/me", "GET", identity.cookie)).json()).toEqual({
      ...identity.user,
      nickname: "Traveler 🌍",
    })
    await expectError(
      await app.request("/api/auth/guest", {
        method: "POST",
        body: "{",
        headers: { "Content-Type": "application/json" },
      }),
      400,
      "INVALID_REQUEST",
    )
    await expectError(
      await request("/me", "PATCH", identity.cookie, { nickname: "a".repeat(65_536) }),
      413,
      "PAYLOAD_TOO_LARGE",
    )
  })

  it("creates the trip, owner membership and a one-day document in one transaction", async () => {
    const identity = await guest()
    const id = await createTrip(identity.cookie)
    expect(id).toHaveLength(12)
    const found = await detail(identity.cookie, id)
    expect(found).toMatchObject({ id, title: "A trip", role: "owner" })
    expect(token(found.editUrl)).toHaveLength(22)
    expect(token(found.viewUrl)).toHaveLength(22)
    expect(found.editUrl).not.toBe(found.viewUrl)
    const doc = new Y.Doc()
    Y.applyUpdate(doc, Buffer.from(found.initialState, "base64"))
    const snapshot = toSnapshot(doc)
    expect(snapshot.days).toHaveLength(1)
    expect(snapshot.stopCount).toBe(0)
    expect(snapshot.meta).toMatchObject({
      title: "A trip",
      regionName: "成都",
      regionLat: 30.657123,
      regionLng: 104.065457,
    })
    doc.destroy()
    const listed = (await (
      await request("/trips", "GET", identity.cookie)
    ).json()) as TripListItem[]
    expect(listed).toEqual([
      {
        id,
        title: "A trip",
        regionName: "成都",
        dayCount: 1,
        stopCount: 0,
        role: "owner",
        updatedAt: clock,
      },
    ])
    await expectError(
      await request("/trips", "POST", identity.cookie, {
        title: "Bad",
        region: { name: "成都", lat: 100, lng: 104 },
      }),
      400,
      "INVALID_REQUEST",
    )
    expect(database.db.select().from(trips).all()).toHaveLength(1)
  })

  it("rolls back both trip and membership when storing the initial document fails", async () => {
    const identity = await guest()
    const log = vi.spyOn(console, "error").mockImplementation(() => {})
    database.sqlite.exec(
      "CREATE TRIGGER reject_doc BEFORE INSERT ON trip_docs BEGIN SELECT RAISE(ABORT, 'test'); END",
    )
    await expectError(
      await request("/trips", "POST", identity.cookie, {
        title: "Rollback",
        region: { name: "成都", lat: 30.65, lng: 104.06 },
      }),
      500,
      "INTERNAL",
    )
    expect(database.db.select().from(trips).all()).toHaveLength(0)
    expect(database.db.select().from(tripMembers).all()).toHaveLength(0)
    expect(log).toHaveBeenCalledWith("[server] unhandled request failure")
  })

  it("sorts trips by the member's most recent opening", async () => {
    const identity = await guest()
    const first = await createTrip(identity.cookie, "First")
    clock += 1000
    const second = await createTrip(identity.cookie, "Second")
    let list = (await (await request("/trips", "GET", identity.cookie)).json()) as TripListItem[]
    expect(list.map((trip) => trip.id)).toEqual([second, first])
    clock += 1000
    await detail(identity.cookie, first)
    list = (await (await request("/trips", "GET", identity.cookie)).json()) as TripListItem[]
    expect(list.map((trip) => trip.id)).toEqual([first, second])
  })

  it("returns 404 for all trip operations by a non-member", async () => {
    const owner = await guest()
    const outsider = await guest()
    const id = await createTrip(owner.cookie)
    for (const [suffix, method, body] of [
      ["", "GET", undefined],
      ["", "PATCH", { title: "No" }],
      ["", "DELETE", undefined],
      ["/duplicate", "POST", undefined],
      ["/leave", "POST", undefined],
      ["/share/rotate", "POST", undefined],
      ["/ws-token", "GET", undefined],
    ] as const) {
      await expectError(
        await request(`/trips/${id}${suffix}`, method, outsider.cookie, body),
        404,
        "NOT_FOUND",
      )
    }
    expect(await (await request("/trips", "GET", outsider.cookie)).json()).toEqual([])
  })

  it("joins by role, preserves higher permissions and restricts owner actions", async () => {
    const owner = await guest()
    const member = await guest()
    const id = await createTrip(owner.cookie)
    const invitations = await detail(owner.cookie, id)
    const view = token(invitations.viewUrl)
    const edit = token(invitations.editUrl)
    const joined = await request(`/join/${view}`, "POST", member.cookie)
    expect(await joined.json()).toEqual({ tripId: id })
    const viewerDetail = await detail(member.cookie, id)
    expect(viewerDetail.role).toBe("viewer")
    expect(viewerDetail).not.toHaveProperty("editUrl")
    expect(viewerDetail).not.toHaveProperty("viewUrl")
    await request(`/join/${edit}`, "POST", member.cookie)
    await request(`/join/${view}`, "POST", member.cookie)
    expect((await detail(member.cookie, id)).role).toBe("editor")
    expect((await detail(member.cookie, id)).editUrl).toBe(invitations.editUrl)
    await request(`/join/${view}`, "POST", owner.cookie)
    expect((await detail(owner.cookie, id)).role).toBe("owner")
    await expectError(
      await request(`/trips/${id}`, "PATCH", member.cookie, { title: "No" }),
      403,
      "FORBIDDEN",
    )
    await expectError(await request(`/trips/${id}`, "DELETE", member.cookie), 403, "FORBIDDEN")
    await expectError(
      await request(`/trips/${id}/share/rotate`, "POST", member.cookie),
      403,
      "FORBIDDEN",
    )
    await expectError(await request(`/trips/${id}/leave`, "POST", owner.cookie), 403, "FORBIDDEN")
    expect((await request(`/trips/${id}/leave`, "POST", member.cookie)).status).toBe(200)
    await expectError(await request(`/trips/${id}`, "GET", member.cookie), 404, "NOT_FOUND")
  })

  it("persists owner renames in both metadata and the Yjs document", async () => {
    const owner = await guest()
    const id = await createTrip(owner.cookie)
    clock += 1000
    expect(
      (await request(`/trips/${id}`, "PATCH", owner.cookie, { title: "  Renamed  " })).status,
    ).toBe(200)
    const found = await detail(owner.cookie, id)
    expect(found.title).toBe("Renamed")
    const doc = new Y.Doc()
    Y.applyUpdate(doc, Buffer.from(found.initialState, "base64"))
    expect(toSnapshot(doc).meta.title).toBe("Renamed")
    doc.destroy()
    const listed = (await (await request("/trips", "GET", owner.cookie)).json()) as TripListItem[]
    expect(listed[0]).toMatchObject({ title: "Renamed", updatedAt: clock })
  })

  it("duplicates the server document for any member under new ownership and invitation tokens", async () => {
    const owner = await guest()
    const viewer = await guest()
    const id = await createTrip(owner.cookie)
    const found = await detail(owner.cookie, id)
    const source = new Y.Doc()
    Y.applyUpdate(source, Buffer.from(found.initialState, "base64"))
    addStop(
      source,
      { poiId: "poi", name: "Place", address: "", poiSource: "mock", lat: 30.6, lng: 104.1 },
      { dayId: toSnapshot(source).days[0].id },
      owner.user.id,
    )
    database.db
      .update(tripDocs)
      .set({ state: Buffer.from(Y.encodeStateAsUpdate(source)) })
      .where(eq(tripDocs.tripId, id))
      .run()
    source.destroy()
    await request(`/join/${token(found.viewUrl)}`, "POST", viewer.cookie)
    const response = await request(`/trips/${id}/duplicate`, "POST", viewer.cookie)
    expect(response.status).toBe(201)
    const copy = (await response.json()) as { id: string }
    expect(copy.id).not.toBe(id)
    const copied = await detail(viewer.cookie, copy.id)
    expect(copied.role).toBe("owner")
    expect(copied.editUrl).not.toBe(found.editUrl)
    const copiedDoc = new Y.Doc()
    Y.applyUpdate(copiedDoc, Buffer.from(copied.initialState, "base64"))
    expect(toSnapshot(copiedDoc).days[0].stops[0].name).toBe("Place")
    copiedDoc.destroy()
    await expectError(await request(`/trips/${copy.id}`, "GET", owner.cookie), 404, "NOT_FOUND")
  })

  it("invalidates both rotated links, then soft deletion hides the trip and all invitations", async () => {
    const owner = await guest()
    const member = await guest()
    const id = await createTrip(owner.cookie)
    const before = await detail(owner.cookie, id)
    await request(`/join/${token(before.editUrl)}`, "POST", member.cookie)
    const rotated = await request(`/trips/${id}/share/rotate`, "POST", owner.cookie)
    expect(rotated.status).toBe(200)
    const links = (await rotated.json()) as { editUrl: string; viewUrl: string }
    for (const url of [before.editUrl, before.viewUrl]) {
      await expectError(
        await request(`/join/${token(url)}`, "POST", member.cookie),
        404,
        "INVITE_INVALID",
      )
    }
    expect((await detail(member.cookie, id)).role).toBe("editor")
    expect((await request(`/trips/${id}`, "DELETE", owner.cookie)).status).toBe(200)
    await expectError(await request(`/trips/${id}`, "GET", owner.cookie), 404, "NOT_FOUND")
    await expectError(
      await request(`/trips/${id}/ws-token`, "GET", member.cookie),
      404,
      "NOT_FOUND",
    )
    await expectError(
      await request(`/join/${token(links.viewUrl)}`, "POST", member.cookie),
      404,
      "INVITE_INVALID",
    )
    expect(await (await request("/trips", "GET", member.cookie)).json()).toEqual([])
    expect(database.db.select().from(trips).where(eq(trips.id, id)).get()?.deletedAt).toBe(clock)
    expect(database.db.select().from(tripDocs).where(eq(tripDocs.tripId, id)).get()).toBeDefined()
  })

  it("transfers identity once, replaces the target cookie and expires unused transfers in five minutes", async () => {
    const original = await guest()
    const target = await guest()
    const created = await request("/me/transfer", "POST", original.cookie)
    expect(created.status).toBe(201)
    const transfer = (await created.json()) as { token: string; url: string; expiresAt: number }
    expect(transfer.token).toHaveLength(32)
    expect(transfer.expiresAt).toBe(clock + 300_000)
    expect(transfer.url).toBe(`${env.PUBLIC_ORIGIN}/transfer/${transfer.token}`)
    const claimed = await request(`/auth/transfer/${transfer.token}`, "POST", target.cookie)
    expect(await claimed.json()).toEqual(original.user)
    const cookie = claimed.headers.get("set-cookie")?.split(";")[0]
    expect(await (await request("/me", "GET", cookie)).json()).toEqual(original.user)
    await expectError(
      await request(`/auth/transfer/${transfer.token}`, "POST"),
      400,
      "TRANSFER_INVALID",
    )
    const next = (await (await request("/me/transfer", "POST", original.cookie)).json()) as {
      token: string
    }
    clock += 300_000
    await expectError(
      await request(`/auth/transfer/${next.token}`, "POST"),
      400,
      "TRANSFER_INVALID",
    )
    expect(
      database.db
        .select()
        .from(identityTransfers)
        .where(eq(identityTransfers.token, next.token))
        .get()?.usedAt,
    ).toBeNull()
  })

  it("issues a five-minute role-bound websocket token that cannot authenticate HTTP requests", async () => {
    const owner = await guest()
    const viewer = await guest()
    const id = await createTrip(owner.cookie)
    const found = await detail(owner.cookie, id)
    await request(`/join/${token(found.viewUrl)}`, "POST", viewer.cookie)
    const response = await request(`/trips/${id}/ws-token`, "GET", viewer.cookie)
    const { token: jwt } = (await response.json()) as { token: string }
    const { payload } = await jwtVerify(jwt, new TextEncoder().encode(env.SESSION_SECRET), {
      algorithms: ["HS256"],
      issuer: "route-atlas",
      audience: "route-atlas/collab",
    })
    expect(payload).toMatchObject({ uid: viewer.user.id, tripId: id, role: "viewer" })
    expect(payload.exp).toBe(Number(payload.iat) + 300)
    await expectError(await request("/me", "GET", `ra_session=${jwt}`), 401, "UNAUTHORIZED")
  })

  it("enforces per-user geographic request limits and releases the sliding window", async () => {
    const first = await guest()
    const other = await guest()
    for (let count = 0; count < 60; count++) {
      expect((await request("/geo/suggest?q=test", "GET", first.cookie)).status).toBe(200)
    }
    await expectError(
      await request("/geo/suggest?q=test", "GET", first.cookie),
      429,
      "RATE_LIMITED",
    )
    expect((await request("/geo/suggest?q=test", "GET", other.cookie)).status).toBe(200)
    clock += 60_000
    expect((await request("/geo/suggest?q=test", "GET", first.cookie)).status).toBe(200)
  })
})
