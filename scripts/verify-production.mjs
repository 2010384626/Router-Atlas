// Run from the workspace: node --import tsx scripts/verify-production.mjs
// Uses the EXISTING apps/server/dist/index.js; never builds, starts Vite, or changes .env.
// The harness never reads .env. The real entry's env loader still runs; explicit child
// overrides neutralize its Tencent credentials and isolate every test-owned setting.
// HTTP cookies are sent manually on loopback: flags are checked, not browser HTTPS behavior.
// Windows kill(SIGTERM) is forceful. IPC invokes the real entry's SIGTERM handler instead;
// this is a shutdown-compatibility test, NOT an OS/container signal or M10 deployment test.
// Provider lifecycle follows the installed v4.9 API and e2e/m5-collab.spec.ts.

import { spawn } from "node:child_process"
import { randomBytes } from "node:crypto"
import { mkdtempSync, readdirSync, rmSync, statSync } from "node:fs"
import { createServer } from "node:net"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { isDeepStrictEqual } from "node:util"
import { HocuspocusProvider, HocuspocusProviderWebsocket } from "@hocuspocus/provider"
import {
  addDay,
  addStop,
  applyOrder,
  LOCAL_ORIGIN,
  OptimizeResponseSchema,
  PathResponseSchema,
  TRAVEL_MODES,
  toSnapshot,
  updateStop,
} from "@route-atlas/core"
import Database from "better-sqlite3"
import { WebSocket } from "ws"
import * as Y from "yjs"

const ROOT = fileURLToPath(new URL("..", import.meta.url))
const ENTRY = join(ROOT, "apps", "server", "dist", "index.js")
const DB_NAME = "verification.sqlite"
const EXCLUDED_PORTS = new Set([5173, 5174, 5175, 8787, 8788, 8790])
const PLACES = [
  { name: "Verification A", address: "", lat: 30.65, lng: 104.06 },
  { name: "Verification C", address: "", lat: 30.67, lng: 104.08 },
  { name: "Verification B", address: "", lat: 30.66, lng: 104.07 },
  { name: "Verification D", address: "", lat: 30.68, lng: 104.09 },
]
const POINTS = PLACES.map(({ lat, lng }) => ({ lat, lng }))
const RUN = new AbortController()
const children = new Set()
const clients = new Set()
let passed = 0
let stage = "setup"
let directory
let origin

// No server internals are replaced or imported by the parent. This child imports only the
// production bundle. Disconnect IPC before emitting the signal so IPC cannot keep it alive.
const BOOTSTRAP = `
const entry = import(process.argv[1])
let stopping = false
async function stop() {
  if (stopping) return
  stopping = true
  await entry
  if (process.connected) process.disconnect()
  process.emit("SIGTERM")
}
process.on("message", (message) => {
  if (message === "stop") void stop()
})
process.once("disconnect", () => void stop())
await entry
`

class VerificationFailure extends Error {}

function check(condition, message) {
  if (!condition) throw new VerificationFailure(message)
}

function equal(actual, expected, message) {
  // Unlike assert.deepEqual, failure diagnostics cannot dump cookies, tokens or coordinates.
  check(isDeepStrictEqual(actual, expected), message)
}

function pass(message) {
  passed++
  console.log(`PASS ${passed}: ${message}`)
}

function bounded(promise, label, milliseconds = 10_000, signal = RUN.signal) {
  return new Promise((resolve, reject) => {
    const finish = (callback, value) => {
      clearTimeout(timer)
      signal?.removeEventListener("abort", aborted)
      callback(value)
    }
    const aborted = () => finish(reject, new VerificationFailure(`${label}: interrupted`))
    const timer = setTimeout(
      () => finish(reject, new VerificationFailure(`${label}: timed out`)),
      milliseconds,
    )
    promise.then(
      (value) => finish(resolve, value),
      (error) => finish(reject, error),
    )
    signal?.addEventListener("abort", aborted, { once: true })
    if (signal?.aborted) aborted()
  })
}

