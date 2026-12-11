import { haversine } from "@route-atlas/core/geo"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { MockMapAdapter } from "./mock"
import { TencentMapAdapter, tencentClick, tencentLineColor } from "./tencent"
import type {
  TencentCircleGeometry,
  TencentCircleOptions,
  TencentCircleStyleOptions,
  TencentLatLng,
  TencentLineGeometry,
  TencentLineStyleOptions,
  TencentListener,
  TencentMapOptions,
  TencentOverlayOptions,
  TencentPolylineOptions,
  TencentSdk,
} from "./tencentSdk"
import type { MapOverlays, MarkerSpec, RouteSpec } from "./types"
import { EMPTY_PADDING, projectPoint } from "./view"

const motion = vi.hoisted(() => ({ reduced: false }))
vi.mock("../markerDom", async (importOriginal) => {
  const dom = await importOriginal<typeof import("../markerDom")>()
  return {
    prefersReducedMotion: () => motion.reduced,
    createMarkerEl: (spec: MarkerSpec) => {
      if (spec.kind === "transit-node") return dom.createMarkerEl(spec)
      const el = document.createElement("div")
      el.className = "ra-marker"
      el.dataset.markerId = spec.id
      return el
    },
    updateMarkerEl: (el: HTMLElement, spec: MarkerSpec) => {
      if (spec.kind === "transit-node") dom.updateMarkerEl(el, spec)
      else el.dataset.markerId = spec.id
    },
  }
})

class FakeElement extends EventTarget {
  className = ""
  classList = {
    add: (name: string) => {
      this.className = name
    },
  }
  attributes: Record<string, string> = {}
  setAttribute(name: string, value: string) {
    this.attributes[name] = value
  }
  dataset: Record<string, string> = {}
  style: Record<string, string> = {}
  children: FakeElement[] = []
  parent: FakeElement | null = null
  clientWidth = 1440
  clientHeight = 900
  async = false
  src = ""
  onerror: (() => void) | null = null
  append(...children: FakeElement[]) {
    for (const child of children) this.insertBefore(child, null)
  }
  insertBefore(child: FakeElement, next: FakeElement | null) {
    child.remove()
    child.parent = this
    if (next) this.children.splice(this.children.indexOf(next), 0, child)
    else this.children.push(child)
  }
  get firstElementChild() {
    return this.children[0] ?? null
  }
  get nextElementSibling(): FakeElement | null {
    const siblings = this.parent?.children
    return siblings?.[siblings.indexOf(this) + 1] ?? null
  }
  remove() {
    if (this.parent) this.parent.children = this.parent.children.filter((child) => child !== this)
    this.parent = null
  }
  getAnimations() {
    return []
  }
  closest(selector: string): FakeElement | null {
    return selector === `.${this.className}` ? this : (this.parent?.closest(selector) ?? null)
  }
}

class FakeLatLng implements TencentLatLng {
  constructor(
    public lat: number,
    public lng: number,
  ) {}
  getLat() {
    return this.lat
  }
  getLng() {
    return this.lng
  }
}

class FakeMap {
  static instances: FakeMap[] = []
  center: TencentLatLng
  zoom: number
  offset = { x: 0, y: 0 }
  styleId: string
  setBaseMap = vi.fn<(baseMap: TencentMapOptions["baseMap"]) => void>()
  destroyed = false
  listeners = new Map<string, Set<TencentListener>>()
  overlays = new Set<FakeOverlay>()
  constructor(
    public el: HTMLElement,
    public options: TencentMapOptions,
  ) {
    this.center = options.center
    this.zoom = options.zoom
    this.styleId = options.mapStyleId
    FakeMap.instances.push(this)
  }
  setCenter(center: TencentLatLng) {
    this.center = center
    for (const overlay of this.overlays) overlay.updateDOM()
  }
  setZoom(zoom: number) {
    this.zoom = zoom
    for (const overlay of this.overlays) overlay.updateDOM()
  }
  setOffset(offset: { x: number; y: number }) {
    this.offset = offset
    for (const overlay of this.overlays) overlay.updateDOM()
  }
  setMapStyleId(id: string) {
    this.styleId = id
  }
  getCenter() {
    return this.center
  }
  getZoom() {
    return this.zoom
  }
  projectToContainer(point: TencentLatLng) {
    const pixel = projectPoint(
      { lat: point.getLat(), lng: point.getLng() },
      { lat: this.center.getLat(), lng: this.center.getLng() },
      this.zoom,
      { width: this.el.clientWidth, height: this.el.clientHeight, padding: EMPTY_PADDING },
    )
    return { x: pixel.x + this.offset.x, y: pixel.y + this.offset.y }
  }
  on(event: string, listener: TencentListener) {
    const set = this.listeners.get(event) ?? new Set<TencentListener>()
    set.add(listener)
    this.listeners.set(event, set)
  }
  off(event: string, listener: TencentListener) {
    this.listeners.get(event)?.delete(listener)
  }
  emit(event: string, value?: unknown) {
    for (const listener of this.listeners.get(event) ?? []) listener(value)
  }
  destroy() {
    this.destroyed = true
  }
}

class FakeOverlay {
  map: FakeMap
  dom: HTMLElement
  destroyed = false
  constructor(options: TencentOverlayOptions) {
    this.map = options.map as FakeMap
    this.onInit(options)
    this.dom = this.createDOM()
    this.map.el.append(this.dom)
    this.map.overlays.add(this)
    this.updateDOM()
  }
  onInit(_options: TencentOverlayOptions) {}
  onDestroy() {}
  createDOM(): HTMLElement {
    return document.createElement("div")
  }
  updateDOM() {}
  getMap() {
    return this.map
  }
  destroy() {
    this.onDestroy()
    this.destroyed = true
    this.map.overlays.delete(this)
  }
}

