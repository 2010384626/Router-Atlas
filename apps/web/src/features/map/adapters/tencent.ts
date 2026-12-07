import type { LatLng } from "@route-atlas/core"
import { cubicBezier } from "motion"
import { dur, ease } from "@/lib/motion"
import { createMarkerEl, prefersReducedMotion, updateMarkerEl } from "../markerDom"
import { samePaths } from "../routeEquality"
import {
  loadTencentSdk,
  type TencentLatLng,
  type TencentLineGeometry,
  type TencentListener,
  type TencentMap,
  type TencentOverlay,
  type TencentOverlayOptions,
  type TencentPolyline,
  type TencentSdk,
} from "./tencentSdk"
import type {
  MapAdapter,
  MapEvents,
  MapPadding,
  MapTarget,
  MarkerSpec,
  RouteSpec,
  RouteUpdateOptions,
} from "./types"
import {
  clampZoom,
  EMPTY_PADDING,
  fitPoints,
  interpolatePosition,
  interpolateRoutes,
  tracePath,
  type Viewport,
  visibleArea,
} from "./view"

const easing = cubicBezier(...ease)

export interface TencentMapConfig {
  key: string
  lightStyle: string
  darkStyle: string
}

interface MarkerOverlay extends TencentOverlay {
  element: HTMLElement
  setSpec(spec: MarkerSpec, zIndex: number): void
}

function fromTencent(value: unknown): LatLng | null {
  if (!value || typeof value !== "object") return null
  const point = value as Partial<TencentLatLng>
  if (typeof point.getLat !== "function" || typeof point.getLng !== "function") return null
  const lat = point.getLat()
  const lng = point.getLng()
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180)
    return null
  return { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) }
}

/** POI location is separate from the pixel clicked; preserve it to bypass reverse geocoding. */
export function tencentClick(event: unknown): MapEvents["click"] | null {
  if (!event || typeof event !== "object") return null
  const value = event as { latLng?: unknown; poi?: { name?: unknown; latLng?: unknown } }
  const latLng = fromTencent(value.latLng)
  if (!latLng) return null
  const point = fromTencent(value.poi?.latLng)
  return point && typeof value.poi?.name === "string" && value.poi.name.trim()
    ? { latLng, poi: { name: value.poi.name, latLng: point } }
    : { latLng }
}

/** Day tones resolve to hex CSS tokens; GL accepts rgba but rejects exponent notation (e.g. 1e-7). */
export function tencentLineColor(color: string, dimmed?: boolean, fade = 1): string {
  const alpha = Math.max(0, Math.min(1, (dimmed ? 0.3 : 1) * fade))
  if (alpha >= 1) return color
  const alphaText = alpha.toFixed(6).replace(/\.?0+$/, "")
  const hex = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(color)
  if (hex)
    return `rgba(${Number.parseInt(hex[1] ?? "0", 16)},${Number.parseInt(hex[2] ?? "0", 16)},${Number.parseInt(hex[3] ?? "0", 16)},${alphaText})`
  const rgb = /^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/.exec(color)
  return rgb ? `rgba(${rgb[1]},${rgb[2]},${rgb[3]},${alphaText})` : color
}

/** Tencent GL reference: docIndexMap, glDocDomOverlay, glDocVector and glMapEvent. */
export class TencentMapAdapter implements MapAdapter {
  private sdk: TencentSdk | null = null
  private map: TencentMap | null = null
  private root: HTMLElement | null = null
  private polyline: TencentPolyline | null = null
  private overlays = new Map<string, MarkerOverlay>()
  private markers: MarkerSpec[] = []
  private routes: RouteSpec[] = []
  private nativePaths = new WeakMap<LatLng[], TencentLatLng[]>()
  private theme: "light" | "dark" = "light"
  private viewport: Viewport = { width: 1, height: 1, padding: { ...EMPTY_PADDING } }
  private events = new Map<keyof MapEvents, Set<(event: never) => void>>()
  private sdkEvents: Array<[string, TencentListener]> = []
  private abort: AbortController | null = null
  private resize: ResizeObserver | null = null
  private generation = 0
  private cancelReady: (() => void) | null = null
  private viewFrame = 0
  private routeFrame = 0
  private revealFrame = 0
  private fadeFrame = 0
  private fades = new Map<string, { startedAt: number; progress: number }>()
  private finishRoutes: (() => void) | null = null
  private reveal: { id: string; paths: LatLng[][]; progress: number } | null = null
  private pointers = new Set<number>()
  private dragging = false
  private wheelUntil = 0

