import { once } from "node:events"
import { mkdtempSync, rmdirSync, unlinkSync } from "node:fs"
import { createServer, type Server } from "node:http"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { IncomingMessage, MessageType } from "@hocuspocus/server"
import { getRequestListener } from "@hono/node-server"
import {
  addDay,
  addStop,
  LIMITS,
  type Me,
  type TripDetail,
  toSnapshot,
  updateStop,
} from "@route-atlas/core"
import { and, eq } from "drizzle-orm"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { type RawData, WebSocket } from "ws"
import * as Y from "yjs"
import { createApp } from "../app"
import { SessionManager } from "../auth/session"
import { createDatabase, type ServerDatabase } from "../db/client"
import { tripDocs, tripMembers, trips } from "../db/schema"
import { parseServerEnv } from "../env"
import { COLLAB_MESSAGE_BYTES, CollaborationServer } from "./hocuspocus"

const env = parseServerEnv({
  NODE_ENV: "test",
  SESSION_SECRET: "collaboration-tests-only-at-least-32-characters",
  GEO_PROVIDER: "mock",
})
let database: ServerDatabase
let directory: string
let filename: string
let app: ReturnType<typeof createApp>
let server: Server
let url: string
let clock: number
const clients: TestClient[] = []

function bytes(data: RawData) {
  return Array.isArray(data)
    ? Buffer.concat(data)
    : data instanceof ArrayBuffer
      ? new Uint8Array(data)
      : data
}

// These small encoders allow tests to send forbidden writes without a provider's UI/readOnly guard.
function varUint(value: number): number[] {
  const result: number[] = []
  while (value > 127) {
    result.push((value & 127) | 128)
    value = Math.floor(value / 128)
  }
  return [...result, value]
}
function sized(data: Uint8Array): number[] {
  return [...varUint(data.length), ...data]
}
function text(value: string): number[] {
  return sized(new TextEncoder().encode(value))
}
function syncFrame(name: string, type: number, update: Uint8Array) {
  return new Uint8Array([...text(name), MessageType.Sync, type, ...sized(update)])
}

class TestClient {
  readonly doc = new Y.Doc()
  readonly websocket: WebSocket
  readonly received: Uint8Array[] = []
  readonly close: Promise<{ code: number; reason: string }>
  auth?: string
  permissionDenied?: string
  syncCount = 0
  ackCount = 0
  private autoSync = true

  constructor(
    readonly name: string,
    endpoint = url,
  ) {
    this.websocket = new WebSocket(endpoint)
    this.websocket.on("error", () => {})
    this.close = new Promise((resolve) =>
      this.websocket.once("close", (code, reason) => resolve({ code, reason: reason.toString() })),
    )
    this.websocket.on("message", (raw) => {
      const data = bytes(raw)
      this.received.push(data)
      const message = new IncomingMessage(data)
      message.readVarString()
      const type = message.readVarUint()
      if (type === MessageType.Auth) {
        const subtype = message.readVarUint()
        if (subtype === 2) this.auth = message.readVarString()
        if (subtype === 1) this.permissionDenied = message.readVarString()
      } else if (type === MessageType.Sync || type === MessageType.SyncReply) {
        const subtype = message.readVarUint()
        const update = message.readVarUint8Array()
        if (subtype === 0) {
          if (this.autoSync)
            this.websocket.send(syncFrame(this.name, 1, Y.encodeStateAsUpdate(this.doc, update)))
        } else {
          Y.applyUpdate(this.doc, update)
          this.syncCount++
        }
      } else if (type === MessageType.SyncStatus) {
        if (message.readVarUint() === 1) this.ackCount++
      }
    })
    clients.push(this)
  }

  async authenticate(token: string, sync = true) {
    this.autoSync = sync
    // connect() can fetch an HTTP ticket after constructing this socket. Under load
    // the transport may already be open; never wait for an event that already fired.
    if (this.websocket.readyState === WebSocket.CONNECTING) await once(this.websocket, "open")
    expect(this.websocket.readyState).toBe(WebSocket.OPEN)
    this.websocket.send(new Uint8Array([...text(this.name), MessageType.Auth, 0, ...text(token)]))
    await vi.waitFor(() => expect(this.auth ?? this.permissionDenied).toBeDefined())
    if (this.auth && sync) {
      this.websocket.send(syncFrame(this.name, 0, Y.encodeStateVector(this.doc)))
      await vi.waitFor(() => {
        expect(this.syncCount).toBeGreaterThan(0)
        expect(this.ackCount).toBeGreaterThan(0)
      })
    }
    return this
  }

