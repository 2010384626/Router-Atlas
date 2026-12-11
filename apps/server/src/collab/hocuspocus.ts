import type { IncomingMessage as HttpRequest, Server as HttpServer } from "node:http"
import type { Duplex } from "node:stream"
import { type Connection, type Document, Hocuspocus, IncomingMessage } from "@hocuspocus/server"
import { LIMITS, type TripRole, toSnapshot, updateMeta } from "@route-atlas/core"
import { and, eq, isNull } from "drizzle-orm"
import { type RawData, type WebSocket, WebSocketServer } from "ws"
import * as Y from "yjs"
import { type Identity, matchesIdentity } from "../auth/identity"
import { SessionManager } from "../auth/session"
import type { ServerDatabase } from "../db/client"
import { tripDocs, tripMembers, trips, users } from "../db/schema"
import type { ServerEnv } from "../env"
import { ApiError, notFound } from "../lib/errors"

export const COLLAB_MESSAGE_BYTES = 256 * 1024
const DOCUMENT_NAME = /^trip:[A-Za-z0-9_-]{12}$/
const ACCESS_DENIED = { code: 1008, reason: "FORBIDDEN" }
const INVALID_MESSAGE = { code: 1008, reason: "INVALID_REQUEST" }
const TOO_LARGE = { code: 1009, reason: "PAYLOAD_TOO_LARGE" }

interface CollabContext {
  identity?: Identity
  tripId?: string
}

interface CollaborationOptions {
  database: ServerDatabase
  env: ServerEnv
  now?: () => number
  /** Tests can exercise the real persistence hook without waiting for its default debounce. */
  debounce?: number
}

/** Hocuspocus serializes per connection, not per document. Hold this through apply, not just validation. */
class DocumentGate {
  private tail = Promise.resolve()

  async acquire(): Promise<() => void> {
    const previous = this.tail
    let release = () => {}
    this.tail = new Promise<void>((resolve) => {
      release = resolve
    })
    await previous
    return release
  }
}

function rawBytes(data: RawData): Uint8Array {
  if (Array.isArray(data)) return Buffer.concat(data)
  return data instanceof ArrayBuffer ? new Uint8Array(data) : data
}

/** A disposable Y.Doc is essential: Y.applyUpdate is not rollbackable if validation fails. */
function candidateUpdate(document: Y.Doc, update: Uint8Array): Y.Doc {
  const candidate = new Y.Doc()
  try {
    Y.applyUpdate(candidate, Y.encodeStateAsUpdate(document))
    Y.applyUpdate(candidate, update)
    // encodeStateAsUpdate also includes pending structs/deletes (out-of-order offline updates).
    if (Y.encodeStateAsUpdate(candidate).byteLength > LIMITS.docBytesMax) throw TOO_LARGE
    return candidate
  } catch (error) {
    candidate.destroy()
    throw error === TOO_LARGE ? error : INVALID_MESSAGE
  }
}

export class CollaborationServer {
  readonly hocuspocus: Hocuspocus<CollabContext>
  private readonly sessions: SessionManager
  private readonly now: () => number
  private readonly gates = new WeakMap<Y.Doc, DocumentGate>()
  private readonly changedAt = new WeakMap<Y.Doc, number>()
  private readonly messageReleases = new WeakMap<Connection, () => void>()
  private readonly connections = new Set<Connection<CollabContext>>()
  private readonly directOperations = new Set<Promise<unknown>>()
  private readonly sockets = new Set<WebSocket>()
  private websocketServer?: WebSocketServer
  private httpServer?: HttpServer
  private stopping = false
  private destroyPromise?: Promise<void>