  constructor(
    private config: TencentMapConfig,
    private load: (key: string) => Promise<TencentSdk> = loadTencentSdk,
  ) {}

  async mount(el: HTMLElement, init: { center: LatLng; zoom: number; theme: "light" | "dark" }) {
    const generation = ++this.generation
    const sdk = await this.load(this.config.key)
    if (generation !== this.generation) return
    this.sdk = sdk
    this.theme = init.theme
    const root = document.createElement("div")
    root.className = "ra-tencent-map"
    root.dataset.testid = "tencent-map"
    el.append(root)
    this.root = root
    const map = new sdk.Map(root, {
      center: this.latLng(init.center),
      zoom: Math.max(3, clampZoom(init.zoom)),
      minZoom: 3,
      maxZoom: 20,
      viewMode: "2D",
      showControl: false,
      mapStyleId: this.styleId(init.theme),
      baseMap: { type: "vector", features: ["base", "building2d", "point", "label", "arrow"] },
    })
    this.map = map
    this.polyline = new sdk.MultiPolyline({
      map,
      styles: {},
      geometries: [],
      disableInteractive: true,
      enableSimplify: false,
    })
    // MultiPolyline's default OVERLAY_AA layer is below the basemap TEXT layer.
    this.listen("click", (event) => {
      const click = tencentClick(event)
      if (click) this.emit("click", click)
    })
    for (const event of ["center_changed", "zoom", "bounds_changed"])
      this.listen(event, () => this.emit("viewChange", undefined))
    this.listen("dragstart", () => {
      this.dragging = true
      this.cancelFlight()
    })
    this.listen("dragend", () => {
      this.dragging = false
    })
    this.abort = new AbortController()
    const options = { signal: this.abort.signal }
    root.addEventListener("pointerdown", this.pointerDown, { ...options, capture: true })
    window.addEventListener("pointerup", this.pointerUp, options)
    window.addEventListener("pointercancel", this.pointerUp, options)
    window.addEventListener("blur", this.clearInteraction, options)
    root.addEventListener("wheel", this.wheel, { ...options, capture: true, passive: true })
    this.resize = new ResizeObserver(() => this.measure())
    this.resize.observe(root)
    this.measure()
    // `idle` means the map can be operated, not that all remote tiles have arrived.
    // Waiting exclusively for `tilesloaded` used to destroy usable maps on slow networks.
    // Keep a bounded initialization wait; tile loading remains the SDK's progressive job.
    await new Promise<void>((resolve, reject) => {
      let settled = false
      const finish = (failed: boolean) => {
        if (settled) return
        settled = true
        clearTimeout(timer)
        map.off("idle", ready)
        map.off("tilesloaded", ready)
        this.cancelReady = null
        if (failed) reject(new Error("Map failed to render"))
        else resolve()
      }
      const ready = () => finish(false)
      const timer = window.setTimeout(() => finish(true), 15_000)
      this.cancelReady = () => finish(false)
      map.on("idle", ready)
      map.on("tilesloaded", ready)
    })
  }

  destroy() {
    ++this.generation
    this.cancelReady?.()
    this.abort?.abort()
    this.resize?.disconnect()
    this.cancelFlight()
    this.cancelRouteAnimation()
    this.cancelReveal()
    cancelAnimationFrame(this.fadeFrame)
    this.fadeFrame = 0
    this.fades.clear()
    for (const [event, listener] of this.sdkEvents) this.map?.off(event, listener)
    this.sdkEvents = []
    for (const overlay of this.overlays.values()) overlay.destroy()
    this.overlays.clear()
    this.polyline?.destroy()
    this.polyline = null
    this.map?.destroy()
    this.map = null
    this.root?.remove()
    this.root = null
    this.events.clear()
    this.nativePaths = new WeakMap()
    this.routes = []
    this.markers = []
    this.clearInteraction()
  }

  setTheme(theme: "light" | "dark") {
    if (theme === this.theme) return
    this.theme = theme
    this.map?.setMapStyleId(this.styleId(theme))
  }

  setPadding(padding: MapPadding) {
    this.viewport.padding = { ...padding }
    this.updateOffset()
  }