  async edit(action: (doc: Y.Doc) => void, syncType = 2) {
    const vector = Y.encodeStateVector(this.doc)
    action(this.doc)
    const update = Y.encodeStateAsUpdate(this.doc, vector)
    this.websocket.send(syncFrame(this.name, syncType, update))
    return update
  }

  async accepted(action: (doc: Y.Doc) => void) {
    const count = this.ackCount
    await this.edit(action)
    await vi.waitFor(() => expect(this.ackCount).toBeGreaterThan(count))
  }
}

beforeEach(async () => {
  directory = mkdtempSync(join(tmpdir(), "route-atlas-collab-"))
  filename = join(directory, "collab.sqlite")
  clock = Date.now()
  database = createDatabase(filename)
  const collab = new CollaborationServer({ database, env, now: () => clock, debounce: 50 })
  app = createApp({ env, database, now: () => clock, collab })
  server = createServer(getRequestListener(app.fetch))
  collab.attach(server)
  server.listen(0, "127.0.0.1")
  await once(server, "listening")
  const address = server.address()
  if (!address || typeof address === "string") throw new Error("Missing listening address")
  url = `ws://127.0.0.1:${address.port}/collab`
  vi.spyOn(console, "error").mockImplementation(() => {})
  vi.spyOn(console, "warn").mockImplementation(() => {})
})

afterEach(async () => {
  for (const client of clients) client.websocket.terminate()
  await Promise.all(clients.map((client) => client.close))
  for (const client of clients) client.doc.destroy()
  clients.length = 0
  await app.collab.destroy()
  await new Promise<void>((resolve) => server.close(() => resolve()))
  database.close()
  unlinkSync(filename)
  rmdirSync(directory)
  vi.restoreAllMocks()
})

function request(path: string, cookie: string, method = "GET", body?: unknown) {
  return app.request(`/api${path}`, {
    method,
    headers: { cookie, "content-type": "application/json" },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  })
}
async function guest() {
  const response = await request("/auth/guest", "", "POST", { locale: "en" })
  return {
    cookie: response.headers.get("set-cookie")?.split(";")[0] ?? "",
    user: (await response.json()) as Me,
  }
}
async function trip(cookie: string) {
  const response = await request("/trips", cookie, "POST", {
    title: "Shared trip",
    region: { name: "成都", lat: 30.65, lng: 104.06 },
  })
  expect(response.status).toBe(201)
  const { id } = (await response.json()) as { id: string }
  return (await (await request(`/trips/${id}`, cookie)).json()) as TripDetail
}
async function ticket(cookie: string, tripId: string) {
  return ((await (await request(`/trips/${tripId}/ws-token`, cookie)).json()) as { token: string })
    .token
}
async function joinTrip(cookie: string, invitation: string | undefined) {
  if (!invitation) throw new Error("Missing invitation")
  expect((await request(new URL(invitation).pathname, cookie, "POST")).status).toBe(200)
}
async function connect(cookie: string, id: string) {
  return new TestClient(`trip:${id}`).authenticate(await ticket(cookie, id))
}
function addPlace(doc: Y.Doc, name = "A place") {
  return addStop(
    doc,
    { name, address: "", lat: 30.65, lng: 104.06 },
    { dayId: toSnapshot(doc).days[0].id },
    "test-user",
  )
}
function persisted(id: string) {
  const state = database.db.select().from(tripDocs).where(eq(tripDocs.tripId, id)).get()?.state
  if (!state) throw new Error("Missing stored document")
  const doc = new Y.Doc()
  Y.applyUpdate(doc, state)
  return doc
}
function serverDoc(id: string) {
  const doc = app.collab.hocuspocus.documents.get(`trip:${id}`)
  if (!doc) throw new Error("Document not loaded")
  return doc
}

