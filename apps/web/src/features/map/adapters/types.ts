import type { LatLng } from "@route-atlas/core"

export interface DayTone {
  fill: string
  on: string
  edge: string
}

export interface MarkerSpec {
  id: string
  position: LatLng
  kind: "stop" | "pool" | "preview" | "transit-node"
  label?: string
  tone?: DayTone
  name?: string
  dayId?: string
  dayTag?: string
  selected?: boolean
  hovered?: boolean
  dimmed?: boolean
  peerColor?: string
  peerName?: string
  peerLabel?: string
  peerDragging?: boolean
}

export interface RouteSpec {
  id: string
  dayId: string
  kind: "road" | "schematic" | "connector" | "mock"
  /** Preserve the geometry source in kind; transit strokes never represent the whole leg. */
  transitKind?: "ride" | "walk"
  /** Boarding/alighting points at step boundaries, never invented between separated paths. */
  transitNodes?: LatLng[]
  tone: DayTone
  dimmed?: boolean
  arrows?: boolean
  /** Immutable geometry: adapters may retain array references; updates replace the path. */
  paths: LatLng[][]
}

/** View-only layers; never part of route geometry, totals, camera bounds or the trip document. */
export interface MapOverlays {
  walkRingCenter: { position: LatLng; radiusM: number; color: string } | null
  showTraffic: boolean
  crossDayArcs: LatLng[][]
  /** Resolved --ink-3 for the current theme (the SDK cannot resolve CSS variables). */
  arcColor: string
}

export interface MapPadding {
  top: number
  right: number
  bottom: number
  left: number
}

export interface MapEvents {
  click: { latLng: LatLng; poi?: { name: string; latLng: LatLng } }
  markerClick: { id: string }
  markerHover: { id: string | null }
  dayTagClick: { dayId: string }
  viewChange: undefined
}

export interface MapTarget {
  center?: LatLng
  zoom?: number
  bounds?: LatLng[]
}

export interface RouteUpdateOptions {
  /** Draw the newly appended final segment of this day, leaving existing segments intact. */
  revealLastSegment?: string
}

export interface MapAdapter {
  mount(
    el: HTMLElement,
    init: { center: LatLng; zoom: number; theme: "light" | "dark" },
  ): Promise<void>
  destroy(): void
  setTheme(theme: "light" | "dark"): void
  setPadding(p: MapPadding): void
  flyTo(target: MapTarget, options?: { duration?: number }): void
  /** The geographic focus at the centre of the unobscured viewport. */
  getCenter(): LatLng
  getZoom(): number
  isInteracting(): boolean
  setMarkers(markers: MarkerSpec[]): void
  /** Replace all optional workbench layers, independently of markers and route animations. */
  setOverlays(spec: MapOverlays): void
  setRoutes(routes: RouteSpec[], options?: RouteUpdateOptions): void
  animateRoutesTo(routes: RouteSpec[], options: { duration: number }): Promise<void>
  on<E extends keyof MapEvents>(event: E, handler: (ev: MapEvents[E]) => void): () => void
  project(p: LatLng): { x: number; y: number } | null
}

export interface MapDebugState {
  readonly center: Readonly<LatLng>
  readonly zoom: number
  readonly markers: readonly MarkerSpec[]
  readonly routes: readonly RouteSpec[]
  readonly overlays: Readonly<MapOverlays>
  readonly padding: Readonly<MapPadding>
}

declare global {
  interface Window {
    readonly __raMap?: MapDebugState
  }
}
