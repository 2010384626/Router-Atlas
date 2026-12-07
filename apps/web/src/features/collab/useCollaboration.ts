import {
  HocuspocusProvider,
  HocuspocusProviderWebsocket,
  WebSocketStatus,
} from "@hocuspocus/provider"
import { useEffect, useState, useSyncExternalStore } from "react"
import type * as Y from "yjs"
import { notify } from "@/components/ui/toaster"
import type { SyncState } from "@/features/trip/SyncStatus"
import { ApiError, api } from "@/lib/api"
import { i18n } from "@/lib/i18n"
import { queryClient } from "@/lib/query"

export interface CollaborationState {
  syncState: SyncState
  readOnly: boolean
}

interface SyncInputs {
  online: boolean
  status: WebSocketStatus
  authenticated: boolean
  synced: boolean
  unsyncedChanges: boolean
  readOnly: boolean
  authFailed: boolean
}

/** A transport connection alone is not a completed sync. Read-only clients never upload. */
export function collaborationSyncState(input: SyncInputs): SyncState {
  if (!input.online || input.authFailed || input.status === WebSocketStatus.Disconnected)
    return "offline"
  if (
    input.status === WebSocketStatus.Connected &&
    input.authenticated &&
    input.synced &&
    (input.readOnly || !input.unsyncedChanges)
  )
    return "synced"
  return "syncing"
}

export function collaborationUrl(location: Pick<Location, "protocol" | "host">): string {
  return `${location.protocol === "https:" ? "wss:" : "ws:"}//${location.host}/collab`
}

/** Hocuspocus also sends document-level closes (code 1000) carrying the server's machine code. */
export function collaborationRejection(event: { code?: number; reason?: string }) {
  if (event.code === 1009 || event.reason === "PAYLOAD_TOO_LARGE") return "PAYLOAD_TOO_LARGE"
  if (event.reason === "INVALID_REQUEST") return "INVALID_REQUEST"
  if (event.code === 1008 || event.reason === "FORBIDDEN") return "FORBIDDEN"
  return null
}

/** Owns one document connection. Both React cleanup and document destruction may call destroy. */
export function createCollaboration(tripId: string, doc: Y.Doc, readOnly = false) {
  let disposed = false
  let online = navigator.onLine
  let authFailed = false
  let denied = false
  let rejectionNotified = false
  let tokenError: unknown
  let outage = false
  let transport = WebSocketStatus.Connecting
  let current: CollaborationState = { syncState: online ? "syncing" : "offline", readOnly }
  const listeners = new Set<() => void>()
  const requests = new AbortController()
  const socket = new HocuspocusProviderWebsocket({
    url: collaborationUrl(window.location),
    autoConnect: false,
  })

  const publish = () => {
    if (disposed) return
    const canOnlyRead = readOnly || denied || provider.authorizedScope === "readonly"
    const syncState = collaborationSyncState({
      online,
      status: transport,
      authenticated: provider.isAuthenticated,
      synced: provider.isSynced,
      unsyncedChanges: provider.hasUnsyncedChanges,
      readOnly: canOnlyRead,
      authFailed,
    })
    if (syncState === "offline" && !outage && !denied) {
      outage = true
      notify.message(i18n.t("trip.offlineToast"))
    } else if (syncState === "synced" && outage) {
      outage = false
      notify.success(i18n.t("trip.backOnline"))
    }
    if (current.syncState === syncState && current.readOnly === canOnlyRead) return
    current = { syncState, readOnly: canOnlyRead }
    for (const listener of listeners) listener()
  }

  const reject = (code: "FORBIDDEN" | "INVALID_REQUEST" | "PAYLOAD_TOO_LARGE") => {
    if (disposed) return
    denied = true
    authFailed = true
    socket.disconnect()
    if (!rejectionNotified) {
      rejectionNotified = true
      notify.message(i18n.t(`errors.${code}`))
      if (code === "FORBIDDEN") void queryClient.invalidateQueries({ queryKey: ["trip", tripId] })
    }
  }

  const provider = new HocuspocusProvider({
    websocketProvider: socket,
    document: doc,
    name: `trip:${tripId}`,
    token: async () => {
      // Hocuspocus invokes this for every authentication, including reconnects after expiry.
      tokenError = undefined
      try {
        const result = await api<{ token: string }>(`/trips/${tripId}/ws-token`, {
          signal: requests.signal,
        })
        requests.signal.throwIfAborted()
        return result.token
      } catch (error) {
        tokenError = error
        throw error
      }
    },
    onOpen: () => {
      authFailed = false
      publish()
    },
    onStatus: ({ status }) => {
      transport = status
      // The socket emits disconnected before its close payload reaches the provider. Let
      // onClose classify policy failures first, rather than promise they will auto-sync later.
      if (status !== WebSocketStatus.Disconnected) publish()
    },
    onAuthenticated: publish,
    onSynced: publish,
    onUnsyncedChanges: publish,
    onClose: ({ event }) => {
      const rejection = collaborationRejection(event)
      if (rejection) reject(rejection)
      transport = WebSocketStatus.Disconnected
      publish()
    },
    onAuthenticationFailed: () => {
      if (disposed) return
      authFailed = true
      denied =
        tokenError === undefined ||
        (tokenError instanceof ApiError &&
          (tokenError.status === 401 || tokenError.status === 403 || tokenError.status === 404))
      if (denied) {
        reject("FORBIDDEN")
      } else {
        // sendToken catches callback failures. Close the socket so its standard backoff retries
        // instead of leaving an open-but-unauthenticated connection stuck forever.
        socket.webSocket?.close()
      }
      publish()
    },
  })

  const offline = () => {
    online = false
    socket.disconnect()
    provider.onClose()
    publish()
  }
  const reconnect = () => {
    online = true
    if (!denied) {
      transport = WebSocketStatus.Connecting
      // If an offline close is still pending, its close handler must schedule reconnect too.
      socket.shouldConnect = true
      void socket.connect()
    }
    publish()
  }
  const destroy = () => {
    if (disposed) return
    disposed = true
    requests.abort()
    window.removeEventListener("offline", offline)
    window.removeEventListener("online", reconnect)
    doc.off("destroy", destroy)
    provider.destroy()
    socket.destroy()
    listeners.clear()
  }

  window.addEventListener("offline", offline)
  window.addEventListener("online", reconnect)
  doc.on("destroy", destroy)
  provider.attach()
  if (online) void socket.connect()
  publish()

  return {
    provider,
    getSnapshot: () => current,
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    destroy,
  }
}

type Connection = ReturnType<typeof createCollaboration>
const INITIAL: CollaborationState = { syncState: "syncing", readOnly: false }
const subscribeNone = () => () => {}
const initialState = () => INITIAL

export function useCollaboration(tripId: string, doc: Y.Doc, readOnly: boolean) {
  const [connection, setConnection] = useState<{
    doc: Y.Doc
    value: Connection
    readOnly: boolean
  } | null>(null)
  useEffect(() => {
    const value = createCollaboration(tripId, doc, readOnly)
    setConnection({ doc, value, readOnly })
    return value.destroy
  }, [tripId, doc, readOnly])
  const active =
    connection?.doc === doc && connection.readOnly === readOnly ? connection.value : null
  const state = useSyncExternalStore(
    active?.subscribe ?? subscribeNone,
    active?.getSnapshot ?? initialState,
  )
  return { ...state, readOnly: readOnly || state.readOnly, provider: active?.provider ?? null }
}
