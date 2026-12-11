import type { Day, LatLng, TripSnapshot } from "@route-atlas/core"
import { arcPath } from "@route-atlas/core/geo"
import type { MapOverlays } from "./adapters/types"

/** Only committed, immediately adjacent days. An empty day breaks the chain. */
export function crossDayPaths(days: readonly Day[]): LatLng[][] {
  const paths: LatLng[][] = []
  for (let i = 1; i < days.length; i++) {
    const from = days[i - 1]?.stops.at(-1)
    const to = days[i]?.stops[0]
    if (from && to && (from.lat !== to.lat || from.lng !== to.lng)) paths.push(arcPath(from, to))
  }
  return paths
}

export function selectedWalkRing(
  trip: TripSnapshot,
  id: string | null,
  color: (dayColor: number | null) => string,
): MapOverlays["walkRingCenter"] {
  if (!id) return null
  const ring = ({ lat, lng }: LatLng, dayColor: number | null) => ({
    position: { lat, lng },
    radiusM: 500,
    color: color(dayColor),
  })
  for (const day of trip.days) {
    const stop = day.stops.find((s) => s.id === id)
    if (stop) return ring(stop, day.color)
  }
  const stop = trip.pool.find((s) => s.id === id)
  // An unscheduled place has no day tone; use its selected marker's brand color.
  return stop ? ring(stop, null) : null
}