  constructor(private readonly options: CollaborationOptions) {
    this.now = options.now ?? Date.now
    this.sessions = new SessionManager(options.env, this.now)
    this.hocuspocus = new Hocuspocus<CollabContext>({
      quiet: true,
      debounce: options.debounce ?? 2_000,
      maxDebounce: 10_000,
      authenticationTimeout: 10_000,
      maxUnauthenticatedQueueSize: COLLAB_MESSAGE_BYTES,
      maxUnauthenticatedQueueMessages: 32,
      maxPendingDocuments: 4,
      onAuthenticate: async ({ token, documentName, connectionConfig }) => {
        const context = await this.authenticate(token, documentName)
        connectionConfig.readOnly =
          this.membership(context.tripId, context.identity).role === "viewer"
        return context
      },
      onTokenSync: async ({ token, documentName, context, connection, connectionConfig }) => {
        const next = await this.authenticate(token, documentName)
        if (
          next.identity.id !== context.identity?.id ||
          next.identity.isGuest !== context.identity?.isGuest
        )
          this.reject(connection, ACCESS_DENIED)
        connection.readOnly = this.membership(next.tripId, next.identity).role === "viewer"
        connectionConfig.readOnly = connection.readOnly
        return next
      },
      onLoadDocument: async ({ documentName, context }) => {
        if (this.stopping || !DOCUMENT_NAME.test(documentName)) throw ACCESS_DENIED
        const tripId = documentName.slice(5)
        this.membership(tripId, context.identity)
        const stored = options.database.db
          .select()
          .from(tripDocs)
          .where(eq(tripDocs.tripId, tripId))
          .get()
        if (!stored) throw ACCESS_DENIED
        if (stored.state.byteLength > LIMITS.docBytesMax) {
          console.warn("[collab] stored document exceeds size limit")
          throw TOO_LARGE
        }
        return new Uint8Array(stored.state)
      },
      connected: async ({ connection, context, documentName }) => {
        try {
          if (this.stopping) throw ACCESS_DENIED
          connection.readOnly =
            this.membership(documentName.slice(5), context.identity).role === "viewer"
        } catch {
          this.reject(connection, ACCESS_DENIED)
        }
        this.connections.add(connection)
        connection.onClose(() => {
          // A socket can close while its final frame is awaiting the document gate.
          // Keep it in the shutdown drain set until that frame has completed.
          void connection.waitForPendingMessages().then(() => this.connections.delete(connection))
        })
      },
      beforeHandleMessage: async ({ connection, document, context, update }) => {
        const release = await this.gate(document).acquire()
        try {
          if (update.byteLength > COLLAB_MESSAGE_BYTES) throw TOO_LARGE
          // Never trust the role in a five-minute-old JWT, even after connection establishment.
          const membership = this.membership(document.name.slice(5), context.identity)
          connection.readOnly = membership.role === "viewer"
          this.messageReleases.set(connection, release)
        } catch (error) {
          release()
          this.reject(connection, error === TOO_LARGE ? TOO_LARGE : ACCESS_DENIED)
        }
      },
      beforeSync: async ({ document, connection, type, payload, context }) => {
        if (type !== 1 && type !== 2) return // SyncStep1 carries a state vector, not a document update.
        let candidate: Y.Doc | undefined
        try {
          const role = this.membership(document.name.slice(5), context.identity).role
          connection.readOnly = role === "viewer"
          candidate = candidateUpdate(document, payload)
          if (role === "viewer") {
            if (
              !Buffer.from(Y.encodeStateAsUpdate(candidate)).equals(Y.encodeStateAsUpdate(document))
            ) {
              throw ACCESS_DENIED
            }
          } else if (
            role !== "owner" &&
            candidate.getMap("meta").get("title") !== document.getMap("meta").get("title")
          ) {
            throw ACCESS_DENIED
          }
        } catch (error) {
          this.reject(
            connection,
            error === TOO_LARGE
              ? TOO_LARGE
              : error === ACCESS_DENIED
                ? ACCESS_DENIED
                : INVALID_MESSAGE,
          )
        } finally {
          candidate?.destroy()
        }
      },
      afterHandleMessage: async ({ connection }) => {
        this.messageReleases.get(connection)?.()
        this.messageReleases.delete(connection)
      },
      beforeHandleAwareness: async ({ connection, context, states, removedClients, document }) => {
        if (!connection) return
        const membership = this.membership(document.name.slice(5), context?.identity)
        const otherClients = new Set<number>()
        for (const peer of document.getConnections()) {
          if (peer !== connection) {
            for (const clientId of document.getClients(peer)) otherClients.add(clientId)
          }
        }
        // Presence is not an identity source. A client cannot impersonate or remove another peer.
        for (const [clientId, state] of states) {
          if (otherClients.has(clientId)) {
            states.delete(clientId)
            continue
          }
          states.set(clientId, {
            user: { id: membership.uid, name: membership.nickname, color: membership.color },
            selectedStopId:
              typeof state.selectedStopId === "string" ? state.selectedStopId.slice(0, 64) : null,
            draggingStopId:
              membership.role !== "viewer" && typeof state.draggingStopId === "string"
                ? state.draggingStopId.slice(0, 64)
                : null,
          })
        }
        for (const clientId of removedClients) {
          if (!document.getClients(connection).has(clientId)) removedClients.delete(clientId)
        }
      },
      onChange: async ({ document }) => {
        this.changedAt.set(document, this.now())
      },
      onStoreDocument: async ({ document }) => this.persist(document),
    })
  }