async function until(emitter, events, predicate, label, milliseconds = 5_000) {
  let inspect
  const promise = new Promise((resolve, reject) => {
    inspect = () => {
      try {
        if (predicate()) resolve()
      } catch (error) {
        reject(error)
      }
    }
    for (const event of events) emitter.on(event, inspect)
    inspect()
  })
  try {
    await bounded(promise, label, milliseconds)
  } finally {
    for (const event of events) emitter.off(event, inspect)
  }
}

async function freePort() {
  // The OS selects a free ephemeral port; never bind or kill a known dev/e2e service.
  for (let attempt = 0; attempt < 5; attempt++) {
    const probe = createServer()
    try {
      await bounded(
        new Promise((resolve, reject) => {
          probe.once("error", reject)
          probe.listen(0, "127.0.0.1", resolve)
        }),
        "Allocate isolated port",
      )
      const address = probe.address()
      check(address && typeof address !== "string", "Missing ephemeral port")
      if (!EXCLUDED_PORTS.has(address.port)) return address.port
    } finally {
      await bounded(
        new Promise((resolve) => probe.close(resolve)),
        "Release port probe",
        5_000,
        null,
      )
    }
  }
  throw new VerificationFailure("Could not allocate an isolated port")
}

async function startServer(env) {
  const child = spawn(
    process.execPath,
    ["--input-type=module", "--eval", BOOTSTRAP, pathToFileURL(ENTRY).href],
    {
      cwd: directory,
      env,
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe", "ipc"],
    },
  )
  const record = { child, closed: false, result: null, stopped: false }
  children.add(record)
  record.exited = new Promise((resolve) => {
    child.once("close", (code, signal) => {
      record.closed = true
      record.result = { code, signal }
      resolve(record.result)
    })
  })
  // Never forward arbitrary child output. Even a broken dependency must not expose secrets.
  child.stderr.resume()
  let output = ""
  let onData
  let onError
  let onExit
  const ready = new Promise((resolve, reject) => {
    onData = (chunk) => {
      output = (output + chunk.toString()).slice(-4_096)
      if (output.includes(`[server] listening on http://localhost:${env.PORT}`)) resolve()
    }
    onError = () => reject(new VerificationFailure("Production child could not start"))
    onExit = () => reject(new VerificationFailure("Production child exited before listening"))
    child.stdout.on("data", onData)
    child.once("error", onError)
    child.once("exit", onExit)
  })
  // A permanent, non-printing listener also handles late spawn/IPC errors.
  child.on("error", () => {})
  try {
    await bounded(ready, "Production listen event", 15_000)
  } finally {
    child.stdout.off("data", onData)
    child.stdout.resume()
    child.off("error", onError)
    child.off("exit", onExit)
  }
  const health = await api("Health", "/health")
  check(
    health.body.ok === true && typeof health.body.version === "string",
    "Invalid health response",
  )
  return record
}

async function stopServer(record) {
  check(!record.closed, "Production child exited before shutdown was requested")
  check(record.child.connected, "Production child IPC unavailable for shutdown")
  await bounded(
    new Promise((resolve, reject) => {
      record.child.send("stop", (error) => {
        if (error) reject(new VerificationFailure("Production shutdown IPC failed"))
        else resolve()
      })
    }),
    "Request graceful shutdown",
    3_000,
    null,
  )
  const result = await bounded(record.exited, "Production graceful shutdown", 12_000, null)
  check(result.code === 0 && result.signal === null, "Production did not exit cleanly")
  record.stopped = true
}