  getCenter(): LatLng {
    return fromTencent(this.map?.getCenter()) ?? { lat: 0, lng: 0 }
  }

  getZoom() {
    return this.map?.getZoom() ?? 12
  }

  isInteracting() {
    return this.dragging || this.pointers.size > 0 || performance.now() < this.wheelUntil
  }

  flyTo(target: MapTarget, options: { duration?: number } = {}) {
    if (!this.map || this.isInteracting()) return
    this.cancelFlight()
    const fit = target.bounds?.length ? fitPoints(target.bounds, this.viewport) : null
    const center = fit?.center ?? target.center ?? this.getCenter()
    const zoom = Math.max(3, clampZoom(target.zoom ?? fit?.zoom ?? this.getZoom()))
    const from = this.getCenter()
    const fromZoom = this.getZoom()
    const duration = prefersReducedMotion() ? 0 : (options.duration ?? 600)
    const start = performance.now()
    const frame = (now: number) => {
      if (!this.map) return
      const t = duration <= 0 ? 1 : Math.min(1, (now - start) / duration)
      const progress = easing(t)
      this.map.setCenter(this.latLng(interpolatePosition(from, center, progress)))
      this.map.setZoom(fromZoom + (zoom - fromZoom) * progress)
      this.emit("viewChange", undefined)
      this.viewFrame = t < 1 ? requestAnimationFrame(frame) : 0
    }
    frame(start)
  }

  setMarkers(markers: MarkerSpec[]) {
    if (!this.sdk || !this.map) return
    const preview = this.markers.find((marker) => marker.kind === "preview")
    if (preview && !markers.some((marker) => marker.id === preview.id)) {
      const added = markers.find(
        (marker) =>
          marker.kind !== "preview" &&
          !this.overlays.has(marker.id) &&
          marker.position.lat === preview.position.lat &&
          marker.position.lng === preview.position.lng,
      )
      const overlay = this.overlays.get(preview.id)
      if (added && overlay) {
        this.overlays.delete(preview.id)
        this.overlays.set(added.id, overlay)
      }
    }
    const ids = new Set(markers.map((marker) => marker.id))
    for (const [id, overlay] of this.overlays) {
      if (!ids.has(id)) {
        overlay.destroy()
        this.overlays.delete(id)
      }
    }
    for (const [index, spec] of markers.entries()) {
      const zIndex =
        spec.selected || spec.kind === "preview"
          ? markers.length + 2
          : spec.hovered
            ? markers.length + 1
            : index
      let overlay = this.overlays.get(spec.id)
      if (!overlay) {
        overlay = this.createOverlay(spec)
        this.overlays.set(spec.id, overlay)
      }
      overlay.setSpec(spec, zIndex)
    }
    this.markers = structuredClone(markers)
  }

  setRoutes(routes: RouteSpec[], options: RouteUpdateOptions = {}) {
    this.cancelRouteAnimation()
    if (
      this.reveal &&
      !routes.some(
        (route) => route.id === this.reveal?.id && samePaths(route.paths, this.reveal.paths),
      )
    )
      this.cancelReveal()
    const changed = routes.filter(
      (route) =>
        (route.kind === "road" || route.kind === "mock") &&
        !this.routes.some((old) => old.id === route.id && samePaths(old.paths, route.paths)),
    )
    this.routes = routes
    for (const id of this.fades.keys())
      if (!routes.some((route) => route.id === id)) this.fades.delete(id)
    const route = routes.findLast(
      (item) => item.dayId === options.revealLastSegment && item.kind !== "connector",
    )
    for (const item of changed)
      if (item.id !== route?.id)
        this.fades.set(item.id, { startedAt: performance.now(), progress: 0 })
    if (this.fades.size && !this.fadeFrame) this.startFade()
    if (route?.paths.length && !prefersReducedMotion()) {
      this.cancelReveal()
      const reveal = { id: route.id, paths: route.paths, progress: 0 }
      this.reveal = reveal
      const start = performance.now()
      const frame = (now: number) => {
        const progress = Math.min(1, (now - start) / (dur.slow * 1000))
        reveal.progress = easing(progress)
        this.renderRoutes()
        if (progress < 1) this.revealFrame = requestAnimationFrame(frame)
        else {
          this.revealFrame = 0
          this.reveal = null
          this.renderRoutes()
        }
      }
      this.revealFrame = requestAnimationFrame(frame)
    } else if (route) this.cancelReveal()
    this.renderRoutes()
  }

