import {
  type LatLng,
  type Place,
  POOL,
  type Stop,
  type TransitStep,
  type TripSnapshot,
} from "@route-atlas/core"
import { arcPath } from "@route-atlas/core/geo"
import type { PeerMaps } from "@/features/itinerary/types"
import { coordinateKey, endpointLinks, routeTarget } from "@/features/route/model"
import type { DayRouteState, DayRoutesState } from "@/features/route/types"
import type { DragPreview } from "@/features/trip/uiStore"
import { contrastRatio } from "@/lib/transitColor"
import type { DayTone, MarkerSpec, RouteSpec } from "./adapters/types"

export function allStops(snapshot: TripSnapshot): Stop[] {
  return [...snapshot.days.flatMap((day) => day.stops), ...snapshot.pool]
}

export interface MapSpecOptions {
  selectedStopId: string | null
  focusedDayId: string | null
  hoveredStopId: string | null
  dragPreview: DragPreview | null
  activeDayId?: string | null
  optimizePreview?: { dayId: string; order: string[] } | null
  dayRoutes?: Pick<DayRoutesState, "days" | "targetDayId">
  previewNumbers?: boolean
  showDistance?: boolean
  dayDistanceLabel?: (label: string, total: DayRouteState["total"]) => string
  preview?: Place | null
  peers?: PeerMaps
  tone: (color: number) => DayTone
  transitPalette: { land: string; walk: string }
  dayLabel: (index: number) => string
  peerLabel?: (name: string, dragging: boolean) => string
}

function transitRoutes(
  base: Pick<RouteSpec, "id" | "dayId" | "kind" | "tone" | "dimmed">,
  steps: TransitStep[],
  palette: MapSpecOptions["transitPalette"],
): RouteSpec[] {
  return steps.map((step, index) => {
    const ride = step.kind === "ride"
    const fill = !ride
      ? palette.walk
      : step.color && contrastRatio(step.color, palette.land) >= 3
        ? step.color
        : base.tone.fill
    // Mark the ride-side position at a change of step. Never pull separate platforms
    // together (or connect to the previous walk's endpoint) to fabricate continuity.
    const board = ride && index > 0 ? step.path[0] : undefined
    const alight = ride && index < steps.length - 1 ? step.path.at(-1) : undefined
    return {
      ...base,
      id: `${base.id}:${index}:${step.kind}`,
      transitKind: step.kind,
      transitNodes: board || alight ? [board, alight].filter((p): p is LatLng => !!p) : undefined,
      tone: { ...base.tone, fill },
      arrows: ride && !base.dimmed,
      paths: [step.path],
    }
  })
}

/** A shared boarding/alighting coordinate is one passive ring, below numbered places. */
function transitNodeMarkers(routes: RouteSpec[]): MarkerSpec[] {
  const nodes = new Map<string, MarkerSpec>()
  for (const route of routes) {
    for (const position of route.transitNodes ?? []) {
      const id = `${route.dayId}:transit-node:${coordinateKey(position)}`
      const drawn = nodes.get(id)
      if (!drawn || (drawn.dimmed && !route.dimmed)) {
        nodes.set(id, {
          id,
          dayId: route.dayId,
          kind: "transit-node",
          position,
          tone: route.tone,
          dimmed: route.dimmed,
        })
      }
    }
  }
  return [...nodes.values()].sort((a, b) => Number(Boolean(b.dimmed)) - Number(Boolean(a.dimmed)))
}