async function api(label, path, { cookie = "", method = "GET", body, status = 200 } = {}) {
  const response = await fetch(`${origin}/api${path}`, {
    method,
    redirect: "error",
    headers: {
      "content-type": "application/json",
      connection: "close",
      ...(cookie ? { cookie } : {}),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    signal: AbortSignal.any([RUN.signal, AbortSignal.timeout(10_000)]),
  })
  check(response.status === status, `${label}: unexpected HTTP status ${response.status}`)
  return { body: response.status === 204 ? null : await response.json(), headers: response.headers }
}

async function guest() {
  const { body, headers } = await api("Guest session", "/auth/guest", {
    method: "POST",
    body: { locale: "en" },
    status: 201,
  })
  const header = headers.get("set-cookie") ?? ""
  const cookie = header.split(";")[0]
  check(/^ra_session=.+$/.test(cookie), "Missing session cookie")
  for (const attribute of [/;\s*HttpOnly(?:;|$)/i, /;\s*SameSite=Lax(?:;|$)/i]) {
    check(attribute.test(header), "Production session cookie is missing a required attribute")
  }
  check(
    !/;\s*Secure(?:;|$)/i.test(header),
    "Configured loopback HTTP cookie was unexpectedly Secure",
  )
  check(/;\s*Path=\/(?:;|$)/i.test(header), "Unexpected session cookie path")
  const me = await api("Authenticated identity", "/me", { cookie })
  equal(me.body, body, "Session identity mismatch")
  return { cookie, user: body }
}

async function joinTrip(identity, invitation, tripId, role) {
  check(typeof invitation === "string", "Missing invitation")
  const url = new URL(invitation)
  check(
    url.origin === origin && /^\/join\/[A-Za-z0-9_-]+$/.test(url.pathname),
    "Invalid invitation origin or path",
  )
  const joined = await api("Join invitation", url.pathname, {
    cookie: identity.cookie,
    method: "POST",
  })
  equal(joined.body.tripId, tripId, "Invitation joined the wrong trip")
  const detail = await api("Invited member detail", `/trips/${tripId}`, { cookie: identity.cookie })
  equal(detail.body.role, role, "Invitation granted the wrong role")
  if (role === "viewer") {
    check(
      !("editUrl" in detail.body) && !("viewUrl" in detail.body),
      "Viewer received invitation secrets",
    )
  }
  return detail.body
}

async function connect(identity, tripId, scope = "read-write") {
  const doc = new Y.Doc()
  const socket = new HocuspocusProviderWebsocket({
    url: `${origin.replace(/^http/, "ws")}/collab`,
    WebSocketPolyfill: WebSocket,
    autoConnect: false,
    maxAttempts: 1,
  })
  const client = { doc, socket, provider: null, closeCode: null, authFailed: false }
  clients.add(client)
  client.provider = new HocuspocusProvider({
    name: `trip:${tripId}`,
    document: doc,
    awareness: null,
    websocketProvider: socket,
    token: async () => {
      const ticket = await api("WebSocket ticket", `/trips/${tripId}/ws-token`, {
        cookie: identity.cookie,
      })
      check(typeof ticket.body.token === "string", "Missing WebSocket ticket")
      return ticket.body.token
    },
    onAuthenticationFailed: () => {
      client.authFailed = true
      socket.disconnect()
    },
    onClose: ({ event }) => {
      client.closeCode = event.code
      socket.disconnect() // No retry after shutdown or a deliberately rejected viewer write.
    },
  })
  client.provider.attach()
  await bounded(socket.connect(), "WebSocket transport")
  await until(
    client.provider,
    ["synced", "authenticated", "authenticationFailed", "close"],
    () => {
      check(
        !client.authFailed && client.closeCode === null,
        "WebSocket authentication or initial sync failed",
      )
      return client.provider.synced && client.provider.isAuthenticated
    },
    "WebSocket initial sync",
  )
  equal(client.provider.authorizedScope, scope, "Incorrect WebSocket authorization scope")
  return client
}

async function acknowledged(client) {
  await until(
    client.provider,
    ["unsyncedChanges"],
    () => !client.provider.hasUnsyncedChanges,
    "WebSocket update acknowledgement",
  )
}

function destroyClient(client) {
  // The ws instance is retained solely to close this test's own socket if graceful close stalls.
  const transport = client.socket.webSocket
  // ws can emit an asynchronous error when a still-connecting socket is terminated.
  transport?.on("error", () => {})
  try {
    client.provider?.destroy()
  } finally {
    try {
      client.socket.destroy()
    } finally {
      transport?.terminate()
      client.doc.destroy()
      clients.delete(client)
    }
  }
}

function snapshotOf(state) {
  const doc = new Y.Doc()
  try {
    Y.applyUpdate(doc, state)
    return toSnapshot(doc)
  } finally {
    doc.destroy()
  }
}

function pathCheck(mode, response) {
  check(PathResponseSchema.safeParse(response).success, "Invalid path response schema")
  equal(response.legs.length, POINTS.length - 1, "Incorrect path segment count")
  for (const [index, leg] of response.legs.entries()) {
    check(leg.geometrySource === "mock" && leg.source === "estimate", "Mock path was mislabeled")
    check(
      leg.path.length >= 3 && leg.distanceM > 0 && leg.durationS > 0,
      "Missing bent mock geometry or route totals",
    )
    if (mode === "transit") {
      equal(
        leg.transitSteps?.map((step) => step.kind),
        ["walk", "ride", "walk"],
        "Missing transit steps",
      )
      equal(leg.expiresAt - leg.fetchedAt, 900_000, "Incorrect transit cache TTL")
    }
    equal(leg.path[0], POINTS[index], "Path start mismatch")
    equal(leg.path.at(-1), POINTS[index + 1], "Path end mismatch")
    check(leg.expiresAt > Date.now(), "Path was already expired")
    const [start, turn] = leg.path
    const end = leg.path.at(-1)
    const bend =
      (turn.lat - start.lat) * (end.lng - start.lng) -
      (turn.lng - start.lng) * (end.lat - start.lat)
    check(Math.abs(bend) > 1e-10, "Mock path did not contain a turn")
  }
}

function storedCheck(filename, tripId, expected, cache) {
  const sqlite = new Database(filename, { readonly: true, fileMustExist: true })
  try {
    equal(sqlite.pragma("journal_mode", { simple: true }), "wal", "SQLite WAL was not enabled")
    equal(sqlite.pragma("quick_check", { simple: true }), "ok", "SQLite integrity check failed")
    const row = sqlite.prepare("SELECT state FROM trip_docs WHERE trip_id = ?").get(tripId)
    check(row, "Stored Yjs document is missing")
    equal(snapshotOf(row.state), expected, "Stored Yjs snapshot differs from accepted edits")
    const metadata = sqlite
      .prepare("SELECT title, day_count, stop_count FROM trips WHERE id = ?")
      .get(tripId)
    equal(
      metadata,
      {
        title: expected.meta.title,
        day_count: expected.days.length,
        stop_count: expected.stopCount,
      },
      "Stored list metadata differs from the document",
    )
    const rows = sqlite
      .prepare("SELECT payload FROM geo_cache WHERE key LIKE 'mock:route-path:%'")
      .all()
    const expectedLegs = [...cache.values()].flatMap((response) => response.legs)
    equal(rows.length, expectedLegs.length, "Incorrect persisted path cache count")
    for (const row of rows) {
      const payload = JSON.parse(row.payload)
      check(
        expectedLegs.some((leg) => isDeepStrictEqual(leg, payload)),
        "Persisted path geometry, totals or timestamps differ",
      )
    }
  } finally {
    sqlite.close()
  }
}

async function verify() {
  check(statSync(ENTRY).isFile(), "Build the server before running production verification")
  directory = mkdtempSync(join(tmpdir(), "route-atlas-production-"))
  const filename = join(directory, DB_NAME)
  const port = await freePort()
  origin = `http://127.0.0.1:${port}`
  const env = {
    ...process.env,
    NODE_OPTIONS: "",
    NODE_ENV: "production",
    PORT: String(port),
    DATABASE_URL: pathToFileURL(filename).href,
    SESSION_SECRET: randomBytes(48).toString("hex"),
    PUBLIC_ORIGIN: origin,
    GEO_PROVIDER: "mock",
    TENCENT_WS_KEY: "",
    TENCENT_WS_SK: "",
    TENCENT_WEB_SK: "",
    GEO_DAILY_LIMIT_SUGGEST: "800",
    GEO_DAILY_LIMIT_REVERSE: "800",
    GEO_DAILY_LIMIT_MATRIX_PAIRS: "4000",
    GEO_DAILY_LIMIT_ROUTE_DRIVING: "200",
    GEO_DAILY_LIMIT_ROUTE_WALKING: "200",
    GEO_DAILY_LIMIT_ROUTE_BICYCLING: "200",
    GEO_DAILY_LIMIT_ROUTE_TRANSIT: "200",
    GEO_ROUTE_QPS: "1",
    GEO_ROUTE_CONCURRENCY: "2",
  }

  stage = "production startup"
  const first = await startServer(env)
  check(statSync(filename).isFile(), "Isolated SQLite file was not created")
  pass("real production bundle starts from a separate cwd; HTTP health and automatic migration")
  for (const path of ["/", "/trip/verification/go?day=verification", "/join/verification"]) {
    const response = await fetch(`${origin}${path}`)
    check(response.status === 200, "Production SPA entry was not hosted")
    check(response.headers.get("cache-control") === "no-cache", "SPA cache policy mismatch")
    check((await response.text()).includes('id="root"'), "Production SPA shell is missing")
  }
  for (const path of ["/assets/missing.js", "/.env", "/collab"]) {
    const response = await fetch(`${origin}${path}`)
    check(response.status === 404, "Reserved or missing static path did not return 404")
    check(
      response.headers.get("content-type")?.includes("application/json"),
      "HTML leaked into missing asset response",
    )
    await response.arrayBuffer()
  }
  pass("real production static hosting, deep-link SPA fallback and missing-file boundaries")

  stage = "portal assets"
  for (const [file, mime] of [
    ["brand/site.webmanifest", "application/manifest+json"],
    ["brand/favicon.svg", "image/svg+xml"],
    ["brand/icon-192.png", "image/png"],
    ["brand/icon-512.png", "image/png"],
    ["brand/share.png", "image/png"],
    ...["sky", "night-2"].flatMap((theme) =>
      ["-768", "-1080", ""].map((suffix) => [
        `portal/hero-portal-${theme}${suffix}.webp`,
        "image/webp",
      ]),
    ),
  ]) {
    const response = await fetch(`${origin}/${file}`, { method: "HEAD" })
    check(
      response.ok && response.headers.get("content-type")?.includes(mime),
      `Missing or mistyped Portal asset: ${file}`,
    )
    check(Number(response.headers.get("content-length")) > 0, `Empty Portal asset: ${file}`)
  }
  pass(
    "Portal artwork, brand icons, install manifest and social card served with their media types",
  )

  stage = "sessions and invitations"
  const owner = await guest()
  const editor = await guest()
  const viewer = await guest()
  const outsider = await guest()
  const unauthorized = await api("Missing session", "/me", { status: 401 })
  equal(unauthorized.body.error.code, "UNAUTHORIZED", "Missing session error code mismatch")
  pass(
    "independent guest identities; loopback HTTP, HttpOnly, SameSite=Lax cookies; unauthenticated isolation",
  )

  const created = await api("Create trip", "/trips", {
    cookie: owner.cookie,
    method: "POST",
    body: {
      title: "Production verification",
      region: { name: "Verification region", ...POINTS[0] },
    },
    status: 201,
  })
  const tripId = created.body.id
  check(typeof tripId === "string" && /^[A-Za-z0-9_-]{12}$/.test(tripId), "Invalid created trip id")
  const detail = (await api("Owner detail", `/trips/${tripId}`, { cookie: owner.cookie })).body
  equal(detail.role, "owner", "Creator is not the owner")
  await joinTrip(editor, detail.editUrl, tripId, "editor")
  await joinTrip(viewer, detail.viewUrl, tripId, "viewer")
  await joinTrip(editor, detail.viewUrl, tripId, "editor") // A weaker invite must not downgrade.
  for (const path of [`/trips/${tripId}`, `/trips/${tripId}/ws-token`]) {
    const denied = await api("Nonmember isolation", path, { cookie: outsider.cookie, status: 404 })
    equal(denied.body.error.code, "NOT_FOUND", "Nonmember error reveals trip existence")
  }
  equal(
    (await api("Nonmember list", "/trips", { cookie: outsider.cookie })).body,
    [],
    "Nonmember list exposed a trip",
  )
  for (const identity of [editor, viewer]) {
    await api("Owner-only mutation", `/trips/${tripId}`, {
      cookie: identity.cookie,
      method: "PATCH",
      body: { title: "Rejected rename" },
      status: 403,
    })
  }
  pass("trip creation, editor/viewer invites, no downgrade, owner-only edits and nonmember 404s")

  stage = "account upgrade and sign-in"
  const credentials = { username: "verification_owner", password: randomBytes(24).toString("hex") }
  const upgrade = await api("Guest upgrade", "/auth/register", {
    method: "POST",
    cookie: owner.cookie,
    body: credentials,
    status: 201,
  })
  check(!upgrade.body.isGuest && upgrade.body.id === owner.user.id, "Upgrade lost guest identity")
  await api("Old guest session", "/me", { cookie: owner.cookie, status: 401 })
  owner.cookie = upgrade.headers.get("set-cookie").split(";")[0]
  owner.user = upgrade.body
  const login = await api("Independent account sign-in", "/auth/login", {
    method: "POST",
    body: credentials,
  })
  const accountCookie = login.headers.get("set-cookie").split(";")[0]
  check(
    (await api("Cloud trip list", "/trips", { cookie: accountCookie })).body.some(
      (trip) => trip.id === tripId && trip.role === "owner",
    ),
    "Guest trip not visible to account",
  )
  const logout = await api("Account sign-out", "/auth/logout", {
    method: "POST",
    cookie: accountCookie,
    status: 204,
  })
  check(
    logout.headers.get("set-cookie")?.startsWith("ra_session=;"),
    "Sign-out did not clear cookie",
  )
  pass("in-place guest upgrade, fresh credentials, cross-session cloud list and sign-out")

  stage = "authenticated collaboration"
  const a = await connect(owner, tripId)
  const b = await connect(editor, tripId)
  equal(toSnapshot(a.doc), toSnapshot(b.doc), "Initial WebSocket documents differ")
  const dayId = toSnapshot(a.doc).days[0]?.id
  check(dayId, "Initial day is missing")
  const stopIds = []
  a.doc.transact(() => {
    for (const place of PLACES) stopIds.push(addStop(a.doc, place, { dayId }, owner.user.id))
    addDay(a.doc)
  }, LOCAL_ORIGIN)
  await until(
    b.doc,
    ["update"],
    () => toSnapshot(b.doc).stopCount === PLACES.length,
    "Owner-to-editor sync",
    2_000,
  )
  await acknowledged(a)
  equal(toSnapshot(a.doc), toSnapshot(b.doc), "Owner-to-editor snapshot mismatch")
  const reverse = [...stopIds].reverse()
  b.doc.transact(() => {
    updateStop(b.doc, stopIds[0], { note: "Editor round trip" })
    applyOrder(b.doc, dayId, reverse)
  }, LOCAL_ORIGIN)
  await until(
    a.doc,
    ["update"],
    () => toSnapshot(a.doc).days[0].stops[0]?.id === reverse[0],
    "Editor-to-owner sync",
    2_000,
  )
  await acknowledged(b)
  equal(toSnapshot(a.doc), toSnapshot(b.doc), "Editor-to-owner snapshot mismatch")
  await api("Owner rename", `/trips/${tripId}`, {
    cookie: owner.cookie,
    method: "PATCH",
    body: { title: "Production persisted trip" },
  })
  await until(
    b.doc,
    ["update"],
    () => toSnapshot(b.doc).meta.title === "Production persisted trip",
    "REST-to-WebSocket rename",
  )
  pass("two authenticated WebSocket clients: bidirectional content/order sync and live REST rename")

  stage = "read-only WebSocket enforcement"
  const c = await connect(viewer, tripId, "readonly")
  updateStop(c.doc, stopIds[0], { note: "Rejected viewer write" })
  await until(c.socket, ["close", "status"], () => c.closeCode !== null, "Viewer write rejection")
  equal(c.closeCode, 1008, "Viewer write was not closed with policy violation")
  const canonical = (
    await api("Canonical read after rejected write", `/trips/${tripId}`, { cookie: owner.cookie })
  ).body
  equal(
    snapshotOf(Buffer.from(canonical.initialState, "base64")),
    toSnapshot(a.doc),
    "Viewer write polluted the canonical document",
  )
  destroyClient(c)
  pass("viewer WebSocket is readonly; forbidden update closes with 1008 and does not persist")

  stage = "production mock route endpoints"
  const cache = new Map()
  for (const mode of TRAVEL_MODES) {
    const input = { mode, points: POINTS }
    const response = (
      await api("Mock route path", "/route/path", {
        cookie: owner.cookie,
        method: "POST",
        body: input,
      })
    ).body
    pathCheck(mode, response)
    cache.set(mode, response)
    const legs = (
      await api("Same-source route totals", "/route/legs", {
        cookie: owner.cookie,
        method: "POST",
        body: input,
      })
    ).body
    equal(
      legs.legs,
      response.legs.map(({ distanceM, durationS, source }) => ({ distanceM, durationS, source })),
      "Path geometry and leg totals do not share a source",
    )
  }
  const optimizeInput = {
    mode: "driving",
    points: POINTS.map((point, i) => ({ ...point, id: stopIds[i] })),
    lockStart: true,
    lockEnd: true,
  }
  const optimized = (
    await api("Mock optimize", "/route/optimize", {
      cookie: owner.cookie,
      method: "POST",
      body: optimizeInput,
    })
  ).body
  check(OptimizeResponseSchema.safeParse(optimized).success, "Invalid optimization response schema")
  equal(
    optimized.order,
    [stopIds[0], stopIds[2], stopIds[1], stopIds[3]],
    "Optimizer returned an unexpected fixed-endpoint order",
  )
  check(
    optimized.source === "estimate" &&
      optimized.improved &&
      optimized.after.durationS < optimized.before.durationS,
    "Mock optimization did not improve the fixture",
  )
  for (const [path, body] of [
    ["/route/path", { mode: "driving", points: POINTS }],
    ["/route/optimize", optimizeInput],
  ]) {
    await api("Unauthenticated route", path, { method: "POST", body, status: 401 })
  }
  pass(
    "production route/path + legs in all four modes, including transit steps; locked-endpoint optimization and auth",
  )

  stage = "graceful shutdown with live clients"
  // Last accepted edits are immediately followed by stop, with no debounce sleep or REST read
  // that could flush them. Both real WebSockets remain open for the entry's shutdown handler.
  a.doc.transact(() => {
    updateStop(a.doc, stopIds[0], { note: "Final pre-shutdown edit" })
    addDay(a.doc)
  }, LOCAL_ORIGIN)
  await until(
    b.doc,
    ["update"],
    () => toSnapshot(b.doc).days.length === 3,
    "Final accepted edit sync",
    2_000,
  )
  await acknowledged(a)
  const expected = toSnapshot(a.doc)
  equal(toSnapshot(b.doc), expected, "Final clients did not converge")
  await stopServer(first)
  equal(a.closeCode, 1001, "Owner WebSocket did not receive graceful shutdown")
  equal(b.closeCode, 1001, "Editor WebSocket did not receive graceful shutdown")
  destroyClient(a)
  destroyClient(b)
  pass(
    "actual production SIGTERM handler drains accepted edits and closes live sockets; exit 0 via IPC",
  )

  stage = "SQLite durable state"
  storedCheck(filename, tripId, expected, cache)
  pass(
    "SQLite WAL/integrity, full Yjs snapshot, list metadata and atomic route cache entries for every mode",
  )

  stage = "restart and persisted invitations"
  const second = await startServer(env)
  // Check the list before GET detail or any WS connection can load a live document overlay.
  const list = (await api("Restarted trip list", "/trips", { cookie: owner.cookie })).body
  equal(list.length, 1, "Restarted list size mismatch")
  const listed = list[0]
  check(
    listed.id === tripId &&
      listed.title === expected.meta.title &&
      listed.dayCount === 3 &&
      listed.stopCount === PLACES.length &&
      listed.role === "owner",
    "Restarted list metadata mismatch",
  )
  const restored = (
    await api("Restarted trip detail", `/trips/${tripId}`, { cookie: owner.cookie })
  ).body
  equal(
    snapshotOf(Buffer.from(restored.initialState, "base64")),
    expected,
    "Restart lost Yjs edits",
  )
  equal(
    [restored.editUrl, restored.viewUrl],
    [detail.editUrl, detail.viewUrl],
    "Restart changed invitation links",
  )
  await joinTrip(editor, detail.editUrl, tripId, "editor")
  await joinTrip(viewer, detail.viewUrl, tripId, "viewer")
  await api("Restarted nonmember isolation", `/trips/${tripId}`, {
    cookie: outsider.cookie,
    status: 404,
  })
  await joinTrip(await guest(), detail.editUrl, tripId, "editor")
  await joinTrip(await guest(), detail.viewUrl, tripId, "viewer")
  pass(
    "same SQLite restart restores sessions, Yjs, list metadata, roles and usable original invite links",
  )

  stage = "restart collaboration and disk cache hits"
  const freshA = await connect(owner, tripId)
  const freshB = await connect(editor, tripId)
  equal(toSnapshot(freshA.doc), expected, "Fresh owner WebSocket did not reload persisted Yjs")
  equal(toSnapshot(freshB.doc), expected, "Fresh editor WebSocket did not reload persisted Yjs")
  updateStop(freshB.doc, stopIds[0], { note: "Post-restart round trip" })
  await until(
    freshA.doc,
    ["update"],
    () => freshA.doc.getMap("stops").get(stopIds[0])?.get("note") === "Post-restart round trip",
    "Post-restart editor sync",
    2_000,
  )
  await acknowledged(freshB)
  for (const mode of TRAVEL_MODES) {
    const response = (
      await api("Restarted route cache", "/route/path", {
        cookie: owner.cookie,
        method: "POST",
        body: { mode, points: POINTS },
      })
    ).body
    // Exact timestamps as well as geometry/totals distinguish a disk hit from recomputation.
    equal(response, cache.get(mode), "Restart recomputed or corrupted a persisted route path")
  }
  pass(
    "fresh authenticated clients still sync; all cached paths retain geometry, transit steps, totals and timestamps",
  )
  await stopServer(second)
  equal(freshA.closeCode, 1001, "Restarted owner socket did not close gracefully")
  equal(freshB.closeCode, 1001, "Restarted editor socket did not close gracefully")
}

async function cleanup() {
  let ok = true
  for (const client of [...clients]) {
    try {
      destroyClient(client)
    } catch {
      ok = false
    }
  }
  for (const record of children) {
    if (record.closed) continue
    try {
      await stopServer(record)
    } catch {
      ok = false
      // Only our own still-running child; no name/port/global process-tree kills.
      try {
        if (!record.closed) record.child.kill("SIGKILL")
      } catch {
        ok = false
      }
      try {
        await bounded(record.exited, "Owned child cleanup", 5_000, null)
      } catch {
        ok = false
      }
    }
  }
  if (directory && [...children].every((record) => record.closed)) {
    try {
      const files = readdirSync(directory)
      const owned = new Set([DB_NAME, `${DB_NAME}-wal`, `${DB_NAME}-shm`, `${DB_NAME}-journal`])
      check(
        files.every((file) => owned.has(file)),
        "Unexpected file in isolated test directory",
      )
      rmSync(directory, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 })
    } catch {
      ok = false
    }
  } else if (directory) {
    ok = false
  }
  return ok
}

