import type { LatLng } from "@route-atlas/core"
import { mercatorDeltaX, mercatorProject, mercatorUnproject } from "@route-atlas/core/geo"
import { cubicBezier } from "motion"
import { dur, ease } from "@/lib/motion"
import { createMarkerEl, prefersReducedMotion, updateMarkerEl } from "../markerDom"
import { samePaths, sameRoutes } from "../routeEquality"
import { routeStroke } from "../routeStroke"
import { MockOverlayLayer, NO_OVERLAYS } from "./mockOverlays"
import { screenPath } from "./screenPath"
import type {
  MapAdapter,
  MapDebugState,
  MapEvents,
  MapOverlays,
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
  projectPoint,
  tracePath,
  unprojectPoint,
  type Viewport,
  visibleArea,
} from "./view"

const SVG_NS = "http://www.w3.org/2000/svg"
const easing = cubicBezier(...ease)
type Pixel = { x: number; y: number }

function freezeCopy<T>(value: T): T {
  const copy = structuredClone(value)
  function freeze(item: unknown) {
    if (item && typeof item === "object") {
      for (const child of Object.values(item)) freeze(child)
      Object.freeze(item)
    }
  }
  freeze(copy)
  return copy
}

export class MockMapAdapter implements MapAdapter {
  private root: HTMLDivElement | null = null
  private svg: SVGSVGElement | null = null
  private overlayLayer: MockOverlayLayer | null = null
  private overlays: MapOverlays = NO_OVERLAYS
  private markerLayer: HTMLDivElement | null = null
  private markerElements = new Map<string, HTMLElement>()
  private routeElements = new Map<string, SVGGElement>()
  private renderedRoutes = new Map<string, { route: RouteSpec; view: string; progress?: number }>()
  private projectedPaths = new WeakMap<LatLng[], Pixel[]>()
  private markers: MarkerSpec[] = []
  private routes: RouteSpec[] = []
  private center: LatLng = { lat: 0, lng: 0 }
  private zoom = 12
  private viewport: Viewport = { width: 1, height: 1, padding: { ...EMPTY_PADDING } }
  private events = new Map<keyof MapEvents, Set<(event: never) => void>>()
  private abort: AbortController | null = null
  private resize: ResizeObserver | null = null
  private viewFrame = 0
  private routeFrame = 0
  private revealFrame = 0
  private reveal: { route: RouteSpec; progress: number } | null = null
  private finishRoutes: (() => void) | null = null
  private pointers = new Map<number, Pixel>()
  private gestureOrigin: Pixel | null = null
  private moved = false
  private wheelUntil = 0
  private debug: MapDebugState | null = null

  async mount(el: HTMLElement, init: { center: LatLng; zoom: number; theme: "light" | "dark" }) {
    if (this.root) this.destroy()
    this.center = mercatorUnproject(mercatorProject(init.center))
    this.zoom = clampZoom(init.zoom)
    const root = document.createElement("div")
    root.className = "ra-mock-map"
    root.dataset.testid = "mock-map"
    root.dataset.theme = init.theme
    const svg = document.createElementNS(SVG_NS, "svg")
    svg.classList.add("ra-map-routes")
    svg.setAttribute("aria-hidden", "true")
    const markers = document.createElement("div")
    markers.className = "ra-map-markers"
    this.overlayLayer = new MockOverlayLayer()
    root.append(this.overlayLayer.element, svg, markers)
    el.append(root)
    this.root = root
    this.svg = svg
    this.markerLayer = markers
    this.abort = new AbortController()
    const options = { signal: this.abort.signal }
    root.addEventListener("pointerdown", this.pointerDown, options)
    root.addEventListener("pointermove", this.pointerMove, options)
    root.addEventListener("pointerup", this.pointerUp, options)
    root.addEventListener("pointercancel", this.pointerCancel, options)
    root.addEventListener("lostpointercapture", this.pointerCancel, options)
    root.addEventListener("wheel", this.wheel, { ...options, passive: false })
    root.addEventListener("click", this.clickMarker, options)
    root.addEventListener("pointerover", this.hoverMarker, options)
    root.addEventListener("pointerout", this.leaveMarker, options)
    this.resize = new ResizeObserver(() => this.measure())
    this.resize.observe(root)
    this.measure()
    if (import.meta.env.DEV || import.meta.env.MODE === "test") {
      const adapter = this
      this.debug = Object.freeze({
        get center() {
          return freezeCopy(adapter.center)
        },
        get zoom() {
          return adapter.zoom
        },
        get markers() {
          return freezeCopy(adapter.markers)
        },
        get routes() {
          return freezeCopy(adapter.routes)
        },
        get overlays() {
          return freezeCopy(adapter.overlays)
        },
        get padding() {
          return freezeCopy(adapter.viewport.padding)
        },
      })
      Object.defineProperty(window, "__raMap", { configurable: true, get: () => this.debug })
    }
  }