export function snapshotMapSpecs(snapshot: TripSnapshot, options: MapSpecOptions) {
  const { selectedStopId, hoveredStopId, focusedDayId, dragPreview, preview, tone, dayLabel } =
    options
  const peerFor = (stopId: string) => {
    const dragging = options.peers?.dragging?.[stopId]
    const peer = dragging ?? options.peers?.selections?.[stopId]
    return peer
      ? {
          peerColor: `var(--peer-${peer.color})`,
          peerName: peer.name,
          peerLabel: options.peerLabel?.(peer.name, Boolean(dragging)),
          peerDragging: Boolean(dragging),
        }
      : {}
  }
  const stops = new Map(allStops(snapshot).map((stop) => [stop.id, stop]))
  const markers: MarkerSpec[] = []
  const routes: RouteSpec[] = []
  const targetDayId =
    options.dayRoutes?.targetDayId ??
    routeTarget(snapshot, {
      focusedDayId,
      activeDayId: options.activeDayId ?? null,
    })?.id
  for (const [dayIndex, day] of snapshot.days.entries()) {
    const dayTone = tone(day.color)
    const dimmed = focusedDayId !== null && focusedDayId !== day.id
    const state = options.dayRoutes?.days[day.id]
    const optimization = options.optimizePreview?.dayId === day.id ? options.optimizePreview : null
    const label = dayLabel(dayIndex + 1)
    const dayTag =
      state && (options.showDistance || day.id === focusedDayId)
        ? (options.dayDistanceLabel?.(label, state.total) ?? label)
        : label
    // Drag membership/colour stay committed. Optimization changes numbering, never the document.
    const markerOrder =
      optimization?.order && options.previewNumbers !== false
        ? optimization.order.flatMap((id) => stops.get(id) ?? [])
        : day.stops
    for (const [index, stop] of markerOrder.entries()) {
      markers.push({
        id: stop.id,
        kind: "stop",
        name: stop.name,
        dayId: day.id,
        position: { lat: stop.lat, lng: stop.lng },
        label: String(index + 1),
        tone: dayTone,
        dayTag: snapshot.days.length >= 2 && index === 0 ? dayTag : undefined,
        selected: stop.id === (dragPreview?.stopId ?? selectedStopId),
        hovered: stop.id === hoveredStopId,
        dimmed,
        ...peerFor(stop.id),
      })
    }
    const ordered = optimization?.order ?? dragPreview?.groups[day.id]
    const routeStops = ordered
      ? ordered.map((id) => stops.get(id)).filter((stop): stop is Stop => stop !== undefined)
      : day.stops
    const changed = Boolean(
      ordered &&
        (ordered.length !== day.stops.length ||
          ordered.some((id, index) => id !== day.stops[index]?.id)),
    )
    const previewing = Boolean(
      optimization ||
        (dragPreview && (changed || routeStops.some((stop) => stop.id === dragPreview.stopId))),
    )
    const routeDimmed = day.id !== targetDayId || Boolean(options.optimizePreview && !optimization)
    if (previewing && routeStops.length >= 2) {
      routes.push({
        id: `${day.id}:preview`,
        dayId: day.id,
        kind: "schematic",
        tone: dayTone,
        dimmed: routeDimmed,
        arrows: false,
        paths: routeStops.slice(1).map((stop, index) => arcPath(routeStops[index] ?? stop, stop)),
      })
      continue
    }
    for (const [index, to] of routeStops.slice(1).entries()) {
      const from = routeStops[index] ?? to
      const candidate = state?.legs[index]
      const matches =
        state?.mode === day.mode &&
        candidate?.fromId === from.id &&
        candidate.toId === to.id &&
        coordinateKey(state.stops[index] ?? to) === coordinateKey(from) &&
        coordinateKey(state.stops[index + 1] ?? from) === coordinateKey(to)
      const result = matches ? candidate : undefined
      const leg = result?.leg
      // Transit's top-level path is for bounds and endpoint links, never a drawable line.
      const geometry =
        leg &&
        leg.geometrySource !== "unavailable" &&
        (day.mode !== "transit" || leg.transitSteps?.length)
          ? leg
          : undefined
      const kind = geometry?.geometrySource ?? "schematic"
      const id = `${day.id}:${from.id}:${to.id}`
      const dimmed = routeDimmed || Boolean(result?.stale)
      const base = {
        id: `${id}:${kind}`,
        dayId: day.id,
        kind,
        tone: dayTone,
        dimmed,
      } satisfies Omit<RouteSpec, "paths">
      if (day.mode === "transit" && geometry?.transitSteps) {
        routes.push(...transitRoutes(base, geometry.transitSteps, options.transitPalette))
      } else {
        routes.push({
          ...base,
          arrows: Boolean(geometry) && !dimmed,
          paths: [geometry?.path ?? arcPath(from, to)],
        })
      }
      const connectors = geometry ? endpointLinks(from, to, geometry) : []
      if (connectors.length)
        routes.push({
          id: `${id}:connector`,
          dayId: day.id,
          kind: "connector",
          tone: dayTone,
          dimmed,
          arrows: false,
          paths: connectors,
        })
    }
  }
  for (const stop of snapshot.pool) {
    markers.push({
      id: stop.id,
      kind: "pool",
      name: stop.name,
      dayId: POOL,
      position: { lat: stop.lat, lng: stop.lng },
      selected: stop.id === (dragPreview?.stopId ?? selectedStopId),
      hovered: stop.id === hoveredStopId,
      dimmed: focusedDayId !== null,
      ...peerFor(stop.id),
    })
  }
  if (preview) {
    markers.push({
      id: "map-preview",
      kind: "preview",
      name: preview.name,
      position: { lat: preview.lat, lng: preview.lng },
    })
  }
  return { markers: [...transitNodeMarkers(routes), ...markers], routes }
}