  private gate(document: Y.Doc): DocumentGate {
    let gate = this.gates.get(document)
    if (!gate) {
      gate = new DocumentGate()
      this.gates.set(document, gate)
    }
    return gate
  }

  private membership(tripId: string, identity: Identity | undefined) {
    if (!identity) throw ACCESS_DENIED
    const member = this.options.database.db
      .select({
        role: tripMembers.role,
        uid: users.id,
        nickname: users.nickname,
        color: users.color,
      })
      .from(tripMembers)
      .innerJoin(trips, eq(trips.id, tripMembers.tripId))
      .innerJoin(users, eq(users.id, tripMembers.userId))
      .where(and(eq(trips.id, tripId), matchesIdentity(identity), isNull(trips.deletedAt)))
      .get()
    if (!member) throw ACCESS_DENIED
    return member
  }

  private async authenticate(token: string, documentName: string) {
    const claims = await this.sessions.readWsToken(token)
    if (
      this.stopping ||
      !claims ||
      !DOCUMENT_NAME.test(documentName) ||
      documentName !== `trip:${claims.tripId}`
    ) {
      throw ACCESS_DENIED
    }
    this.membership(claims.tripId, claims.identity)
    return { identity: claims.identity, tripId: claims.tripId }
  }

  private reject(connection: Connection, error: { code: number; reason: string }): never {
    if (error === TOO_LARGE) console.warn("[collab] rejected oversized message or document")
    connection.readOnly = true
    connection.close(error)
    connection.webSocket.close(error.code, error.reason)
    throw error
  }

  private persist(document: Document) {
    const { db } = this.options.database
    const tripId = document.name.slice(5)
    const trip = db
      .select()
      .from(trips)
      .where(and(eq(trips.id, tripId), isNull(trips.deletedAt)))
      .get()
    if (!trip) return // A pending debounce must not resurrect a soft-deleted trip.
    const state = Buffer.from(Y.encodeStateAsUpdate(document))
    if (state.byteLength > LIMITS.docBytesMax) throw TOO_LARGE
    const previous = db.select().from(tripDocs).where(eq(tripDocs.tripId, tripId)).get()
    if (previous?.state.equals(state)) return // Opening/reading a direct connection is not an edit.
    const snapshot = toSnapshot(document)
    const timestamp = this.now()
    try {
      db.transaction((tx) => {
        tx.update(tripDocs)
          .set({ state, updatedAt: timestamp })
          .where(eq(tripDocs.tripId, tripId))
          .run()
        tx.update(trips)
          .set({
            title: snapshot.meta.title,
            dayCount: snapshot.days.length,
            stopCount: snapshot.stopCount,
            updatedAt: timestamp,
          })
          .where(eq(trips.id, tripId))
          .run()
      })
    } catch {
      // Hocuspocus logs hook errors. Never let a driver error include user data or SQL parameters.
      throw new Error("Collaboration persistence failed")
    }
  }