  destroy() {
    this.abort?.abort()
    this.resize?.disconnect()
    this.cancelFlight()
    this.cancelRouteAnimation()
    this.cancelReveal()
    for (const id of this.pointers.keys()) {
      if (this.root?.hasPointerCapture(id)) this.root.releasePointerCapture(id)
    }
    this.pointers.clear()
    for (const animation of this.root?.getAnimations({ subtree: true }) ?? []) animation.cancel()
    this.root?.remove()
    this.root = null
    this.svg = null
    this.overlayLayer = null
    this.overlays = NO_OVERLAYS
    this.markerLayer = null
    this.markerElements.clear()
    this.routeElements.clear()
    this.renderedRoutes.clear()
    this.projectedPaths = new WeakMap()
    this.routes = []
    this.markers = []
    this.events.clear()
    if (this.debug && window.__raMap === this.debug) Reflect.deleteProperty(window, "__raMap")
    this.debug = null
  }

  setTheme(theme: "light" | "dark") {
    if (this.root) this.root.dataset.theme = theme
  }

  setPadding(padding: MapPadding) {
    if (
      Object.keys(padding).every(
        (key) =>
          padding[key as keyof MapPadding] === this.viewport.padding[key as keyof MapPadding],
      )
    )
      return
    this.viewport.padding = { ...padding }
    this.render()
    this.emit("viewChange", undefined)
  }

  getCenter() {
    return { ...this.center }
  }
  getZoom() {
    return this.zoom
  }
  isInteracting() {
    return this.pointers.size > 0 || performance.now() < this.wheelUntil
  }

  flyTo(target: MapTarget, options: { duration?: number } = {}) {
    if (!this.root || this.isInteracting()) return
    this.cancelFlight()
    const fit = target.bounds?.length ? fitPoints(target.bounds, this.viewport) : null
    const center = fit?.center ?? target.center ?? this.center
    const zoom = clampZoom(target.zoom ?? fit?.zoom ?? this.zoom)
    const from = this.center
    const fromZoom = this.zoom
    const duration = prefersReducedMotion() ? 0 : (options.duration ?? 600)
    const start = performance.now()
    const frame = (now: number) => {
      const t = duration <= 0 ? 1 : Math.min(1, (now - start) / duration)
      const progress = easing(t)
      this.center = interpolatePosition(from, center, progress)
      this.zoom = fromZoom + (zoom - fromZoom) * progress
      this.render()
      this.emit("viewChange", undefined)
      this.viewFrame = t < 1 ? requestAnimationFrame(frame) : 0
    }
    frame(start)
  }

  setMarkers(markers: MarkerSpec[]) {
    const preview = this.markers.find((marker) => marker.kind === "preview")
    if (preview && !markers.some((marker) => marker.id === preview.id)) {
      const added = markers.find(
        (marker) =>
          (marker.kind === "stop" || marker.kind === "pool") &&
          !this.markerElements.has(marker.id) &&
          marker.position.lat === preview.position.lat &&
          marker.position.lng === preview.position.lng,
      )
      const element = this.markerElements.get(preview.id)
      if (added && element) {
        // Preserve the node so CSS can morph its size, plus and colour into the new stop.
        this.markerElements.delete(preview.id)
        this.markerElements.set(added.id, element)
      }
    }
    this.markers = structuredClone(markers)
    const ids = new Set(markers.map((marker) => marker.id))
    for (const [id, el] of this.markerElements) {
      if (!ids.has(id)) {
        for (const animation of el.getAnimations({ subtree: true })) animation.cancel()
        el.remove()
        this.markerElements.delete(id)
      }
    }
    markers.forEach((spec, index) => {
      let el = this.markerElements.get(spec.id)
      if (el) updateMarkerEl(el, spec)
      else {
        el = createMarkerEl(spec)
        this.markerElements.set(spec.id, el)
        this.markerLayer?.append(el)
      }
      el.style.zIndex = String(
        spec.selected || spec.kind === "preview"
          ? markers.length + 2
          : spec.hovered
            ? markers.length + 1
            : index,
      )
    })
    this.renderMarkers()
  }

  setOverlays(spec: MapOverlays) {
    this.overlays = spec
    this.overlayLayer?.update(spec)
    this.renderOverlays()
  }