  animateRoutesTo(routes: RouteSpec[], { duration }: { duration: number }): Promise<void> {
    this.cancelRouteAnimation()
    this.cancelReveal()
    const to = routes
    if (!this.map || duration <= 0 || prefersReducedMotion()) {
      this.routes = to
      this.renderRoutes()
      return Promise.resolve()
    }
    const from = this.routes
    const start = performance.now()
    return new Promise((resolve) => {
      this.finishRoutes = resolve
      const frame = (now: number) => {
        const progress = Math.min(1, (now - start) / duration)
        this.routes = interpolateRoutes(from, to, easing(progress))
        this.renderRoutes()
        if (progress < 1) this.routeFrame = requestAnimationFrame(frame)
        else {
          this.routeFrame = 0
          this.finishRoutes = null
          resolve()
        }
      }
      this.routeFrame = requestAnimationFrame(frame)
    })
  }

  on<E extends keyof MapEvents>(event: E, handler: (ev: MapEvents[E]) => void): () => void {
    let handlers = this.events.get(event)
    if (!handlers) {
      handlers = new Set()
      this.events.set(event, handlers)
    }
    const stored = handler as (event: never) => void
    handlers.add(stored)
    return () => handlers.delete(stored)
  }

  project(point: LatLng) {
    return this.map?.projectToContainer(this.latLng(point)) ?? null
  }

  private styleId(theme: "light" | "dark") {
    const configured = (theme === "light" ? this.config.lightStyle : this.config.darkStyle).trim()
    return configured || (theme === "light" ? "LIGHT" : "DARK")
  }

  private latLng(point: LatLng): TencentLatLng {
    if (!this.sdk) throw new Error("Map SDK is not ready")
    return new this.sdk.LatLng(point.lat, point.lng)
  }

  private listen(event: string, listener: TencentListener) {
    this.map?.on(event, listener)
    this.sdkEvents.push([event, listener])
  }

  private emit<E extends keyof MapEvents>(event: E, value: MapEvents[E]) {
    for (const handler of this.events.get(event) ?? []) handler(value as never)
  }

  private measure() {
    if (!this.root) return
    this.viewport.width = Math.max(1, this.root.clientWidth)
    this.viewport.height = Math.max(1, this.root.clientHeight)
    this.updateOffset()
  }

  private updateOffset() {
    const area = visibleArea(this.viewport)
    this.map?.setOffset({
      x: area.x - this.viewport.width / 2,
      y: area.y - this.viewport.height / 2,
    })
    this.emit("viewChange", undefined)
  }

  private createOverlay(spec: MarkerSpec): MarkerOverlay {
    const sdk = this.sdk
    const map = this.map
    if (!sdk || !map) throw new Error("Map SDK is not ready")
    const adapter = this
    interface Options extends TencentOverlayOptions {
      spec: MarkerSpec
    }
    class Overlay extends sdk.DOMOverlay implements MarkerOverlay {
      // DOMOverlay invokes onInit/createDOM from its constructor. Field initializers would erase them.
      declare element: HTMLElement
      declare spec: MarkerSpec
      declare listeners: AbortController

      override onInit(options: Options) {
        this.spec = options.spec
      }

      override createDOM() {
        this.element = createMarkerEl(this.spec)
        this.listeners = new AbortController()
        const options = { signal: this.listeners.signal }
        this.element.addEventListener(
          "click",
          (event) => {
            event.stopPropagation()
            const target = event.target instanceof Element ? event.target : null
            if (target?.closest(".ra-marker-day-tag") && this.spec.dayId)
              adapter.emit("dayTagClick", { dayId: this.spec.dayId })
            else if (this.spec.kind !== "preview") adapter.emit("markerClick", { id: this.spec.id })
          },
          options,
        )
        this.element.addEventListener(
          "pointerenter",
          (event) => {
            if (event.pointerType !== "touch" && this.spec.kind !== "preview")
              adapter.emit("markerHover", { id: this.spec.id })
          },
          options,
        )
        this.element.addEventListener(
          "pointerleave",
          (event) => {
            if (event.pointerType !== "touch") adapter.emit("markerHover", { id: null })
          },
          options,
        )
        return this.element
      }

      override updateDOM() {
        const point = this.getMap()?.projectToContainer(adapter.latLng(this.spec.position))
        if (!point || !this.element) return
        this.element.style.left = `${point.x}px`
        this.element.style.top = `${point.y}px`
      }

      setSpec(next: MarkerSpec, zIndex: number) {
        this.spec = next
        updateMarkerEl(this.element, next)
        this.element.style.zIndex = String(zIndex)
        this.updateDOM()
      }

      override onDestroy() {
        this.listeners?.abort()
        for (const animation of this.element?.getAnimations({ subtree: true }) ?? [])
          animation.cancel()
        this.element?.remove()
      }
    }
    return new Overlay({ map, spec, isStopPropagation: true } as Options)
  }