  /** REST and WebSocket edits use one canonical document and one mutation gate. */
  private withDocument<T>(
    tripId: string,
    identity: Identity,
    action: (document: Document, role: TripRole) => T,
  ): Promise<T> {
    const operation = this.useDocument(tripId, identity, action)
    this.directOperations.add(operation)
    void operation.then(
      () => this.directOperations.delete(operation),
      () => this.directOperations.delete(operation),
    )
    return operation
  }

  private async useDocument<T>(
    tripId: string,
    identity: Identity,
    action: (document: Document, role: TripRole) => T,
  ): Promise<T> {
    if (this.stopping) throw new ApiError(503, "INTERNAL", "Server is shutting down")
    try {
      this.membership(tripId, identity)
    } catch {
      throw notFound()
    }
    const direct = await this.hocuspocus.openDirectConnection(`trip:${tripId}`, {
      identity,
      tripId,
    })
    try {
      const document = direct.document
      if (!document) throw notFound()
      const release = await this.gate(document).acquire()
      try {
        let role: TripRole
        try {
          role = this.membership(tripId, identity).role
        } catch {
          throw notFound()
        }
        return action(document, role)
      } finally {
        release()
      }
    } finally {
      await direct.disconnect()
    }
  }

  /** Lists must reflect accepted live edits even while binary persistence is debounced. */
  liveSummary(tripId: string) {
    const document = this.hocuspocus.documents.get(`trip:${tripId}`)
    if (!document) return undefined
    const snapshot = toSnapshot(document)
    const updatedAt = this.changedAt.get(document)
    return {
      title: snapshot.meta.title,
      dayCount: snapshot.days.length,
      stopCount: snapshot.stopCount,
      ...(updatedAt === undefined ? {} : { updatedAt }),
    }
  }

  readDocument(tripId: string, identity: Identity): Promise<{ state: Buffer; title: string }> {
    return this.withDocument(tripId, identity, (document) => ({
      state: Buffer.from(Y.encodeStateAsUpdate(document)),
      title: toSnapshot(document).meta.title,
    }))
  }

  async rename(tripId: string, identity: Identity, title: string): Promise<void> {
    await this.withDocument(tripId, identity, (document, role) => {
      if (role !== "owner") throw new ApiError(403, "FORBIDDEN", "Only the owner can rename a trip")
      const scratch = new Y.Doc()
      try {
        Y.applyUpdate(scratch, Y.encodeStateAsUpdate(document))
        const vector = Y.encodeStateVector(scratch)
        updateMeta(scratch, { title })
        const update = Y.encodeStateAsUpdate(scratch, vector)
        const candidate = candidateUpdate(document, update)
        candidate.destroy()
        // The direct connection owns this canonical document. Applying the validated delta
        // preserves concurrent content, broadcasts normally, and reaches the normal store hook.
        document.transact(() => Y.applyUpdate(document, update), {
          source: "local",
          context: { identity, tripId },
        })
        this.persist(document) // REST success means durable; Hocuspocus swallows store-hook failures.
      } catch (error) {
        if (error === TOO_LARGE)
          throw new ApiError(413, "PAYLOAD_TOO_LARGE", "Trip document is too large")
        throw error
      } finally {
        scratch.destroy()
      }
    })
  }

  private revokeMatching(matches: (connection: Connection<CollabContext>) => boolean) {
    for (const connection of this.connections) {
      if (!matches(connection)) continue
      connection.readOnly = true
      connection.close(ACCESS_DENIED)
      connection.webSocket.close(ACCESS_DENIED.code, ACCESS_DENIED.reason)
    }
  }

