import type { TripSnapshot } from "@route-atlas/core"

/** A disposable schematic only: no document, names, notes, road geometry, tokens or permissions. */
export interface TripPreview {
  days: { id: string; color: number; stops: { id: string; lat: number; lng: number }[] }[]
}

const key = (id: string) => `ra.trip-preview.v1.${id}`

export function toTripPreview(snapshot: TripSnapshot): TripPreview {
  return {
    days: snapshot.days.map(({ id, color, stops }) => ({
      id,
      color,
      stops: stops.map(({ id, lat, lng }) => ({ id, lat, lng })),
    })),
  }
}

export function saveTripPreview(id: string, snapshot: TripSnapshot) {
  try {
    localStorage.setItem(key(id), JSON.stringify(toTripPreview(snapshot)))
  } catch {
    // Storage restrictions/quota must never block editing or leaving the trip.
  }
}

export function readTripPreview(id: string): TripPreview | null {
  try {
    const raw = localStorage.getItem(key(id))
    if (!raw || raw.length > 64_000) return null
    const preview: unknown = JSON.parse(raw)
    if (
      !preview ||
      typeof preview !== "object" ||
      !("days" in preview) ||
      !Array.isArray(preview.days) ||
      preview.days.length > 30
    )
      return null
    let total = 0
    for (const day of preview.days) {
      if (
        !day ||
        typeof day.id !== "string" ||
        !Number.isInteger(day.color) ||
        day.color < 0 ||
        day.color > 7 ||
        !Array.isArray(day.stops) ||
        day.stops.length > 40
      )
        return null
      total += day.stops.length
      for (const stop of day.stops) {
        if (
          !stop ||
          typeof stop.id !== "string" ||
          !Number.isFinite(stop.lat) ||
          !Number.isFinite(stop.lng) ||
          Math.abs(stop.lat) > 90 ||
          Math.abs(stop.lng) > 180
        )
          return null
      }
    }
    return total > 300 ? null : (preview as TripPreview)
  } catch {
    return null
  }
}