describe("M5 authenticated collaboration over real WebSockets", () => {
  it("uses the same HTTP port and refuses other websocket paths", async () => {
    const health = await fetch(url.replace("ws:", "http:").replace("/collab", "/api/health"))
    expect(await health.json()).toMatchObject({ ok: true })
    const socket = new WebSocket(url.replace("/collab", "/elsewhere"))
    socket.on("error", () => {})
    const status = await new Promise<number>((resolve) =>
      socket.on("unexpected-response", (_request, response) => {
        resolve(response.statusCode ?? 0)
        response.resume()
        socket.terminate()
      }),
    )
    expect(status).toBe(404)
  })

  it("authenticates when the socket opened while its HTTP ticket was pending", async () => {
    const owner = await guest()
    const found = await trip(owner.cookie)
    const client = new TestClient(`trip:${found.id}`)
    await once(client.websocket, "open")
    const token = await ticket(owner.cookie, found.id)
    await client.authenticate(token)
    expect(client.auth).toBe("read-write")
    expect(toSnapshot(client.doc).days).toHaveLength(1)
  })

  it("rejects invalid, HTTP-audience, expired, mismatched and nonmember tokens", async () => {
    const owner = await guest()
    const outsider = await guest()
    const first = await trip(owner.cookie)
    const second = await trip(owner.cookie)
    const valid = await ticket(owner.cookie, first.id)
    const forged = await new SessionManager(env, () => clock).wsToken(
      outsider.user,
      first.id,
      "owner",
    )
    const cases = [
      { token: "not-a-jwt", id: first.id },
      { token: owner.cookie.slice("ra_session=".length), id: first.id },
      { token: valid, id: second.id },
      { token: forged, id: first.id },
    ]
    for (const item of cases) {
      const client = await new TestClient(`trip:${item.id}`).authenticate(item.token)
      expect(client.auth).toBeUndefined()
      expect(client.permissionDenied).toBe("FORBIDDEN")
    }
    clock += 301_000
    const expired = await new TestClient(`trip:${first.id}`).authenticate(valid)
    expect(expired.permissionDenied).toBe("FORBIDDEN")
    expect(app.collab.hocuspocus.getDocumentsCount()).toBe(0)
  })

  it("syncs two editors, persists CRDT and metadata, and serves live REST list/detail/copies before debounce", async () => {
    app.collab.hocuspocus.configuration.debounce = 10_000
    const owner = await guest()
    const editor = await guest()
    const found = await trip(owner.cookie)
    await joinTrip(editor.cookie, found.editUrl)
    const a = await connect(owner.cookie, found.id)
    const b = await connect(editor.cookie, found.id)
    let stopId = ""
    await a.accepted((doc) => {
      stopId = addPlace(doc)
      addDay(doc)
    })
    await vi.waitFor(() => expect(toSnapshot(b.doc).stopCount).toBe(1))
    await b.accepted((doc) => updateStop(doc, stopId, { note: "Shared note" }))
    await vi.waitFor(() => expect(toSnapshot(a.doc).days[0].stops[0].note).toBe("Shared note"))
    expect(database.db.select().from(trips).where(eq(trips.id, found.id)).get()?.stopCount).toBe(0)
    const list = (await (await request("/trips", owner.cookie)).json()) as Array<{
      stopCount: number
      dayCount: number
    }>
    expect(list[0]).toMatchObject({ stopCount: 1, dayCount: 2 })
    // Duplicate before any direct GET has flushed storage.
    const copied = (await (
      await request(`/trips/${found.id}/duplicate`, editor.cookie, "POST")
    ).json()) as { id: string }
    const copiedDoc = persisted(copied.id)
    expect(toSnapshot(copiedDoc).days[0].stops[0].note).toBe("Shared note")
    copiedDoc.destroy()
    const detail = (await (await request(`/trips/${found.id}`, owner.cookie)).json()) as TripDetail
    const detailDoc = new Y.Doc()
    Y.applyUpdate(detailDoc, Buffer.from(detail.initialState, "base64"))
    expect(toSnapshot(detailDoc).stopCount).toBe(1)
    detailDoc.destroy()
    clock += 1_000
    const renamed = await request(`/trips/${found.id}`, owner.cookie, "PATCH", {
      title: "Live rename",
    })
    expect(renamed.status).toBe(200)
    await vi.waitFor(() => expect(toSnapshot(b.doc).meta.title).toBe("Live rename"))
    const stored = persisted(found.id)
    expect(toSnapshot(stored)).toMatchObject({ meta: { title: "Live rename" }, stopCount: 1 })
    expect(toSnapshot(stored).days[0].stops[0].note).toBe("Shared note")
    stored.destroy()
    expect(database.db.select().from(trips).where(eq(trips.id, found.id)).get()).toMatchObject({
      title: "Live rename",
      dayCount: 2,
      stopCount: 1,
      updatedAt: clock,
    })
  })

  it("stores debounce changes and reloads the exact CRDT after every client disconnects", async () => {
    const owner = await guest()
    const found = await trip(owner.cookie)
    const first = await connect(owner.cookie, found.id)
    await first.accepted((doc) => addPlace(doc))
    await vi.waitFor(() =>
      expect(database.db.select().from(trips).where(eq(trips.id, found.id)).get()?.stopCount).toBe(
        1,
      ),
    )
    first.websocket.close()
    await first.close
    await vi.waitFor(() => expect(app.collab.hocuspocus.getDocumentsCount()).toBe(0))
    const next = await connect(owner.cookie, found.id)
    expect(toSnapshot(next.doc).stopCount).toBe(1)
  })

  it.each([1, 2])(
    "blocks viewer writes through sync subtype %s without polluting the canonical document",
    async (type) => {
      const owner = await guest()
      const viewer = await guest()
      const found = await trip(owner.cookie)
      await joinTrip(viewer.cookie, found.viewUrl)
      const observer = await connect(owner.cookie, found.id)
      const client = await connect(viewer.cookie, found.id)
      expect(client.auth).toBe("readonly")
      const before = Buffer.from(Y.encodeStateAsUpdate(serverDoc(found.id)))
      await client.edit((doc) => addPlace(doc, "Forbidden"), type)
      expect((await client.close).code).toBe(1008)
      expect(Buffer.from(Y.encodeStateAsUpdate(serverDoc(found.id)))).toEqual(before)
      expect(toSnapshot(observer.doc).stopCount).toBe(0)
    },
  )

  it("rechecks current database role at authentication and after an established editor is downgraded", async () => {
    const owner = await guest()
    const editor = await guest()
    const found = await trip(owner.cookie)
    await joinTrip(editor.cookie, found.editUrl)
    const staleTicket = await ticket(editor.cookie, found.id)
    const observer = await connect(owner.cookie, found.id)
    const existing = await connect(editor.cookie, found.id)
    database.db
      .update(tripMembers)
      .set({ role: "viewer" })
      .where(and(eq(tripMembers.tripId, found.id), eq(tripMembers.userId, editor.user.id)))
      .run()
    const reconnected = await new TestClient(`trip:${found.id}`).authenticate(staleTicket)
    expect(reconnected.auth).toBe("readonly")
    await existing.edit((doc) => addPlace(doc))
    expect((await existing.close).code).toBe(1008)
    expect(toSnapshot(observer.doc).stopCount).toBe(0)
  })

  it.each(["register", "login"] as const)(
    "retires live guest sockets and old WS tickets on %s without disconnecting collaborators",
    async (action) => {
      const owner = await guest()
      const editor = await guest()
      const credentials = { username: "cloud_account", password: "a sample password" }
      if (action === "login")
        expect((await request("/auth/register", "", "POST", credentials)).status).toBe(201)
      const found = await trip(owner.cookie)
      await joinTrip(editor.cookie, found.editUrl)
      const staleTicket = await ticket(owner.cookie, found.id)
      const previous = await connect(owner.cookie, found.id)
      const collaborator = await connect(editor.cookie, found.id)
      await previous.accepted((doc) => addPlace(doc))
      const response = await request(`/auth/${action}`, owner.cookie, "POST", credentials)
      expect(response.status).toBe(action === "register" ? 201 : 200)
      expect((await previous.close).code).toBe(1008)
      const retry = await new TestClient(`trip:${found.id}`).authenticate(staleTicket)
      expect(retry.permissionDenied).toBe("FORBIDDEN")
      const cookie = response.headers.get("set-cookie")?.split(";")[0] ?? ""
      const account = await connect(cookie, found.id)
      expect(toSnapshot(account.doc).stopCount).toBe(1)
      await collaborator.accepted((doc) => addPlace(doc))
      await vi.waitFor(() => expect(toSnapshot(account.doc).stopCount).toBe(2))
    },
  )

  it("rejects editor title mutations but accepts owner historical/offline edits", async () => {
    const owner = await guest()
    const editor = await guest()
    const found = await trip(owner.cookie)
    await joinTrip(editor.cookie, found.editUrl)
    const observer = await connect(owner.cookie, found.id)
    const client = await connect(editor.cookie, found.id)
    await client.edit((doc) => doc.getMap("meta").set("title", "Spoofed"))
    expect((await client.close).code).toBe(1008)
    expect(toSnapshot(serverDoc(found.id)).meta.title).toBe("Shared trip")
    await observer.accepted((doc) => doc.getMap("meta").set("title", "Owner offline title"))
    expect(toSnapshot(serverDoc(found.id)).meta.title).toBe("Owner offline title")
  })

  it("immediately revokes leave/delete connections and rejects their still-unexpired tickets", async () => {
    const owner = await guest()
    const editor = await guest()
    const found = await trip(owner.cookie)
    await joinTrip(editor.cookie, found.editUrl)
    const stale = await ticket(editor.cookie, found.id)
    const a = await connect(owner.cookie, found.id)
    const b = await connect(editor.cookie, found.id)
    expect((await request(`/trips/${found.id}/leave`, editor.cookie, "POST")).status).toBe(200)
    expect((await b.close).code).toBe(1008)
    const retry = await new TestClient(`trip:${found.id}`).authenticate(stale)
    expect(retry.permissionDenied).toBe("FORBIDDEN")
    const ownerTicket = await ticket(owner.cookie, found.id)
    expect((await request(`/trips/${found.id}`, owner.cookie, "DELETE")).status).toBe(200)
    expect((await a.close).code).toBe(1008)
    const deleted = await new TestClient(`trip:${found.id}`).authenticate(ownerTicket)
    expect(deleted.permissionDenied).toBe("FORBIDDEN")
  })

  it("enforces the 256 KB transport limit before authentication or document processing", async () => {
    const owner = await guest()
    const found = await trip(owner.cookie)
    const client = new TestClient(`trip:${found.id}`)
    await once(client.websocket, "open")
    client.websocket.send(Buffer.alloc(COLLAB_MESSAGE_BYTES + 1))
    expect((await client.close).code).toBe(1009)
    expect(app.collab.hocuspocus.getDocumentsCount()).toBe(0)
    expect(console.warn).toHaveBeenCalledWith("[collab] websocket transport or payload rejected")
  })

  it("rejects a >1 MB accumulated document before apply/broadcast/persistence and remains editable", async () => {
    const owner = await guest()
    const found = await trip(owner.cookie)
    const observer = await connect(owner.cookie, found.id)
    const writer = await connect(owner.cookie, found.id)
    for (let i = 0; i < 4; i++)
      await writer.accepted((doc) => doc.getMap("padding").set(String(i), "x".repeat(220_000)))
    const before = Buffer.from(Y.encodeStateAsUpdate(serverDoc(found.id)))
    expect(before.byteLength).toBeLessThan(LIMITS.docBytesMax)
    const update = await writer.edit((doc) =>
      doc.getMap("padding").set("overflow", "x".repeat(220_000)),
    )
    expect(update.byteLength).toBeLessThan(COLLAB_MESSAGE_BYTES)
    await vi.waitFor(() => expect(writer.websocket.readyState).toBe(WebSocket.CLOSED))
    expect((await writer.close).code).toBe(1009)
    expect(Buffer.from(Y.encodeStateAsUpdate(serverDoc(found.id)))).toEqual(before)
    expect(observer.doc.getMap("padding").has("overflow")).toBe(false)
    await observer.accepted((doc) => addPlace(doc))
    const persistedResult = await app.collab.readDocument(found.id, owner.user)
    expect(persistedResult.state.byteLength).toBeLessThan(LIMITS.docBytesMax)
    const stored = persisted(found.id)
    expect(stored.getMap("padding").has("overflow")).toBe(false)
    expect(toSnapshot(stored).stopCount).toBe(1)
    stored.destroy()
  })

  it("serializes concurrent writers so two individually safe updates cannot jointly exceed the document limit", async () => {
    const owner = await guest()
    const found = await trip(owner.cookie)
    const a = await connect(owner.cookie, found.id)
    const b = await connect(owner.cookie, found.id)
    for (let i = 0; i < 4; i++)
      await a.accepted((doc) => doc.getMap("padding").set(String(i), "x".repeat(200_000)))
    await vi.waitFor(() => expect(b.doc.getMap("padding").size).toBe(4))
    await Promise.all([
      a.edit((doc) => doc.getMap("padding").set("a", "x".repeat(150_000))),
      b.edit((doc) => doc.getMap("padding").set("b", "x".repeat(150_000))),
    ])
    await vi.waitFor(() =>
      expect(
        [a.websocket.readyState, b.websocket.readyState].filter(
          (state) => state === WebSocket.CLOSED,
        ),
      ).toHaveLength(1),
    )
    const canonical = serverDoc(found.id)
    expect(Y.encodeStateAsUpdate(canonical).byteLength).toBeLessThan(LIMITS.docBytesMax)
    expect(
      Number(canonical.getMap("padding").has("a")) + Number(canonical.getMap("padding").has("b")),
    ).toBe(1)
  })

  it("rejects malformed update bytes on a scratch document and keeps peers usable", async () => {
    const owner = await guest()
    const found = await trip(owner.cookie)
    const observer = await connect(owner.cookie, found.id)
    const writer = await connect(owner.cookie, found.id)
    writer.websocket.send(syncFrame(writer.name, 2, new Uint8Array([255, 255, 255])))
    expect((await writer.close).code).toBe(1008)
    await observer.accepted((doc) => addPlace(doc))
    expect(toSnapshot(serverDoc(found.id)).stopCount).toBe(1)
  })

  it("counts pending out-of-order Yjs structs toward the document limit", async () => {
    const owner = await guest()
    const found = await trip(owner.cookie)
    const observer = await connect(owner.cookie, found.id)
    const writer = await connect(owner.cookie, found.id)
    const offline = new Y.Doc()
    offline.getMap("pending").set("omitted-clock-zero", true)
    try {
      for (let i = 0; i < 5; i++) {
        const vector = Y.encodeStateVector(offline)
        offline.getMap("pending").set(String(i), "x".repeat(220_000))
        const update = Y.encodeStateAsUpdate(offline, vector)
        const count = writer.ackCount
        writer.websocket.send(syncFrame(writer.name, 2, update))
        if (i < 4) await vi.waitFor(() => expect(writer.ackCount).toBeGreaterThan(count))
      }
      expect((await writer.close).code).toBe(1009)
      const canonical = serverDoc(found.id)
      expect(canonical.getMap("pending").size).toBe(0)
      expect(Y.encodeStateAsUpdate(canonical).byteLength).toBeGreaterThan(800_000)
      expect(Y.encodeStateAsUpdate(canonical).byteLength).toBeLessThan(LIMITS.docBytesMax)
      await observer.accepted((doc) => addPlace(doc))
    } finally {
      offline.destroy()
    }
  })

  it("stamps authenticated presence and does not persist it in the document", async () => {
    const owner = await guest()
    const found = await trip(owner.cookie)
    const client = await connect(owner.cookie, found.id)
    const state = {
      user: { id: "forged", name: "forged", color: 99 },
      selectedStopId: "selection",
      draggingStopId: null,
    }
    const payload = new Uint8Array([
      1,
      ...varUint(client.doc.clientID),
      1,
      ...text(JSON.stringify(state)),
    ])
    client.websocket.send(
      new Uint8Array([...text(client.name), MessageType.Awareness, ...sized(payload)]),
    )
    await vi.waitFor(() =>
      expect(serverDoc(found.id).awareness.getStates().get(client.doc.clientID)?.user).toEqual({
        id: owner.user.id,
        name: owner.user.nickname,
        color: owner.user.color,
      }),
    )
    expect(serverDoc(found.id).getMap("meta").has("user")).toBe(false)
  })

  it("flushes queued edits and pending stores before shutdown and can be destroyed twice", async () => {
    app.collab.hocuspocus.configuration.debounce = 10_000
    const owner = await guest()
    const found = await trip(owner.cookie)
    const client = await connect(owner.cookie, found.id)
    await client.accepted((doc) => addPlace(doc))
    expect(database.db.select().from(trips).where(eq(trips.id, found.id)).get()?.stopCount).toBe(0)
    const httpClosed = new Promise<void>((resolve) => server.close(() => resolve()))
    await Promise.all([app.collab.destroy(), app.collab.destroy()])
    await httpClosed
    expect((await client.close).code).toBe(1001)
    const stored = persisted(found.id)
    expect(toSnapshot(stored).stopCount).toBe(1)
    stored.destroy()
    expect(app.collab.hocuspocus.getDocumentsCount()).toBe(0)
  })
})
