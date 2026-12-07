import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import * as Y from "yjs"
import { notify } from "@/components/ui/toaster"
import { ApiError, api } from "@/lib/api"
import { queryClient } from "@/lib/query"
import { createCollaboration } from "./useCollaboration"

vi.mock("@/components/ui/toaster", () => ({ notify: { message: vi.fn(), success: vi.fn() } }))
vi.mock("@/lib/api", async (original) => ({
  ...(await original<typeof import("@/lib/api")>()),
  api: vi.fn(),
}))
vi.mock("@/lib/query", () => ({ queryClient: { invalidateQueries: vi.fn() } }))

/** Exercise the actual provider with a local event-only transport; no server or timers needed. */
class TestSocket extends EventTarget {
  static instances: TestSocket[] = []
  readyState = 0
  binaryType = ""
  send = vi.fn()
  constructor(public url: string) {
    super()
    TestSocket.instances.push(this)
  }
  open() {
    this.readyState = 1
    this.dispatchEvent(new Event("open"))
  }
  close(code = 1000, reason = "") {
    if (this.readyState === 3) return
    this.readyState = 3
    this.dispatchEvent(Object.assign(new Event("close"), { code, reason }))
  }
}

const resources: ReturnType<typeof createCollaboration>[] = []
const docs: Y.Doc[] = []
let browser: EventTarget

beforeEach(() => {
  vi.clearAllMocks()
  TestSocket.instances.length = 0
  browser = new EventTarget()
  vi.stubGlobal(
    "window",
    Object.assign(browser, { location: { protocol: "https:", host: "example.org" } }),
  )
  vi.stubGlobal("navigator", { onLine: true })
  vi.stubGlobal("WebSocket", TestSocket)
  vi.mocked(api).mockResolvedValue({ token: "token-one" })
})
afterEach(() => {
  for (const resource of resources.splice(0)) resource.destroy()
  for (const doc of docs.splice(0)) doc.destroy()
  vi.unstubAllGlobals()
})

function connect(readOnly = false) {
  const doc = new Y.Doc()
  docs.push(doc)
  const connection = createCollaboration("trip-id", doc, readOnly)
  resources.push(connection)
  return { doc, connection, provider: connection.provider }
}

function transport() {
  const socket = TestSocket.instances.at(-1)
  if (!socket) throw new Error("Expected transport")
  return socket
}

describe("connection resources", () => {
  it("shows terminal policy/payload failures once and never reconnects after online events", () => {
    const { connection, provider } = connect()
    const code = { code: 1009, reason: "Do not display arbitrary text" }
    transport().close(code.code, code.reason)
    expect(connection.getSnapshot()).toEqual({ syncState: "offline", readOnly: true })
    expect(provider.configuration.websocketProvider.shouldConnect).toBe(false)
    expect(notify.message).toHaveBeenCalledTimes(1)
    provider.configuration.onClose({ event: code })
    expect(notify.message).toHaveBeenCalledTimes(1)
    const count = TestSocket.instances.length
    browser.dispatchEvent(new Event("online"))
    expect(TestSocket.instances).toHaveLength(count)
  })

  it("retries a network token failure but stops and refetches membership for forbidden", async () => {
    const { provider, connection } = connect()
    const socket = transport()
    vi.mocked(api).mockRejectedValueOnce(new ApiError("NETWORK"))
    await expect(provider.getToken()).rejects.toThrow("NETWORK")
    // getToken itself is public; sendToken is the path that raises the auth failure event.
    vi.mocked(api).mockRejectedValueOnce(new ApiError("NETWORK"))
    await provider.sendToken()
    expect(socket.readyState).toBe(3)
    expect(connection.getSnapshot().syncState).toBe("offline")
    expect(connection.getSnapshot().readOnly).toBe(false)
    expect(provider.configuration.websocketProvider.shouldConnect).toBe(true)
    vi.mocked(api).mockRejectedValueOnce(new ApiError("FORBIDDEN", 403))
    await provider.sendToken()
    expect(connection.getSnapshot().readOnly).toBe(true)
    expect(provider.configuration.websocketProvider.shouldConnect).toBe(false)
    expect(queryClient.invalidateQueries).toHaveBeenCalledWith({ queryKey: ["trip", "trip-id"] })
  })

  it("reports offline and fully acknowledged reconnection once, not per retry", () => {
    const { provider, connection } = connect()
    browser.dispatchEvent(new Event("offline"))
    browser.dispatchEvent(new Event("offline"))
    expect(connection.getSnapshot().syncState).toBe("offline")
    expect(notify.message).toHaveBeenCalledTimes(1)
    browser.dispatchEvent(new Event("online"))
    transport().open()
    provider.authenticatedHandler("read-write")
    provider.synced = true
    expect(connection.getSnapshot().syncState).toBe("synced")
    expect(notify.success).toHaveBeenCalledTimes(1)
  })

  it("attaches the agreed document and fetches a fresh token on every auth callback", async () => {
    const { doc, provider } = connect()
    expect(provider.isAttached).toBe(true)
    expect(provider.document).toBe(doc)
    expect(provider.configuration.name).toBe("trip:trip-id")
    expect(provider.configuration.websocketProvider.configuration.url).toBe(
      "wss://example.org/collab",
    )
    expect(typeof provider.configuration.token).toBe("function")
    expect(await provider.getToken()).toBe("token-one")
    vi.mocked(api).mockResolvedValueOnce({ token: "token-two" })
    expect(await provider.getToken()).toBe("token-two")
    expect(api).toHaveBeenCalledTimes(2)
    expect(vi.mocked(api).mock.calls[0]?.[0]).toBe("/trips/trip-id/ws-token")
  })

  it("destroys the provider/socket once on document disposal and aborts token work", async () => {
    const { doc, connection, provider } = connect()
    const destroyProvider = vi.spyOn(provider, "destroy")
    const destroySocket = vi.spyOn(provider.configuration.websocketProvider, "destroy")
    await provider.getToken()
    const signal = vi.mocked(api).mock.calls[0]?.[1]?.signal
    doc.destroy()
    connection.destroy()
    expect(destroyProvider).toHaveBeenCalledTimes(1)
    expect(destroySocket).toHaveBeenCalledTimes(1)
    expect(signal?.aborted).toBe(true)
    expect(provider.isAttached).toBe(false)
    const count = TestSocket.instances.length
    browser.dispatchEvent(new Event("online"))
    browser.dispatchEvent(new Event("offline"))
    expect(TestSocket.instances).toHaveLength(count)
  })
})