  setRoutes(routes: RouteSpec[], options: RouteUpdateOptions = {}) {
    this.cancelRouteAnimation()
    // Preserve the animation across marker/hover/theme renders with unchanged geometry.
    if (
      this.reveal &&
      !routes.some(
        (route) =>
          route.id === this.reveal?.route.id && samePaths(route.paths, this.reveal.route.paths),
      )
    )
      this.cancelReveal()
    const changedRoads = routes.filter(
      (route) =>
        (route.kind === "road" || route.kind === "mock") &&
        !this.routes.some((old) => old.id === route.id && samePaths(old.paths, route.paths)),
    )
    this.routes = routes
    const revealRoute = routes.findLast(
      (route) => route.dayId === options.revealLastSegment && route.kind !== "connector",
    )
    if (revealRoute?.paths.length && !prefersReducedMotion()) {
      this.cancelReveal()
      const reveal = { route: revealRoute, progress: 0 }
      this.reveal = reveal
      const start = performance.now()
      const frame = (now: number) => {
        const progress = Math.min(1, (now - start) / (dur.slow * 1000))
        reveal.progress = easing(progress)
        this.renderRoutes()
        if (progress < 1) this.revealFrame = requestAnimationFrame(frame)
        else {
          this.revealFrame = 0
          if (this.reveal === reveal) this.reveal = null
          this.renderRoutes()
        }
      }
      this.revealFrame = requestAnimationFrame(frame)
    } else if (revealRoute) {
      this.cancelReveal()
    }
    this.renderRoutes()
    for (const route of changedRoads) {
      if (route.id === revealRoute?.id) continue
      const opacity = route.dimmed ? 0.3 : 1
      this.routeElements.get(route.id)?.animate?.([{ opacity: 0 }, { opacity }], {
        duration: dur.base * 1000,
        easing: `cubic-bezier(${ease.join(",")})`,
      })
    }
  }

