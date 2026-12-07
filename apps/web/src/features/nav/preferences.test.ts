import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { createNavPreferences, NAV_APP_STORAGE_KEY } from "./preferences"

let values: Map<string, string>
beforeEach(() => {
  values = new Map()
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  })
})
afterEach(() => vi.unstubAllGlobals())

describe("navigation preference", () => {
  it.each(["amap", "baidu", "tencent"] as const)("persists and restores %s", (app) => {
    const store = createNavPreferences()
    expect(store.getState().app).toBeNull()
    store.getState().setApp(app)
    expect(values.get(NAV_APP_STORAGE_KEY)).toBe(app)
    expect(createNavPreferences().getState().app).toBe(app)
  })

  it.each(["unknown", "", '{"app":"amap"}'])("ignores invalid stored value %s", (app) => {
    values.set(NAV_APP_STORAGE_KEY, app)
    expect(createNavPreferences().getState().app).toBeNull()
  })

  it("forgetting removes the old preference so the next click asks again", () => {
    values.set(NAV_APP_STORAGE_KEY, "baidu")
    const store = createNavPreferences()
    store.getState().setApp(null)
    expect(store.getState().app).toBeNull()
    expect(values.has(NAV_APP_STORAGE_KEY)).toBe(false)
    expect(createNavPreferences().getState().app).toBeNull()
  })

  it("works in memory when storage access is denied", () => {
    const denied = () => {
      throw new DOMException("Blocked", "SecurityError")
    }
    vi.stubGlobal("localStorage", { getItem: denied, setItem: denied, removeItem: denied })
    const store = createNavPreferences()
    expect(store.getState().app).toBeNull()
    expect(() => store.getState().setApp("amap")).not.toThrow()
    expect(store.getState().app).toBe("amap")
    expect(() => store.getState().setApp(null)).not.toThrow()
    expect(store.getState().app).toBeNull()
  })
})