class FakeGeometryLayer<G> {
  styles: Record<string, object>
  geometries: G[]
  destroyed = false
  constructor(options: { styles: Record<string, object>; geometries: G[] }) {
    this.styles = options.styles
    this.geometries = options.geometries
  }
  setStyles(styles: Record<string, object>) {
    this.styles = styles
  }
  setGeometries(geometries: G[]) {
    this.geometries = geometries
  }
  destroy() {
    this.destroyed = true
  }
}

class FakePolyline extends FakeGeometryLayer<TencentLineGeometry> {
  static instances: FakePolyline[] = []
  constructor(public options: TencentPolylineOptions) {
    super(options)
    FakePolyline.instances.push(this)
  }
}

class FakeCircle extends FakeGeometryLayer<TencentCircleGeometry> {
  static instances: FakeCircle[] = []
  constructor(public options: TencentCircleOptions) {
    super(options)
    FakeCircle.instances.push(this)
  }
}

const sdk: TencentSdk = {
  Map: FakeMap,
  LatLng: FakeLatLng,
  DOMOverlay: FakeOverlay,
  MultiPolyline: FakePolyline,
  PolylineStyle: class {
    constructor(public options: TencentLineStyleOptions) {}
  },
  MultiCircle: FakeCircle,
  CircleStyle: class {
    constructor(public options: TencentCircleStyleOptions) {}
  },
}

const init = { center: { lat: 30.66, lng: 104.06 }, zoom: 12, theme: "light" as const }
const config = { key: "unit-test-key", lightStyle: "style1", darkStyle: "style2" }
const tone = { fill: "#1D9BF0", on: "#0F1222", edge: "#0B6FB8" }
const route: RouteSpec = {
  id: "day-1:a:b:schematic",
  dayId: "day-1",
  kind: "schematic",
  tone,
  paths: [
    [
      { lat: 30.66, lng: 104.06 },
      { lat: 30.665, lng: 104.065 },
      { lat: 30.67, lng: 104.06 },
    ],
  ],
}
let frames: Map<number, FrameRequestCallback>
let clock = 0
let frameId = 0
let host: FakeElement
let adapters: Array<TencentMapAdapter | MockMapAdapter>

function frameAt(time: number) {
  clock = time
  const callbacks = [...frames.values()]
  frames.clear()
  for (const callback of callbacks) callback(time)
}

async function mount(mapConfig = config, theme: "light" | "dark" = "light") {
  const adapter = new TencentMapAdapter(mapConfig, async () => sdk)
  adapters.push(adapter)
  const promise = adapter.mount(host as unknown as HTMLElement, { ...init, theme })
  await Promise.resolve()
  const map = FakeMap.instances.at(-1)
  if (!map) throw new Error("Expected map creation")
  map.emit("tilesloaded")
  await promise
  const line = FakePolyline.instances.at(-1)
  if (!line) throw new Error("Expected polyline creation")
  return { adapter, map, line }
}

beforeEach(() => {
  vi.useFakeTimers()
  clock = 0
  frameId = 0
  frames = new Map()
  adapters = []
  host = new FakeElement()
  FakeMap.instances = []
  FakePolyline.instances = []
  FakeCircle.instances = []
  motion.reduced = false
  const fakeWindow = Object.assign(new EventTarget(), {
    setTimeout: globalThis.setTimeout,
    clearTimeout: globalThis.clearTimeout,
    devicePixelRatio: 1,
  })
  vi.stubGlobal("window", fakeWindow)
  vi.stubGlobal("Element", FakeElement)
  vi.stubGlobal("document", {
    createElement: () => new FakeElement(),
    createElementNS: () => new FakeElement(),
    head: new FakeElement(),
  })
  vi.stubGlobal("getComputedStyle", () => ({ getPropertyValue: () => "#666C86" }))
  vi.stubGlobal("performance", { now: () => clock })
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    frames.set(++frameId, callback)
    return frameId
  })
  vi.stubGlobal("cancelAnimationFrame", (id: number) => frames.delete(id))
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  )
})