  private renderRoutes(updateGeometry = true) {
    if (!this.sdk || !this.polyline) return
    const styles: Record<string, object> = {}
    const geometries: TencentLineGeometry[] = []
    const neutral = this.routes.some((route) => route.kind === "connector")
      ? getComputedStyle(document.documentElement).getPropertyValue("--ink-3").trim()
      : ""
    for (const route of this.routes) {
      const connector = route.kind === "connector"
      const schematic = route.kind === "schematic"
      const fade = this.fades.get(route.id)?.progress ?? 1
      styles[route.id] = new this.sdk.PolylineStyle({
        color: tencentLineColor(connector ? neutral : route.tone.fill, route.dimmed, fade),
        width: connector ? 2 : schematic || route.dimmed ? 4 : 5,
        borderColor: tencentLineColor(route.tone.edge, route.dimmed, fade),
        borderWidth: connector ? 0 : 1,
        lineCap: "round",
        dashArray: connector ? [2, 6] : schematic ? [8, 8] : [0, 0],
        showArrow: !connector && !schematic && !route.dimmed && Boolean(route.arrows),
        // Native static colour is intentionally retained; the documented options contain no colour field.
        arrowOptions: { width: 4, height: 4, space: 76, animSpeed: 0 },
      })
      if (!updateGeometry) continue
      const reveal = this.reveal?.id === route.id ? this.reveal : null
      const paths = route.paths
        .map((path, index) =>
          reveal && index === route.paths.length - 1 ? tracePath(path, reveal.progress) : path,
        )
        .filter((path) => path.length > 1)
        .map((path) => {
          let native = this.nativePaths.get(path)
          if (!native) {
            native = path.map((point) => this.latLng(point))
            this.nativePaths.set(path, native)
          }
          return native
        })
      if (paths.length)
        geometries.push({ id: route.id, styleId: route.id, paths, rank: route.dimmed ? 0 : 1 })
    }
    this.polyline.setStyles(styles)
    if (updateGeometry) this.polyline.setGeometries(geometries)
  }

  private startFade() {
    const frame = (now: number) => {
      for (const [id, fade] of this.fades) {
        const progress = Math.min(1, (now - fade.startedAt) / (dur.base * 1000))
        if (progress >= 1) this.fades.delete(id)
        else fade.progress = easing(progress)
      }
      // Fade alpha only. Large road coordinates are neither interpolated nor rebuilt per frame.
      this.renderRoutes(false)
      this.fadeFrame = this.fades.size ? requestAnimationFrame(frame) : 0
    }
    this.fadeFrame = requestAnimationFrame(frame)
  }

  private cancelFlight() {
    cancelAnimationFrame(this.viewFrame)
    this.viewFrame = 0
  }

  private cancelRouteAnimation() {
    cancelAnimationFrame(this.routeFrame)
    this.routeFrame = 0
    this.finishRoutes?.()
    this.finishRoutes = null
  }

  private cancelReveal() {
    cancelAnimationFrame(this.revealFrame)
    this.revealFrame = 0
    this.reveal = null
  }

  private pointerDown = (event: PointerEvent) => {
    if (event.target instanceof Element && event.target.closest(".ra-marker")) return
    this.pointers.add(event.pointerId)
    this.cancelFlight()
  }

  private pointerUp = (event: PointerEvent) => {
    this.pointers.delete(event.pointerId)
  }

  private clearInteraction = () => {
    this.pointers.clear()
    this.dragging = false
    this.wheelUntil = 0
  }

  private wheel = () => {
    this.wheelUntil = performance.now() + 180
    this.cancelFlight()
  }
}
