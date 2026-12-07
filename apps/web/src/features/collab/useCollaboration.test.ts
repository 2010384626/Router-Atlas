import { WebSocketStatus } from "@hocuspocus/provider"
import { describe, expect, it, vi } from "vitest"
import {
  collaborationRejection,
  collaborationSyncState,
  collaborationUrl,
} from "./useCollaboration"

vi.mock("@/components/ui/toaster", () => ({ notify: { message: vi.fn(), success: vi.fn() } }))

const synced = {
  online: true,
  status: WebSocketStatus.Connected,
  authenticated: true,
  synced: true,
  unsyncedChanges: false,
  readOnly: false,
  authFailed: false,
}

describe("collaboration status", () => {
  it("requires authentication, initial handshake and update acknowledgement", () => {
    expect(collaborationSyncState(synced)).toBe("synced")
    expect(collaborationSyncState({ ...synced, authenticated: false })).toBe("syncing")
    expect(collaborationSyncState({ ...synced, synced: false })).toBe("syncing")
    expect(collaborationSyncState({ ...synced, unsyncedChanges: true })).toBe("syncing")
    expect(collaborationSyncState({ ...synced, status: WebSocketStatus.Connecting })).toBe(
      "syncing",
    )
  })

  it("marks transport failures, offline browser and rejected auth as offline", () => {
    expect(collaborationSyncState({ ...synced, online: false })).toBe("offline")
    expect(collaborationSyncState({ ...synced, authFailed: true })).toBe("offline")
    expect(collaborationSyncState({ ...synced, status: WebSocketStatus.Disconnected })).toBe(
      "offline",
    )
  })

  it("does not wait for an upload acknowledgement on a read-only connection", () => {
    expect(collaborationSyncState({ ...synced, readOnly: true, unsyncedChanges: true })).toBe(
      "synced",
    )
    expect(collaborationSyncState({ ...synced, readOnly: true, synced: false })).toBe("syncing")
  })

  it("treats policy/payload closes as terminal without displaying untrusted server text", () => {
    expect(collaborationRejection({ code: 1008, reason: "Untrusted reason" })).toBe("FORBIDDEN")
    expect(collaborationRejection({ code: 1009 })).toBe("PAYLOAD_TOO_LARGE")
    expect(collaborationRejection({ code: 1000, reason: "FORBIDDEN" })).toBe("FORBIDDEN")
    expect(collaborationRejection({ code: 1000, reason: "INVALID_REQUEST" })).toBe(
      "INVALID_REQUEST",
    )
    expect(collaborationRejection({ code: 1000, reason: "PAYLOAD_TOO_LARGE" })).toBe(
      "PAYLOAD_TOO_LARGE",
    )
    expect(collaborationRejection({ code: 1001, reason: "Server shutdown" })).toBeNull()
    expect(collaborationRejection({ code: 1006 })).toBeNull()
  })

  it("connects through the same-origin collab path, upgrading HTTPS to WSS", () => {
    expect(collaborationUrl({ protocol: "http:", host: "localhost:5173" })).toBe(
      "ws://localhost:5173/collab",
    )
    expect(collaborationUrl({ protocol: "https:", host: "example.org" })).toBe(
      "wss://example.org/collab",
    )
  })
})