afterEach(() => {
  for (const adapter of adapters) adapter.destroy()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe("Tencent API boundary", () => {
  it("extracts POI coordinates separately and normalizes all coordinates to six decimals", () => {
    expect(
      tencentClick({
        latLng: new FakeLatLng(30.66666666, 104.11111119),
        poi: { name: "宽窄巷子", latLng: new FakeLatLng(30.66333, 104.05216) },
      }),
    ).toEqual({
      latLng: { lat: 30.666667, lng: 104.111111 },
      poi: { name: "宽窄巷子", latLng: { lat: 30.66333, lng: 104.05216 } },
    })
    expect(tencentClick({ latLng: new FakeLatLng(Number.NaN, 104) })).toBeNull()
    expect(tencentClick({ latLng: new FakeLatLng(30, 104), poi: null })).toEqual({
      latLng: { lat: 30, lng: 104 },
    })
  })

  it("uses 2D, disables SDK controls and applies theme styles without recreating the map", async () => {
    const { adapter, map, line } = await mount()
    expect(map.options).toMatchObject({ viewMode: "2D", showControl: false, mapStyleId: "style1" })
    expect(line.options).toMatchObject({ disableInteractive: true, enableSimplify: false })
    adapter.setTheme("dark")
    expect(map.styleId).toBe("style2")
    expect(FakeMap.instances).toHaveLength(1)
  })

  it("starts with the built-in dark basemap when no styles are configured", async () => {
    const { map } = await mount({ ...config, lightStyle: "", darkStyle: "" }, "dark")
    expect(map.options.mapStyleId).toBe("DARK")
  })

  it("switches built-in themes for blank styles while preserving the view and overlays", async () => {
    const { adapter, map, line } = await mount({ ...config, lightStyle: "  ", darkStyle: "\t" })
    expect(map.styleId).toBe("LIGHT")
    const center = { lat: 30.7, lng: 104.05 }
    adapter.flyTo({ center, zoom: 15 }, { duration: 0 })
    adapter.setPadding({ left: 412, right: 16, top: 80, bottom: 16 })
    adapter.setMarkers([{ id: "stop-1", kind: "stop", position: center, label: "1", tone }])
    adapter.setRoutes([route])
    const overlay = [...map.overlays][0]
    const geometries = line.geometries

    adapter.setTheme("dark")
    expect(map.styleId).toBe("DARK")
    adapter.setTheme("light")
    expect(map.styleId).toBe("LIGHT")
    expect(FakeMap.instances).toHaveLength(1)
    expect(FakePolyline.instances).toHaveLength(1)
    expect(adapter.getCenter()).toEqual(center)
    expect(adapter.getZoom()).toBe(15)
    expect(map.offset).toEqual({ x: 198, y: 32 })
    expect([...map.overlays]).toEqual([overlay])
    expect(overlay?.destroyed).toBe(false)
    expect(line.geometries).toBe(geometries)
  })

  it("keeps a configured custom style when the other theme uses its built-in fallback", async () => {
    const { adapter, map } = await mount({ ...config, lightStyle: " style1 ", darkStyle: "" })
    expect(map.options.mapStyleId).toBe("style1")
    adapter.setTheme("dark")
    expect(map.styleId).toBe("DARK")
    adapter.setTheme("light")
    expect(map.styleId).toBe("style1")
  })

  it("centers selections and fits bounds inside the area unobscured by the panel", async () => {
    const { adapter, map } = await mount()
    adapter.setPadding({ left: 412, right: 16, top: 80, bottom: 16 })
    expect(map.offset).toEqual({ x: 198, y: 32 })
    const center = { lat: 30.7, lng: 104.05 }
    adapter.flyTo({ center, zoom: 15 }, { duration: 0 })
    expect(adapter.getCenter()).toEqual(center)
    expect(adapter.project(center)?.x).toBeCloseTo(918, 6)
    expect(adapter.project(center)?.y).toBeCloseTo(482, 6)
    const points = [center, { lat: 31, lng: 104.4 }]
    adapter.flyTo({ bounds: points }, { duration: 0 })
    for (const point of points) {
      const pixel = adapter.project(point)
      expect(pixel?.x).toBeGreaterThan(412)
      expect(pixel?.x).toBeLessThan(1424)
      expect(pixel?.y).toBeGreaterThan(80)
      expect(pixel?.y).toBeLessThan(884)
    }
  })

  it("stops an ongoing flight on native drag and ignores programmatic movement during it", async () => {
    const { adapter, map } = await mount()
    adapter.flyTo({ center: { lat: 31, lng: 105 }, zoom: 15 })
    frameAt(200)
    map.emit("dragstart")
    const atDrag = adapter.getCenter()
    adapter.flyTo({ center: { lat: 32, lng: 106 } })
    frameAt(800)
    expect(adapter.getCenter()).toEqual(atDrag)
    expect(adapter.isInteracting()).toBe(true)
    map.emit("dragend")
    expect(adapter.isInteracting()).toBe(false)
  })

  it("preserves a preview DOM node when adding the place and updates marker click identity", async () => {
    const { adapter, map } = await mount()
    const preview: MarkerSpec = { id: "preview", kind: "preview", position: init.center }
    adapter.setMarkers([preview])
    const overlay = [...map.overlays][0]
    if (!overlay) throw new Error("Expected overlay")
    const click = vi.fn()
    adapter.on("markerClick", click)
    adapter.setMarkers([{ ...preview, id: "stop-1", kind: "stop", label: "1", tone }])
    expect([...map.overlays][0]).toBe(overlay)
    overlay.dom.dispatchEvent(new Event("click"))
    expect(click).toHaveBeenCalledWith({ id: "stop-1" })
    adapter.setMarkers([])
    expect(overlay.destroyed).toBe(true)
    overlay.dom.dispatchEvent(new Event("click"))
    expect(click).toHaveBeenCalledTimes(1)
  })

  it("keeps route opacity, edge width, and paths when focused styling changes", async () => {
    const { adapter, line } = await mount()
    adapter.setRoutes([{ ...route, dimmed: true }])
    expect(line.styles[route.id]).toMatchObject({
      options: { color: "rgba(29,155,240,0.3)", borderWidth: 1, width: 4, lineCap: "round" },
    })
    expect(line.geometries[0]?.paths[0]?.[2]?.getLat()).toBe(30.67)
    expect(tencentLineColor("rgb(29, 155, 240)", true)).toBe("rgba(29,155,240,0.3)")
  })

  it("renders independently ranked solid, dashed and neutral dotted groups with static native arrows", async () => {
    const { adapter, line } = await mount()
    const road: RouteSpec = { ...route, id: "road", kind: "road", arrows: true }
    const mock: RouteSpec = { ...road, id: "mock", kind: "mock" }
    const connector: RouteSpec = { ...route, id: "link", kind: "connector", arrows: true }
    adapter.setRoutes([road, mock, route, connector, { ...road, id: "dim", dimmed: true }])
    frameAt(200)
    for (const id of ["road", "mock"])
      expect(line.styles[id]).toMatchObject({
        options: {
          width: 5,
          borderWidth: 1,
          dashArray: [0, 0],
          showArrow: true,
          arrowOptions: { width: 4, height: 4, space: 76, animSpeed: 0 },
        },
      })
    expect(line.styles[route.id]).toMatchObject({
      options: { width: 4, dashArray: [8, 8], showArrow: false },
    })
    expect(line.styles.link).toMatchObject({
      options: { width: 2, color: "#666C86", borderWidth: 0, dashArray: [2, 6], showArrow: false },
    })
    expect(line.styles.dim).toMatchObject({
      options: { width: 4, showArrow: false, color: "rgba(29,155,240,0.3)" },
    })
    expect(line.geometries.find((geometry) => geometry.id === "dim")?.rank).toBe(0)
    expect(line.geometries.find((geometry) => geometry.id === "road")?.rank).toBe(1)
    adapter.setTheme("dark")
    adapter.setRoutes([{ ...road, tone: { ...tone, edge: "#4DB8FF" } }])
    expect(line.styles.road).toMatchObject({ options: { showArrow: true, borderColor: "#4DB8FF" } })
  })

  it("reuses immutable SDK geometry across theme and preview updates", async () => {
    const { adapter, line } = await mount()
    const road: RouteSpec = { ...route, id: "road", kind: "road", arrows: true }
    adapter.setRoutes([road])
    const native = line.geometries[0]?.paths[0]
    adapter.setRoutes([{ ...road, tone: { ...tone, edge: "#4DB8FF" } }])
    expect(line.geometries[0]?.paths[0]).toBe(native)
    adapter.setRoutes([
      {
        ...road,
        paths: [road.paths[0]?.map((point) => ({ ...point, lat: point.lat + 0.001 })) ?? []],
      },
    ])
    expect(line.geometries[0]?.paths[0]).not.toBe(native)
    expect(road.paths[0]?.[0]?.lat).toBe(route.paths[0]?.[0]?.lat)
  })

  it("fades returned road paths for 200ms without changing or rebuilding their coordinates", async () => {
    const { adapter, line } = await mount()
    adapter.setRoutes([route])
    const road: RouteSpec = { ...route, id: "road", kind: "road", arrows: true }
    adapter.setRoutes([road])
    const geometry = line.geometries
    expect(line.styles.road).toMatchObject({ options: { color: "rgba(29,155,240,0)" } })
    frameAt(100)
    expect(line.geometries).toBe(geometry)
    expect(
      line.geometries[0]?.paths[0]?.map((p) => ({ lat: p.getLat(), lng: p.getLng() })),
    ).toEqual(road.paths[0])
    frameAt(200)
    expect(line.styles.road).toMatchObject({ options: { color: tone.fill } })
    expect(frames.size).toBe(0)
  })

  it("draws the first appended arc gradually and does not restart it on a theme update", async () => {
    const { adapter, line } = await mount()
    adapter.setRoutes([route], { revealLastSegment: route.dayId })
    expect(line.geometries).toHaveLength(0)
    frameAt(120)
    const partial = line.geometries[0]?.paths[0]?.at(-1)?.getLat()
    expect(partial).toBeLessThan(30.67)
    adapter.setRoutes([{ ...route, tone: { ...tone, edge: "#4DB8FF" } }])
    expect(line.geometries[0]?.paths[0]?.at(-1)?.getLat()).toBe(partial)
    frameAt(320)
    expect(line.geometries[0]?.paths[0]?.at(-1)?.getLat()).toBe(30.67)
  })

  it("interpolates unequal route lengths, resolves cancellation and cleans all resources", async () => {
    const { adapter, map, line } = await mount()
    adapter.setRoutes([route])
    const next = { ...route, paths: [...route.paths, [init.center, { lat: 30.69, lng: 104.07 }]] }
    const animation = adapter.animateRoutesTo([next], { duration: 700 })
    frameAt(300)
    expect(line.geometries[0]?.paths).toHaveLength(2)
    adapter.destroy()
    await animation
    expect(frames.size).toBe(0)
    expect(line.destroyed).toBe(true)
    expect(map.destroyed).toBe(true)
    expect([...map.listeners.values()].every((listeners) => listeners.size === 0)).toBe(true)
    expect(host.children).toHaveLength(0)
  })

  it("skips route and map movement animation for reduced motion", async () => {
    const { adapter, line } = await mount()
    motion.reduced = true
    adapter.setRoutes([route], { revealLastSegment: route.dayId })
    await adapter.animateRoutesTo([route], { duration: 700 })
    adapter.flyTo({ center: { lat: 31, lng: 105 } })
    expect(adapter.getCenter()).toEqual({ lat: 31, lng: 105 })
    expect(line.geometries[0]?.paths[0]?.length).toBe(3)
    expect(frames.size).toBe(0)
  })

  it("does not create a late SDK map after the route has unmounted", async () => {
    let finish: ((value: TencentSdk) => void) | undefined
    const adapter = new TencentMapAdapter(
      config,
      () => new Promise((resolve) => (finish = resolve)),
    )
    adapters.push(adapter)
    const pending = adapter.mount(host as unknown as HTMLElement, init)
    adapter.destroy()
    finish?.(sdk)
    await pending
    expect(FakeMap.instances).toHaveLength(0)
    expect(host.children).toHaveLength(0)
  })

  it("reports a map that never renders instead of waiting forever", async () => {
    const adapter = new TencentMapAdapter(config, async () => sdk)
    adapters.push(adapter)
    const pending = adapter.mount(host as unknown as HTMLElement, init)
    const failure = expect(pending).rejects.toThrow("Map failed to render")
    await vi.advanceTimersByTimeAsync(15_000)
    await failure
  })

  it("becomes usable on idle and keeps loading slow tiles progressively", async () => {
    // Real SDK fires idle ~0.25s after creation; slow networks can take far longer than
    // 15s to finish every visible tile. That must not tear down a working map.
    const adapter = new TencentMapAdapter(config, async () => sdk)
    adapters.push(adapter)
    let mounted = false
    const pending = adapter.mount(host as unknown as HTMLElement, init).then(() => {
      mounted = true
    })
    await Promise.resolve()
    const map = FakeMap.instances.at(-1)
    if (!map) throw new Error("Expected map creation")
    map.emit("idle")
    await pending
    expect(mounted).toBe(true)
    expect(map.listeners.get("idle")?.size).toBe(0)
    expect(map.listeners.get("tilesloaded")?.size).toBe(0)
    map.emit("tilesloaded")
    await vi.advanceTimersByTimeAsync(60_000)
    expect(map.destroyed).toBe(false)
    adapter.setMarkers([
      { id: "a", kind: "stop", position: { lat: 30.66, lng: 104.06 }, label: "1", tone },
    ])
    expect(map.overlays.size).toBe(1)
  })

  it("cleans both readiness listeners when destroyed before the first map event", async () => {
    const adapter = new TencentMapAdapter(config, async () => sdk)
    adapters.push(adapter)
    const pending = adapter.mount(host as unknown as HTMLElement, init)
    await Promise.resolve()
    const map = FakeMap.instances.at(-1)
    if (!map) throw new Error("Expected map creation")
    expect(map.listeners.get("idle")?.size).toBe(1)
    expect(map.listeners.get("tilesloaded")?.size).toBe(1)
    adapter.destroy()
    await pending
    expect(map.destroyed).toBe(true)
    expect(map.listeners.get("idle")?.size).toBe(0)
    expect(map.listeners.get("tilesloaded")?.size).toBe(0)
    map.emit("idle")
    map.emit("tilesloaded")
    await vi.advanceTimersByTimeAsync(30_000)
    expect(host.children).toHaveLength(0)
  })

  it("formats faded route alpha as a plain decimal the SDK accepts", () => {
    // The SDK rejects exponent notation such as rgba(29,155,240,1e-7).
    for (const fade of [1e-7, 1e-9, 0.000001, 0.5]) {
      const color = tencentLineColor("#1D9BF0", false, fade)
      expect(color).not.toMatch(/e/i)
      expect(color).toMatch(/^rgba\(29,155,240,(0|1|0\.\d+)\)$/)
    }
    expect(tencentLineColor("#1D9BF0", true, 0.5)).toBe("rgba(29,155,240,0.15)")
    expect(tencentLineColor("#1D9BF0", false, 0.000001)).toBe("rgba(29,155,240,0.000001)")
    expect(tencentLineColor("#1D9BF0", false, -0.01)).toBe("rgba(29,155,240,0)")
    expect(tencentLineColor("#1D9BF0", false, 1.01)).toBe("#1D9BF0")
  })
})

describe("optional Tencent workbench layers", () => {
  const off: MapOverlays = {
    walkRingCenter: null,
    showTraffic: false,
    crossDayArcs: [],
    arcColor: "#666C86",
  }
  const ring = { position: init.center, color: tone.fill, radiusM: 500 }
  const paths = [
    [init.center, { lat: 30.665, lng: 104.066 }, { lat: 30.67, lng: 104.06 }],
    [
      { lat: 30.7, lng: 104.02 },
      { lat: 30.72, lng: 104.03 },
    ],
  ]
  const on = { ...off, showTraffic: true, walkRingCenter: ring, crossDayArcs: paths }

  function polyline(id: string) {
    const layer = FakePolyline.instances.findLast((l) => l.geometries.some((g) => g.id === id))
    if (!layer) throw new Error(`Missing line: ${id}`)
    return layer
  }

  it("starts with only the vector map and toggles native traffic without changing its features or theme", async () => {
    const { adapter, map } = await mount()
    const vector = { type: "vector", features: ["base", "building2d", "point", "label", "arrow"] }
    expect(map.options.baseMap).toEqual(vector)
    adapter.setOverlays(off)
    expect(map.setBaseMap).not.toHaveBeenCalled()
    expect(FakeCircle.instances).toHaveLength(0)
    expect(FakePolyline.instances).toHaveLength(1) // only itinerary routes
    adapter.setTheme("dark")
    adapter.setOverlays({ ...off, showTraffic: true })
    adapter.setOverlays({ ...on })
    expect(map.setBaseMap.mock.calls).toEqual([[[vector, { type: "traffic", features: ["base"] }]]])
    expect(map.styleId).toBe("style2")
    adapter.setOverlays(off)
    adapter.setOverlays(off)
    expect(map.setBaseMap).toHaveBeenCalledTimes(2)
    expect(map.setBaseMap).toHaveBeenLastCalledWith(vector)
    expect(adapter.getCenter()).toEqual(init.center)
    expect(adapter.getZoom()).toBe(init.zoom)
    expect(FakeMap.instances).toHaveLength(1)
  })

  it("moves and recolors a single metre-based passive walk ring; clears and recreates it on selection changes", async () => {
    const { adapter, line } = await mount()
    adapter.setOverlays({ ...off, walkRingCenter: ring })
    const [circle] = FakeCircle.instances
    if (!circle) throw new Error("Expected a circle")
    expect(circle.options.disableInteractive).toBe(true)
    expect(circle.options.zIndex).toBeLessThan(line.options.zIndex)
    expect(circle.geometries).toEqual([
      { id: "walk-ring", styleId: "ring", center: new FakeLatLng(30.66, 104.06), radius: 500 },
    ])
    expect(circle.styles.ring).toEqual({
      options: { color: "rgba(29,155,240,0.1)", showBorder: false },
    })
    const paint = circle.styles
    const moved = { ...ring, position: { lat: 30.7, lng: 104.09 } }
    adapter.setOverlays({ ...off, walkRingCenter: moved })
    expect(circle.geometries[0]?.center).toEqual(new FakeLatLng(30.7, 104.09))
    expect(circle.styles).toBe(paint)
    const geometry = circle.geometries
    adapter.setOverlays({ ...off, walkRingCenter: { ...moved, color: "#FF6A3D" } })
    expect(circle.geometries).toBe(geometry)
    expect(circle.styles.ring).toMatchObject({
      options: { color: "rgba(255,106,61,0.1)", showBorder: false },
    })
    expect(FakeCircle.instances).toHaveLength(1)
    adapter.setOverlays(off)
    expect(circle.destroyed).toBe(true)
    adapter.setOverlays({ ...off, walkRingCenter: ring })
    expect(FakeCircle.instances).toHaveLength(2)
    expect(FakeCircle.instances[1]?.destroyed).toBe(false)
    adapter.destroy()
    expect(FakeCircle.instances[1]?.destroyed).toBe(true)
    adapter.setOverlays(on)
    expect(FakeCircle.instances).toHaveLength(2)
  })

  it("closes the dashed outline at the requested ground radius without joining or regenerating the cross-day arcs", async () => {
    const { adapter, map, line } = await mount()
    adapter.setOverlays(on)
    const outline = polyline("walk-ring-outline")
    const arcs = polyline("cross-day-arcs")
    const [circle] = FakeCircle.instances
    if (!circle) throw new Error("Missing circle")
    expect(outline).not.toBe(arcs)
    expect(outline.options).toMatchObject({ disableInteractive: true, enableSimplify: false })
    expect(outline.options.zIndex).toBeGreaterThan(circle.options.zIndex)
    expect(arcs.options.zIndex).toBeGreaterThan(outline.options.zIndex)
    expect(line.options.zIndex).toBeGreaterThan(arcs.options.zIndex)
    expect(outline.styles.outline).toMatchObject({
      options: {
        color: "rgba(29,155,240,0.45)",
        width: 2,
        dashArray: [4, 4],
        borderWidth: 0,
        showArrow: false,
      },
    })
    const perimeter = (centre: typeof init.center, radiusM: number) => {
      expect(outline.geometries).toHaveLength(1)
      expect(outline.geometries[0]?.paths).toHaveLength(1)
      const path = outline.geometries[0]?.paths[0] ?? []
      expect(path.length).toBeGreaterThan(4)
      expect(path[0]).toEqual(path.at(-1))
      const points = path.map((p) => ({ lat: p.getLat(), lng: p.getLng() }))
      expect(Math.max(...points.map((p) => Math.abs(haversine(centre, p) - radiusM)))).toBeLessThan(
        0.1,
      )
      // All four quadrants must actually be outlined, not one repeated point on the rim.
      for (const north of [-1, 1])
        for (const east of [-1, 1])
          expect(
            points.some((p) => north * (p.lat - centre.lat) > 0 && east * (p.lng - centre.lng) > 0),
          ).toBe(true)
      return outline.geometries
    }
    const original = perimeter(ring.position, 500)
    const originalArcs = arcs.geometries
    const setGeometry = vi.spyOn(outline, "setGeometries")
    map.emit("bounds_changed")
    map.emit("zoom")
    adapter.setTheme("dark")
    adapter.setOverlays({
      ...on,
      showTraffic: false,
      walkRingCenter: { ...ring, color: "#FF6A3D" },
    })
    expect(outline.styles.outline).toMatchObject({ options: { color: "rgba(255,106,61,0.45)" } })
    expect(outline.geometries).toBe(original)
    expect(setGeometry).not.toHaveBeenCalled()
    const moved = { ...ring, position: { lat: 46, lng: 126 }, radiusM: 500 }
    adapter.setOverlays({ ...on, walkRingCenter: moved })
    expect(perimeter(moved.position, 500)).not.toBe(original)
    adapter.setOverlays({ ...on, walkRingCenter: { ...moved, radiusM: 450 } })
    perimeter(moved.position, 450)
    expect(setGeometry).toHaveBeenCalledTimes(2)
    expect(arcs.geometries).toBe(originalArcs)
    expect(arcs.geometries[0]?.paths).toHaveLength(paths.length)
    adapter.setOverlays({ ...on, walkRingCenter: null })
    expect(circle.destroyed).toBe(true)
    expect(outline.destroyed).toBe(true)
    expect(arcs.destroyed).toBe(false)
    adapter.setOverlays(on)
    const restored = polyline("walk-ring-outline")
    expect(restored).not.toBe(outline)
    adapter.destroy()
    expect(restored.destroyed).toBe(true)
    expect(arcs.destroyed).toBe(true)
  })

  it("draws disjoint neutral 6/6 dashes between the ring and routes, independently updating paint and geometry", async () => {
    const { adapter, line } = await mount()
    adapter.setOverlays({ ...on, crossDayArcs: [[], ...paths, [init.center]] })
    const arcs = polyline("cross-day-arcs")
    const circle = FakeCircle.instances[0]
    if (!arcs || !circle) throw new Error("Expected both passive layers")
    expect(arcs.options).toMatchObject({ disableInteractive: true, enableSimplify: false })
    expect(arcs.options.zIndex).toBeGreaterThan(circle.options.zIndex)
    expect(arcs.options.zIndex).toBeLessThan(line.options.zIndex)
    expect(arcs.styles.arc).toMatchObject({
      options: {
        color: "rgba(102,108,134,0.35)",
        width: 2,
        borderWidth: 0,
        lineCap: "butt",
        dashArray: [6, 6],
        showArrow: false,
      },
    })
    expect(arcs.geometries[0]?.paths).toEqual(
      paths.map((path) => path.map((p) => new FakeLatLng(p.lat, p.lng))),
    )
    const geometry = arcs.geometries
    adapter.setTheme("dark")
    const dark = {
      ...on,
      arcColor: "#8A91AB",
      crossDayArcs: [[], ...structuredClone(paths), [init.center]],
    }
    adapter.setOverlays(dark)
    expect(arcs.styles.arc).toMatchObject({ options: { color: "rgba(138,145,171,0.35)" } })
    expect(arcs.geometries).toBe(geometry)
    const paint = arcs.styles
    adapter.setOverlays({ ...dark, crossDayArcs: paths.slice(1) })
    expect(arcs.styles).toBe(paint)
    expect(arcs.geometries[0]?.paths).toEqual(geometry[0]?.paths.slice(1))
    adapter.setOverlays({ ...dark, crossDayArcs: [[]] })
    expect(arcs.destroyed).toBe(true)
    expect(line.destroyed).toBe(false)
    expect(circle.destroyed).toBe(false)
    expect(FakePolyline.instances).toHaveLength(3)
  })

  it("keeps editing and sorting animation independent in both directions, and releases layers on unmount", async () => {
    const { adapter, line, map } = await mount()
    adapter.setMarkers([{ id: "a", kind: "stop", position: init.center, label: "1", tone }])
    adapter.setRoutes([route])
    const next = { ...route, paths: [[init.center, { lat: 31, lng: 105 }]] }
    const animation = adapter.animateRoutesTo([next], { duration: 700 })
    frameAt(150)
    const mid = line.geometries
    adapter.setOverlays(on)
    expect(line.geometries).toBe(mid)
    const [marker] = map.overlays
    const click = vi.fn()
    adapter.on("markerClick", click)
    marker?.dom.dispatchEvent(new Event("click"))
    expect(click).toHaveBeenCalledWith({ id: "a" })
    const arcs = polyline("cross-day-arcs")
    const geometry = arcs?.geometries
    frameAt(350)
    expect(line.geometries).not.toBe(mid)
    frameAt(700)
    await animation
    expect(line.geometries[0]?.paths[0]?.at(-1)).toEqual(new FakeLatLng(31, 105))
    expect(arcs?.geometries).toBe(geometry)
    expect(frames.size).toBe(0)
    adapter.destroy()
    expect(arcs?.destroyed).toBe(true)
    expect(FakeCircle.instances[0]?.destroyed).toBe(true)
    expect(line.destroyed).toBe(true)
    expect(map.destroyed).toBe(true)
    expect(map.setBaseMap).toHaveBeenCalledTimes(1) // no teardown tile request
  })

  it("isolates optional SDK failures without dropping routes or exposing SDK error details", async () => {
    const { adapter, map, line } = await mount()
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
    try {
      map.setBaseMap.mockImplementationOnce(() => {
        throw new Error("SDK error details")
      })
      adapter.setOverlays(on)
      expect(FakeCircle.instances).toHaveLength(1)
      expect(FakePolyline.instances).toHaveLength(3)
      const circle = FakeCircle.instances[0]
      if (!circle) throw new Error("Expected a circle")
      vi.spyOn(circle, "setGeometries").mockImplementationOnce(() => {
        throw new Error("SDK error details")
      })
      const updated = { ...on, walkRingCenter: { ...ring, position: { lat: 31, lng: 105 } } }
      adapter.setOverlays(updated)
      expect(circle.destroyed).toBe(true) // do not leave a ring at the previous selection
      expect(polyline("walk-ring-outline").destroyed).toBe(true)
      expect(polyline("cross-day-arcs").destroyed).toBe(false)
      adapter.setOverlays(updated)
      expect(map.setBaseMap).toHaveBeenCalledTimes(1)
      expect(warn).toHaveBeenCalledTimes(2)
      expect(warn.mock.calls.flat().join(" ")).not.toContain("SDK error details")
      adapter.setRoutes([route])
      expect(line.geometries[0]?.id).toBe(route.id)
      expect(map.destroyed).toBe(false)
    } finally {
      warn.mockRestore()
    }
  })
})

describe("transit in Tencent GL and mock SVG", () => {
  async function both() {
    const gl = await mount()
    const mock = new MockMapAdapter()
    adapters.push(mock)
    const mockHost = new FakeElement()
    await mock.mount(mockHost as unknown as HTMLElement, init)
    const layers = mockHost.children[0]?.children ?? []
    const svg = layers.find((layer) => layer.className === "ra-map-routes")
    const markers = layers.find((layer) => layer.className === "ra-map-markers")
    if (!svg || !markers) throw new Error("Missing mock layers")
    return { ...gl, mock, svg, markers }
  }

  it("passes independent paths and exact paint to both renderers; only the active ride has arrows", async () => {
    const { adapter, line, mock, svg } = await both()
    const walk: RouteSpec = {
      ...route,
      id: "walk",
      kind: "mock",
      transitKind: "walk",
      tone: { ...tone, fill: "#474d66" },
      arrows: true,
    }
    const ride: RouteSpec = {
      ...route,
      id: "ride",
      kind: "mock",
      transitKind: "ride",
      tone: { ...tone, fill: "#004488" },
      arrows: true,
      paths: [
        [
          { lat: 30.66, lng: 104.01 },
          { lat: 30.66, lng: 104.1 },
        ],
      ],
    }
    for (const map of [adapter, mock]) map.setRoutes([walk, ride])
    frameAt(200)
    expect(
      line.geometries.map((g) =>
        g.paths.map((path) => path.map((p) => ({ lat: p.getLat(), lng: p.getLng() }))),
      ),
    ).toEqual([walk.paths, ride.paths])
    expect(line.styles.walk).toMatchObject({
      options: {
        width: 3,
        color: "#474d66",
        dashArray: [4, 4],
        borderWidth: 0,
        lineCap: "butt",
        showArrow: false,
      },
    })
    expect(line.styles.ride).toMatchObject({
      options: {
        width: 5,
        color: "#004488",
        borderColor: tone.edge,
        borderWidth: 1,
        dashArray: [0, 0],
        showArrow: true,
        arrowOptions: { width: 4, height: 4, space: 76, animSpeed: 0 },
      },
    })

    const [foot, train] = svg.children
    expect(svg.children).toHaveLength(2)
    expect(foot?.dataset).toMatchObject({ kind: "mock", transitKind: "walk" })
    expect(foot?.children[0]?.attributes.d).toBe("")
    expect(foot?.children[1]?.attributes).toMatchObject({
      stroke: "#474d66",
      "stroke-width": "3",
      "stroke-dasharray": "4 4",
    })
    expect(foot?.children[2]?.attributes.d).toBe("")
    expect(train?.dataset).toMatchObject({ kind: "mock", transitKind: "ride" })
    expect(train?.children[0]?.attributes).toMatchObject({ stroke: tone.edge, "stroke-width": "7" })
    expect(train?.children[1]?.attributes).toMatchObject({
      stroke: "#004488",
      "stroke-width": "5",
      "stroke-dasharray": "none",
    })
    expect(train?.children[2]?.attributes.d).toMatch(/^M/)
    expect(window.__raMap?.routes.map((r) => r.paths)).toEqual([walk.paths, ride.paths])
    for (const map of [adapter, mock])
      map.setRoutes([walk, ride].map((r) => ({ ...r, dimmed: true })))
    expect(line.styles.ride).toMatchObject({
      options: { width: 4, color: "rgba(0,68,136,0.3)", showArrow: false },
    })
    expect(foot?.attributes.opacity).toBe("0.3")
    expect(train?.children[2]?.attributes.d).toBe("")
    for (const map of [adapter, mock]) map.setRoutes([])
    expect(line.geometries).toEqual([])
    expect(svg.children).toHaveLength(0)
  })

  it("projects passive rings with the viewport; clears them on replacement and destruction", async () => {
    const { adapter, map, mock, markers } = await both()
    const node: MarkerSpec = {
      id: "platform",
      dayId: "day",
      kind: "transit-node",
      position: init.center,
      tone,
    }
    for (const view of [adapter, mock]) view.setMarkers([node])
    const overlay = [...map.overlays][0]
    const glNode = overlay?.dom as unknown as FakeElement
    const svgMapNode = markers.firstElementChild
    const click = vi.fn()
    adapter.on("markerClick", click)
    glNode.dispatchEvent(new Event("click"))
    expect(click).not.toHaveBeenCalled()
    for (const element of [glNode, svgMapNode]) {
      expect(element?.dataset).toMatchObject({
        testid: "transit-node",
        kind: "transit-node",
        dimmed: "false",
      })
      expect(element?.attributes["aria-hidden"]).toBe("true")
      expect(element?.children).toHaveLength(0)
      expect(element?.style.borderColor).toBe(tone.edge)
      expect(Number.parseFloat(element?.style.left ?? "")).toBeCloseTo(720)
    }
    for (const view of [adapter, mock]) {
      expect(view.getZoom()).toBe(12)
      expect(view.getCenter().lat).toBeCloseTo(init.center.lat)
      view.flyTo({ center: { ...init.center, lng: 104.07 }, zoom: 13 }, { duration: 0 })
    }
    for (const [view, element] of [
      [adapter, glNode],
      [mock, svgMapNode],
    ] as const) {
      expect(Number.parseFloat(element?.style.left ?? "")).toBeCloseTo(
        view.project(node.position)?.x ?? 0,
      )
      expect(Number.parseFloat(element?.style.left ?? "")).toBeLessThan(720)
      view.setMarkers([{ ...node, dimmed: true }])
      expect(element?.dataset.dimmed).toBe("true")
      view.setMarkers([])
      expect(element?.parent).toBeNull()
      view.setMarkers([node])
      view.destroy()
    }
    expect(overlay?.destroyed).toBe(true)
    expect(map.overlays.size).toBe(0)
    expect(window.__raMap).toBeUndefined()
  })
})

describe("SDK loading", () => {
  it("shares concurrent loads and retries after failure without leaking a key in errors", async () => {
    vi.resetModules()
    const { loadTencentSdk } = await import("./tencentSdk")
    const first = loadTencentSdk("private-test-browser-key")
    const failure = expect(first).rejects.toThrow("Map SDK failed to load")
    expect(loadTencentSdk("private-test-browser-key")).toBe(first)
    const head = document.head as unknown as FakeElement
    expect(head.children).toHaveLength(1)
    head.children[0]?.onerror?.()
    await failure
    expect(head.children).toHaveLength(0)
    const retry = loadTencentSdk("private-test-browser-key")
    expect(head.children).toHaveLength(1)
    window.TMap = sdk
    window.__raTencentLoaded?.()
    expect(await retry).toBe(sdk)
    expect(window.__raTencentLoaded).toBeUndefined()
  })

  it("allows a large SDK bundle past 15s while still timing out a stalled download", async () => {
    vi.resetModules()
    const { loadTencentSdk } = await import("./tencentSdk")
    const slow = loadTencentSdk("private-test-browser-key")
    await vi.advanceTimersByTimeAsync(20_000)
    window.TMap = sdk
    window.__raTencentLoaded?.()
    expect(await slow).toBe(sdk)

    delete window.TMap
    vi.resetModules()
    const { loadTencentSdk: loadStalled } = await import("./tencentSdk")
    const stalled = loadStalled("private-test-browser-key")
    let rejectedError: unknown
    stalled.catch((err) => {
      rejectedError = err
    })
    await vi.advanceTimersByTimeAsync(30_000)
    expect(rejectedError).toBeInstanceOf(Error)
    expect((rejectedError as Error).message).toBe("Map SDK failed to load")
  })
})