const interrupt = () => RUN.abort()
process.once("SIGINT", interrupt)
process.once("SIGTERM", interrupt)
const deadline = setTimeout(interrupt, 120_000)
let failure
try {
  await verify()
} catch (error) {
  // Do not print generic errors/stacks: driver/library diagnostics may include private data.
  failure =
    error instanceof VerificationFailure
      ? error.message
      : "unexpected failure; raw diagnostics suppressed"
} finally {
  const clean = await cleanup()
  clearTimeout(deadline)
  process.off("SIGINT", interrupt)
  process.off("SIGTERM", interrupt)
  if (!clean) failure = failure ? `${failure}; cleanup incomplete` : "cleanup incomplete"
}
if (failure) {
  console.error(`FAIL [${stage}]: ${failure}`)
  console.error(
    `SUMMARY FAIL: ${passed} stages passed; no raw responses, cookies, tokens or coordinates logged.`,
  )
  process.exitCode = 1
} else {
  pass("all owned clients/processes closed; isolated SQLite directory removed")
  console.log(
    `SUMMARY PASS: ${passed} stages; 2 production starts, 2 graceful stops, ${TRAVEL_MODES.length} mock route modes, ${TRAVEL_MODES.length * (POINTS.length - 1)} persisted paths.`,
  )
  console.log(
    "NOTE: IPC-to-SIGTERM-handler compatibility only; no TLS/browser-cookie or OS/container-signal claim. Those require verify:deployment against the real container.",
  )
}
