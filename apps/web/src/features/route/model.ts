import type { Day, LatLng, PathLeg, Stop, TravelMode, TripSnapshot } from "@route-atlas/core"
import { estimateLeg, haversine } from "@route-atlas/core/geo"
import type { QueryClient } from "@tanstack/react-query"
import type { DragPreview } from "@/features/trip/uiStore"

export const PATH_POLICY = "v1:recommended"
export const PATH_DEBOUNCE_MS = 400
export const PATH_TIMEOUT_MS = 65_000
export const PATH_BACKOFF_MS = 60_000
export const pathTtl = (mode: TravelMode) =>
  mode === "driving" || mode === "transit" ? 15 * 60_000 : 24 * 60 * 60_000
export const coordinateKey = (p: LatLng) => `${p.lat.toFixed(6)},${p.lng.toFixed(6)}`
export const pathKey = (mode: TravelMode, from: LatLng, to: LatLng) =>
  ["route-path", mode, PATH_POLICY, `${coordinateKey(from)}:${coordinateKey(to)}`] as const

export type UnavailableLeg = Extract<PathLeg, { geometrySource: "unavailable" }>
export interface PathCacheEntry {
  leg: PathLeg
  /** A failed refresh must not erase perfectly matching cached geometry. */
  failure?: UnavailableLeg
  retryAt?: number
}
export interface RouteLegState {
  fromId: string
  toId: string
  leg: PathLeg
  stale: boolean
}
export type RouteStatusKind =
  | "empty"
  | "preview"
  | "loading"
  | "schematic"
  | "partial"
  | "stale"
  | "mock"
  | "road"
export interface DayRouteState {
  dayId: string
  mode: TravelMode
  fingerprint: string
  stops: Stop[]
  legs: RouteLegState[]
  total: { distanceM: number; durationS: number; estimate: boolean }
  status: RouteStatusKind
  preview: boolean
  loading: boolean
  offline: boolean
  stale: boolean
  hasRoad: boolean
  hasMock: boolean
  hasConnectors: boolean
  reasons: UnavailableLeg["reason"][]
  canRetry: boolean
  retryAt: number
}
export interface DayRoutesState {
  days: Record<string, DayRouteState>
  targetDayId: string | null
  current: DayRouteState | null
  retry: () => void
}
export interface RouteUi {
  activeDayId: string | null
  focusedDayId: string | null
  dragPreview: DragPreview | null
  optimizePreview: { dayId: string; order: string[] } | null
}

export function routeTarget(
  snapshot: TripSnapshot,
  ui: Pick<RouteUi, "activeDayId" | "focusedDayId">,
) {
  return (
    snapshot.days.find((day) => day.id === ui.focusedDayId) ??
    snapshot.days.find((day) => day.id === ui.activeDayId) ??
    snapshot.days[0]
  )
}

export function dayFingerprint(tripId: string, day: Pick<Day, "id" | "mode" | "stops">): string {
  return JSON.stringify([
    tripId,
    day.id,
    day.mode,
    day.stops.map((stop) => [stop.id, coordinateKey(stop)]),
  ])
}

export function effectiveDay(
  day: Day,
  snapshot: TripSnapshot,
  ui: RouteUi,
): { day: Day; preview: boolean } {
  const order =
    ui.optimizePreview?.dayId === day.id ? ui.optimizePreview.order : ui.dragPreview?.groups[day.id]
  if (!order) return { day, preview: false }
  const changed =
    order.length !== day.stops.length || order.some((id, index) => id !== day.stops[index]?.id)
  const draggedHere =
    ui.dragPreview &&
    (day.stops.some((stop) => stop.id === ui.dragPreview?.stopId) ||
      order.includes(ui.dragPreview.stopId))
  if (!changed && !draggedHere && ui.optimizePreview?.dayId !== day.id)
    return { day, preview: false }
  const all = new Map(
    [...snapshot.days.flatMap((item) => item.stops), ...snapshot.pool].map((stop) => [
      stop.id,
      stop,
    ]),
  )
  return { day: { ...day, stops: order.flatMap((id) => all.get(id) ?? []) }, preview: true }
}

export function fallbackLeg(
  mode: TravelMode,
  from: LatLng,
  to: LatLng,
  reason: UnavailableLeg["reason"] = "upstream",
): UnavailableLeg {
  return {
    ...estimateLeg(mode, from, to),
    geometrySource: "unavailable",
    source: "estimate",
    path: null,
    reason,
  }
}

export function pathExpiresAt(leg: PathLeg, mode: TravelMode): number {
  return leg.geometrySource === "unavailable"
    ? 0
    : Math.min(leg.expiresAt, leg.fetchedAt + pathTtl(mode))
}
export function entryFresh(
  entry: PathCacheEntry | undefined,
  mode: TravelMode,
  now: number,
): boolean {
  return Boolean(entry && pathExpiresAt(entry.leg, mode) > now)
}
export function samePoint(from: LatLng, to: LatLng) {
  return coordinateKey(from) === coordinateKey(to)
}