  revoke(tripId: string, uid?: string) {
    this.revokeMatching(
      (connection) =>
        connection.document.name === `trip:${tripId}` &&
        (!uid || connection.context.identity?.id === uid),
    )
  }

  /** After the database commits, disconnect passive readers as well as active writers. */
  revokeGuest(uid: string) {
    this.revokeMatching(({ context: { identity } }) => identity?.id === uid && identity.isGuest)
  }

  attach(server: HttpServer): void {
    if (this.httpServer) throw new Error("Collaboration is already attached")
    this.httpServer = server
    this.websocketServer = new WebSocketServer({
      noServer: true,
      maxPayload: COLLAB_MESSAGE_BYTES,
      perMessageDeflate: false,
    })
    server.on("upgrade", this.upgrade)
  }

  private upgrade = (request: HttpRequest, socket: Duplex, head: Buffer) => {
    if (this.stopping || request.url?.split("?")[0] !== "/collab") {
      socket.end("HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n")
      return
    }
    this.websocketServer?.handleUpgrade(request, socket, head, (websocket) => {
      this.sockets.add(websocket)
      const headers = new Headers()
      for (const [key, value] of Object.entries(request.headers)) {
        if (value !== undefined) headers.set(key, Array.isArray(value) ? value.join(", ") : value)
      }
      const client = this.hocuspocus.handleConnection(
        websocket,
        new Request("http://localhost/collab", { headers }),
      )
      websocket.on("pong", () => client.touch())
      websocket.on("message", (data, binary) => {
        if (this.stopping) return
        try {
          const bytes = rawBytes(data)
          if (!binary || bytes.byteLength > COLLAB_MESSAGE_BYTES) throw INVALID_MESSAGE
          // Reject malformed/unbounded document addresses before Hocuspocus can log them.
          const address = new IncomingMessage(bytes).readVarString()
          if (address.length > 128 || !DOCUMENT_NAME.test(address.split("\0")[0]))
            throw INVALID_MESSAGE
          client.handleMessage(bytes)
        } catch {
          websocket.close(INVALID_MESSAGE.code, INVALID_MESSAGE.reason)
        }
      })
      websocket.on("error", () => console.warn("[collab] websocket transport or payload rejected"))
      websocket.once("close", () => {
        this.sockets.delete(websocket)
        client.handleClose()
      })
    })
  }

  destroy(): Promise<void> {
    this.destroyPromise ??= this.stop()
    return this.destroyPromise
  }

  private async stop() {
    this.stopping = true
    this.httpServer?.off("upgrade", this.upgrade)
    await Promise.allSettled(this.directOperations)
    await Promise.allSettled(this.hocuspocus.loadingDocuments.values())
    await Promise.all(
      [...this.connections].map((connection) => connection.waitForPendingMessages()),
    )
    // Surface a storage failure to the process before it closes SQLite, rather than silently exiting.
    for (const document of this.hocuspocus.documents.values()) this.persist(document)
    const closed = [...this.sockets].map(
      (websocket) =>
        new Promise<void>((resolve) => {
          const timeout = setTimeout(() => websocket.terminate(), 1_000)
          timeout.unref()
          websocket.once("close", () => {
            clearTimeout(timeout)
            resolve()
          })
          websocket.close(1001, "Server shutdown")
        }),
    )
    this.hocuspocus.closeConnections()
    await Promise.all(closed)
    for (const document of this.hocuspocus.documents.values()) {
      await this.hocuspocus.storeDocumentHooks(
        document,
        {
          instance: this.hocuspocus,
          clientsCount: 0,
          document,
          documentName: document.name,
          lastContext: {},
          lastTransactionOrigin: { source: "local" },
        },
        true,
      )
      await this.hocuspocus.unloadDocument(document)
    }
    await Promise.all(this.hocuspocus.unloadingDocuments.values())
    if (this.websocketServer)
      await new Promise<void>((resolve) => this.websocketServer?.close(() => resolve()))
    await this.hocuspocus.hooks("onDestroy", { instance: this.hocuspocus })
  }
}
