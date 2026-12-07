import { type Place, POOL, type Stop, type TripSnapshot } from "@route-atlas/core"
import { arcPath } from "@route-atlas/core/geo"
import type { PeerMaps } from "@/features/itinerary/types"
import type { DragPreview } from "@/features/trip/uiStore"
import type { DayTone, MarkerSpec, RouteSpec } from "./adapters/types"

export function allStops(snapshot: TripSnapshot): Stop[] {
  return [...snapshot.days.flatMap((day) => day.stops), ...snapshot.pool]
}

export interface MapSpecOptions {
  selectedStopId: string | null
  focusedDayId: string | null
  hoveredStopId: string | null
  dragPreview: DragPreview | null
  preview?: Place | null
  peers?: PeerMaps
  tone: (color: number) => DayTone
  dayLabel: (index: number) => string
  peerLabel?: (name: string, dragging: boolean) => string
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
  for (const [dayIndex, day] of snapshot.days.entries()) {
    const dayTone = tone(day.color)
    const dimmed = focusedDayId !== null && focusedDayId !== day.id
    // Marker membership and colour stay committed until drop; only the paths use the preview.
    for (const [index, stop] of day.stops.entries()) {
      markers.push({
        id: stop.id,
        kind: "stop",
        name: stop.name,
        dayId: day.id,
        position: { lat: stop.lat, lng: stop.lng },
        label: String(index + 1),
        tone: dayTone,
        dayTag: snapshot.days.length >= 2 && index === 0 ? dayLabel(dayIndex + 1) : undefined,
        selected: stop.id === (dragPreview?.stopId ?? selectedStopId),
        hovered: stop.id === hoveredStopId,
        dimmed,
        ...peerFor(stop.id),
      })
    }
    const ordered = dragPreview?.groups[day.id]
    const routeStops = ordered
      ? ordered.map((id) => stops.get(id)).filter((stop): stop is Stop => stop !== undefined)
      : day.stops
    if (routeStops.length >= 2) {
      routes.push({
        id: day.id,
        tone: dayTone,
        dimmed,
        arrows: day.id === focusedDayId,
        paths: routeStops.slice(1).map((stop, index) => arcPath(routeStops[index] ?? stop, stop)),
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
  return { markers, routes }
}