export function endpointLinks(from: LatLng, to: LatLng, leg: PathLeg): LatLng[][] {
  if (leg.geometrySource === "unavailable") return []
  const start = leg.path[0]
  const end = leg.path.at(-1)
  return [
    ...(start && haversine(from, start) > 10 ? [[from, start]] : []),
    ...(end && haversine(end, to) > 10 ? [[end, to]] : []),
  ]
}

export function deriveDayRoute(
  client: QueryClient,
  tripId: string,
  day: Day,
  options: {
    now: number
    preview: boolean
    loading: boolean
    offline: boolean
    target: boolean
    blocked: boolean
    quota: boolean
  },
): DayRouteState {
  const { now, preview, loading, offline, target, blocked, quota } = options
  const reasons = new Set<UnavailableLeg["reason"]>()
  let retryAt = 0
  let hasConnectors = false
  const legs = day.stops.slice(1).map((to, index): RouteLegState => {
    const from = day.stops[index] ?? to
    const entry = preview
      ? undefined
      : client.getQueryData<PathCacheEntry>(pathKey(day.mode, from, to))
    const leg = samePoint(from, to)
      ? fallbackLeg(day.mode, from, to, "no_route")
      : (entry?.leg ?? fallbackLeg(day.mode, from, to, quota ? "quota" : "upstream"))
    const stale = leg.geometrySource !== "unavailable" && pathExpiresAt(leg, day.mode) <= now
    if (!preview) {
      if (entry?.failure) reasons.add(entry.failure.reason)
      else if (entry && leg.geometrySource === "unavailable") reasons.add(leg.reason)
      else if (quota && leg.geometrySource === "unavailable") reasons.add("quota")
      else if (samePoint(from, to)) reasons.add("no_route")
      retryAt = Math.max(retryAt, entry?.retryAt ?? 0)
    }
    hasConnectors ||= endpointLinks(from, to, leg).length > 0
    return { fromId: from.id, toId: to.id, leg, stale }
  })
  const schematic = legs.filter(({ leg }) => leg.geometrySource === "unavailable").length
  const stale = legs.some((leg) => leg.stale)
  const hasRoad = legs.some(({ leg }) => leg.geometrySource === "road")
  const hasMock = legs.some(({ leg }) => leg.geometrySource === "mock")
  const status: RouteStatusKind = !legs.length
    ? "empty"
    : preview
      ? "preview"
      : loading
        ? "loading"
        : schematic
          ? schematic === legs.length
            ? "schematic"
            : "partial"
          : stale
            ? "stale"
            : hasRoad
              ? "road"
              : "mock"
  return {
    dayId: day.id,
    mode: day.mode,
    fingerprint: dayFingerprint(tripId, day),
    stops: day.stops,
    legs,
    total: legs.reduce<DayRouteState["total"]>(
      (sum, { leg, stale }) => ({
        distanceM: sum.distanceM + leg.distanceM,
        durationS: sum.durationS + leg.durationS,
        estimate: sum.estimate || stale || leg.source === "estimate",
      }),
      { distanceM: 0, durationS: 0, estimate: false },
    ),
    status,
    preview,
    loading,
    offline,
    stale,
    hasRoad,
    hasMock,
    hasConnectors,
    reasons: [...reasons],
    retryAt,
    canRetry:
      target &&
      !blocked &&
      !offline &&
      !loading &&
      !preview &&
      retryAt <= now &&
      legs.some((result, index) => {
        const from = day.stops[index]
        const to = day.stops[index + 1]
        return (
          (result.stale || result.leg.geometrySource === "unavailable") &&
          from &&
          to &&
          !samePoint(from, to)
        )
      }),
  }
}

/** Only exact current adjacency is eligible for fitting; no archived order can move the camera. */
export function routeBounds(
  snapshot: TripSnapshot,
  routes?: Pick<DayRoutesState, "days">,
  dayId?: string,
): LatLng[] {
  const days = dayId ? snapshot.days.filter((day) => day.id === dayId) : snapshot.days
  const points: LatLng[] = days.flatMap((day) => day.stops)
  if (!dayId) points.push(...snapshot.pool)
  for (const day of days) {
    const state = routes?.days[day.id]
    if (!state || state.mode !== day.mode || state.preview) continue
    for (const [index, to] of day.stops.slice(1).entries()) {
      const from = day.stops[index]
      const cachedIndex = state.legs.findIndex(
        (leg) => leg.fromId === from?.id && leg.toId === to.id,
      )
      const result = state.legs[cachedIndex]
      if (
        from &&
        result &&
        coordinateKey(state.stops[cachedIndex] ?? to) === coordinateKey(from) &&
        coordinateKey(state.stops[cachedIndex + 1] ?? from) === coordinateKey(to) &&
        result.leg.path
      )
        for (const point of result.leg.path) points.push(point)
    }
  }
  return points
}