  animateRoutesTo(routes: RouteSpec[], { duration }: { duration: number }): Promise<void> {
    this.cancelRouteAnimation()
    this.cancelReveal()
    const to = routes
    if (!this.root || duration <= 0 || prefersReducedMotion()) {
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

  project(p: LatLng): Pixel | null {
    return this.root ? projectPoint(p, this.center, this.zoom, this.viewport) : null
  }

  private emit<E extends keyof MapEvents>(event: E, value: MapEvents[E]) {
    for (const handler of this.events.get(event) ?? []) handler(value as never)
  }

  private measure() {
    if (!this.root) return
    this.viewport.width = Math.max(1, this.root.clientWidth)
    this.viewport.height = Math.max(1, this.root.clientHeight)
    this.render()
    this.emit("viewChange", undefined)
  }

  private render() {
    if (!this.root) return
    const origin = mercatorProject(this.center)
    const area = visibleArea(this.viewport)
    const scale = 256 * 2 ** this.zoom
    const grid = 64 * 2 ** (this.zoom - Math.floor(this.zoom))
    this.root.style.backgroundSize = `${grid}px ${grid}px`
    this.root.style.backgroundPosition = `${area.x - ((origin.x * scale) % grid)}px ${area.y - ((origin.y * scale) % grid)}px`
    this.renderOverlays()
    this.renderMarkers()
    this.renderRoutes()
  }

  private renderOverlays() {
    this.overlayLayer?.draw(this.overlays, this.zoom, (p) => this.project(p))
  }

  private renderMarkers() {
    for (const spec of this.markers) {
      const point = this.project(spec.position)
      const el = this.markerElements.get(spec.id)
      if (!el || !point) continue
      el.style.left = `${point.x}px`
      el.style.top = `${point.y}px`
      el.hidden =
        point.x < -240 ||
        point.y < -80 ||
        point.x > this.viewport.width + 80 ||
        point.y > this.viewport.height + 80
    }
  }

  private renderRoutes() {
    if (!this.svg) return
    const ids = new Set(this.routes.map((route) => route.id))
    const origin = mercatorProject(this.center)
    const area = visibleArea(this.viewport)
    const scale = 256 * 2 ** this.zoom
    const view = `${origin.x}/${origin.y}/${scale}/${area.x}/${area.y}/${this.viewport.width}/${this.viewport.height}`
    for (const [id, el] of this.routeElements) {
      if (!ids.has(id)) {
        el.remove()
        this.routeElements.delete(id)
        this.renderedRoutes.delete(id)
      }
    }
    let preceding: SVGGElement | null = null
    for (const route of [...this.routes].sort(
      (a, b) => Number(Boolean(b.dimmed)) - Number(Boolean(a.dimmed)),
    )) {
      let group = this.routeElements.get(route.id)
      if (!group) {
        group = document.createElementNS(SVG_NS, "g")
        group.dataset.routeId = route.id
        for (let i = 0; i < 3; i++) group.append(document.createElementNS(SVG_NS, "path"))
        this.svg.append(group)
        this.routeElements.set(route.id, group)
      }
      const [edge, fill, arrows] = Array.from(group.children)
      const revealing = this.reveal?.route.id === route.id ? this.reveal : null
      // Preserve stack order without moving unchanged nodes or rebuilding their SVG strings.
      const next: Element | null = preceding
        ? preceding.nextElementSibling
        : this.svg.firstElementChild
      if (next !== group) this.svg.insertBefore(group, next)
      preceding = group
      const rendered = this.renderedRoutes.get(route.id)
      if (
        rendered?.view === view &&
        rendered.progress === revealing?.progress &&
        sameRoutes([route], [rendered.route])
      )
        continue
      this.renderedRoutes.set(route.id, { route, view, progress: revealing?.progress })
      const paths = revealing
        ? route.paths.map((path, index) =>
            index === route.paths.length - 1 ? tracePath(path, revealing.progress) : path,
          )
        : route.paths
      const points = paths.map((path) => {
        let projected = this.projectedPaths.get(path)
        if (!projected) {
          projected = path.map(mercatorProject)
          this.projectedPaths.set(path, projected)
        }
        return screenPath(
          projected.map((point) => ({
            x: area.x + mercatorDeltaX(origin.x, point.x) * scale,
            y: area.y + (point.y - origin.y) * scale,
          })),
          0.25 / Math.max(1, window.devicePixelRatio),
        )
      })
      const d = points
        .map((path) =>
          path
            .map((point, i) => `${i ? "L" : "M"}${point.x.toFixed(2)},${point.y.toFixed(2)}`)
            .join(" "),
        )
        .join(" ")
      group.dataset.kind = route.kind
      group.dataset.dayId = route.dayId
      if (route.transitKind) group.dataset.transitKind = route.transitKind
      else delete group.dataset.transitKind
      const stroke = routeStroke(route)
      const dash = stroke.dashArray[0] ? stroke.dashArray.join(" ") : "none"
      group.setAttribute("opacity", route.dimmed ? "0.3" : "1")
      group.setAttribute("stroke-linecap", stroke.lineCap)
      edge?.setAttribute("d", stroke.borderWidth ? d : "")
      edge?.setAttribute("stroke", stroke.borderColor)
      edge?.setAttribute("stroke-width", String(stroke.width + 2 * stroke.borderWidth))
      edge?.setAttribute("stroke-dasharray", dash)
      fill?.setAttribute("d", d)
      fill?.setAttribute("stroke", stroke.color)
      fill?.setAttribute("stroke-width", String(stroke.width))
      fill?.setAttribute("stroke-dasharray", dash)
      arrows?.setAttribute("d", stroke.showArrow ? this.arrowPath(points) : "")
      arrows?.setAttribute("stroke", "var(--on-dark-arrow)")
      arrows?.setAttribute("stroke-width", "2")
    }
  }

  private arrowPath(paths: Pixel[][]) {
    const commands: string[] = []
    for (const path of paths) {
      let distance = 0
      for (let i = 1; i < path.length; i++) {
        const a = path[i - 1]
        const b = path[i]
        if (!a || !b) continue
        const length = Math.hypot(b.x - a.x, b.y - a.y)
        if (!length) continue
        const ux = (b.x - a.x) / length
        const uy = (b.y - a.y) / length
        // Clip the parameter range before sampling, even for continental routes at zoom 20.
        let low = 0
        let high = length
        for (const [value, direction, max] of [
          [a.x, ux, this.viewport.width],
          [a.y, uy, this.viewport.height],
        ]) {
          if (value === undefined || direction === undefined || max === undefined) continue
          if (Math.abs(direction) < 1e-9) {
            if (value < 0 || value > max) high = -1
          } else {
            const entry = -value / direction
            const exit = (max - value) / direction
            low = Math.max(low, Math.min(entry, exit))
            high = Math.min(high, Math.max(entry, exit))
          }
        }
        let step = Math.ceil((distance + low) / 80) * 80 - distance
        if (distance + step === 0) step += 80
        for (; step <= high; step += 80) {
          const x = a.x + ux * step
          const y = a.y + uy * step
          commands.push(
            `M${x - ux * 4 - uy * 2},${y - uy * 4 + ux * 2}L${x},${y}L${x - ux * 4 + uy * 2},${y - uy * 4 - ux * 2}`,
          )
        }
        distance += length
      }
    }
    return commands.join(" ")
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

  private pixel(event: { clientX: number; clientY: number }): Pixel {
    const rect = this.root?.getBoundingClientRect()
    return { x: event.clientX - (rect?.left ?? 0), y: event.clientY - (rect?.top ?? 0) }
  }

  private gesture() {
    const points = [...this.pointers.values()]
    const a = points[0] ?? { x: 0, y: 0 }
    const b = points[1] ?? a
    return {
      point: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
      span: Math.hypot(a.x - b.x, a.y - b.y),
    }
  }

  private moveAnchor(anchor: LatLng, pixel: Pixel, zoom: number) {
    const point = mercatorProject(anchor)
    const area = visibleArea(this.viewport)
    const scale = 256 * 2 ** zoom
    this.zoom = zoom
    this.center = mercatorUnproject({
      x: point.x - (pixel.x - area.x) / scale,
      y: point.y - (pixel.y - area.y) / scale,
    })
    this.render()
    this.emit("viewChange", undefined)
  }

  private pointerDown = (event: PointerEvent) => {
    if (event.button !== 0 || (event.target as Element).closest("button")) return
    this.cancelFlight()
    const point = this.pixel(event)
    if (!this.pointers.size) {
      this.gestureOrigin = point
      this.moved = false
    } else this.moved = true
    this.pointers.set(event.pointerId, point)
    this.root?.setPointerCapture(event.pointerId)
    if (this.root) this.root.dataset.interacting = "true"
  }

  private pointerMove = (event: PointerEvent) => {
    if (!this.pointers.has(event.pointerId)) return
    const before = this.gesture()
    const anchor = unprojectPoint(before.point, this.center, this.zoom, this.viewport)
    const point = this.pixel(event)
    this.pointers.set(event.pointerId, point)
    const after = this.gesture()
    if (
      this.gestureOrigin &&
      Math.hypot(point.x - this.gestureOrigin.x, point.y - this.gestureOrigin.y) > 4
    )
      this.moved = true
    const zoom =
      before.span > 0 && after.span > 0
        ? clampZoom(this.zoom + Math.log2(after.span / before.span))
        : this.zoom
    this.moveAnchor(anchor, after.point, zoom)
  }

  private pointerUp = (event: PointerEvent) => {
    if (!this.pointers.has(event.pointerId)) return
    const shouldClick = this.pointers.size === 1 && !this.moved
    this.releasePointer(event.pointerId)
    if (shouldClick) {
      const p = unprojectPoint(this.pixel(event), this.center, this.zoom, this.viewport)
      this.emit("click", {
        latLng: { lat: Number(p.lat.toFixed(6)), lng: Number(p.lng.toFixed(6)) },
      })
    }
  }

  private pointerCancel = (event: PointerEvent) => {
    this.releasePointer(event.pointerId)
  }

  private releasePointer(id: number) {
    this.pointers.delete(id)
    if (this.root?.hasPointerCapture(id)) this.root.releasePointerCapture(id)
    if (!this.pointers.size && this.root) this.root.dataset.interacting = "false"
  }

  private wheel = (event: WheelEvent) => {
    event.preventDefault()
    this.cancelFlight()
    this.wheelUntil = performance.now() + 120
    const pixel = this.pixel(event)
    const anchor = unprojectPoint(pixel, this.center, this.zoom, this.viewport)
    const delta =
      event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? this.viewport.height : 1)
    this.moveAnchor(anchor, pixel, clampZoom(this.zoom - Math.max(-1, Math.min(1, delta / 300))))
  }

  private clickMarker = (event: MouseEvent) => {
    const target = event.target as Element
    const tag = target.closest<HTMLElement>(".ra-marker-day-tag")
    if (tag?.dataset.dayId) this.emit("dayTagClick", { dayId: tag.dataset.dayId })
    else {
      const marker = target.closest<HTMLElement>(".ra-marker")
      if (marker?.dataset.markerId) this.emit("markerClick", { id: marker.dataset.markerId })
    }
  }

  private hoverMarker = (event: PointerEvent) => {
    if (event.pointerType === "touch") return
    const marker = (event.target as Element).closest<HTMLElement>(".ra-marker")
    if (
      marker?.dataset.markerId &&
      !(event.relatedTarget instanceof Node && marker.contains(event.relatedTarget))
    ) {
      this.emit("markerHover", { id: marker.dataset.markerId })
    }
  }

  private leaveMarker = (event: PointerEvent) => {
    const marker = (event.target as Element).closest<HTMLElement>(".ra-marker")
    if (marker && !(event.relatedTarget instanceof Node && marker.contains(event.relatedTarget)))
      this.emit("markerHover", { id: null })
  }
}
