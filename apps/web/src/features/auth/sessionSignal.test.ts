import { afterEach, expect, it, vi } from "vitest"
import { onSessionChange } from "./sessionSignal"

afterEach(() => vi.unstubAllGlobals())

it("keeps an unchanged cached editor on browser back, but drops it after another tab changes the session", () => {
  const window = new EventTarget()
  const storage = new Map<string, string>()
  vi.stubGlobal("window", window)
  vi.stubGlobal("localStorage", { getItem: (key: string) => storage.get(key) ?? null })
  const notify = vi.fn()
  const stop = onSessionChange(notify)
  const cache = (type: string) =>
    window.dispatchEvent(Object.assign(new Event(type), { persisted: true }))
  cache("pagehide")
  cache("pageshow")
  expect(notify).not.toHaveBeenCalled()
  cache("pagehide")
  storage.set("ra.session.change", "new-version")
  cache("pageshow")
  expect(notify).toHaveBeenCalledTimes(1)
  // Browsers may deliver the queued storage event after restoring from the back/forward cache.
  const change = () =>
    window.dispatchEvent(Object.assign(new Event("storage"), { key: "ra.session.change" }))
  change()
  expect(notify).toHaveBeenCalledTimes(1)
  stop()
  storage.set("ra.session.change", "last-version")
  change()
  expect(notify).toHaveBeenCalledTimes(1)
})
