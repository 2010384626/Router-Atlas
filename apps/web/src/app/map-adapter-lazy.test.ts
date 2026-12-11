import { beforeEach, describe, expect, it, vi } from "vitest"
import type { MapAdapter } from "@/features/map/adapters/types"

const setup = vi.hoisted(() => ({
  env: {
    mapProvider: "mock",
    tencentMapKey: "",
    tencentStyleLight: "LIGHT",
    tencentStyleDark: "DARK",
  },
  mockCreated: vi.fn(),
  tencentCreated: vi.fn(),
}))
vi.mock("@/lib/env", () => ({ webEnv: setup.env }))

function fakeMap(): MapAdapter {
  return {
    mount: vi.fn(async () => {}),
    destroy: vi.fn(),
    on: vi.fn(() => vi.fn()),
    setTheme: vi.fn(),
    setPadding: vi.fn(),
    flyTo: vi.fn(),
    getCenter: vi.fn(() => ({ lat: 1, lng: 2 })),
    getZoom: vi.fn(() => 14),
    isInteracting: vi.fn(() => false),
    setMarkers: vi.fn(),
    setRoutes: vi.fn(),
    setOverlays: vi.fn(),
    animateRoutesTo: vi.fn(async () => {}),
    project: vi.fn(() => ({ x: 10, y: 20 })),
  }
}
const host = {} as HTMLElement
const init = { center: { lat: 30, lng: 104 }, zoom: 12, theme: "light" as const }

beforeEach(() => {
  vi.resetModules()
  vi.clearAllMocks()
  setup.env.mapProvider = "mock"
  setup.env.tencentMapKey = ""
})

async function factory(map: MapAdapter) {
  vi.doMock("@/features/map/adapters/mock", () => ({
    MockMapAdapter: class {
      constructor() {
        setup.mockCreated()
        Object.assign(this, map)
      }
    },
  }))
  vi.doMock("@/features/map/adapters/tencent", () => ({
    TencentMapAdapter: class {
      constructor(options: unknown) {
        setup.tencentCreated(options)
        Object.assign(this, map)
      }
    },
  }))
  return (await import("@/features/map/adapters")).createMapAdapter
}

describe("lazy map provider selection", () => {
  it("does not construct a provider until mount and attaches live pre-mount subscriptions", async () => {
    const actual = fakeMap()
    const create = await factory(actual)
    const map = create()
    const handler = vi.fn()
    const unsubscribe = map.on("viewChange", handler)
    expect(setup.mockCreated).not.toHaveBeenCalled()
    await map.mount(host, init)
    expect(actual.on).toHaveBeenCalledWith("viewChange", handler)
    expect(actual.mount).toHaveBeenCalledWith(host, init)
    expect(map.getZoom()).toBe(14)
    map.setTheme("dark")
    expect(actual.setTheme).toHaveBeenCalledWith("dark")
    const layers = {
      walkRingCenter: null,
      showTraffic: true,
      crossDayArcs: [],
      arcColor: "#8a91ab",
    }
    map.setOverlays(layers)
    expect(actual.setOverlays).toHaveBeenCalledWith(layers)
    expect(actual.setRoutes).not.toHaveBeenCalled()
    unsubscribe()
    expect(vi.mocked(actual.on).mock.results[0].value).toHaveBeenCalledOnce()
  })

  it("does not attach subscriptions removed before the provider arrives", async () => {
    const actual = fakeMap()
    const map = (await factory(actual))()
    map.on("viewChange", vi.fn())()
    await map.mount(host, init)
    expect(actual.on).not.toHaveBeenCalled()
    map.destroy()
    expect(actual.destroy).toHaveBeenCalledOnce()
  })

  it("does not create a late map after unmount/StrictMode cleanup", async () => {
    const actual = fakeMap()
    const map = (await factory(actual))()
    const pending = map.mount(host, init)
    map.destroy()
    await pending
    expect(setup.mockCreated).not.toHaveBeenCalled()
    expect(actual.mount).not.toHaveBeenCalled()
  })

  it("requires both the Tencent provider and a key, otherwise uses mock", async () => {
    setup.env.mapProvider = "tencent"
    const actual = fakeMap()
    const create = await factory(actual)
    await create().mount(host, init)
    expect(setup.mockCreated).toHaveBeenCalledOnce()
    expect(setup.tencentCreated).not.toHaveBeenCalled()
    setup.env.tencentMapKey = "test-key-not-a-secret"
    await create().mount(host, init)
    expect(setup.tencentCreated).toHaveBeenCalledWith({
      key: setup.env.tencentMapKey,
      lightStyle: "LIGHT",
      darkStyle: "DARK",
    })
  })

  it("propagates mount failures to the existing map error/retry UI", async () => {
    const actual = fakeMap()
    vi.mocked(actual.mount).mockRejectedValueOnce(new Error("mount failed"))
    const create = await factory(actual)
    const failed = create()
    await expect(failed.mount(host, init)).rejects.toThrow("mount failed")
    failed.destroy()
    await expect(create().mount(host, init)).resolves.toBeUndefined()
    expect(actual.destroy).toHaveBeenCalledOnce()
    expect(actual.mount).toHaveBeenCalledTimes(2)
  })
})
