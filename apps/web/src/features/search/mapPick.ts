import type { LatLng, Place } from "@route-atlas/core"
import type { MapEvents } from "@/features/map/adapters/types"
import type { GeoClient } from "./GeoClient"
import { isGeoQuota } from "./searchUtils"

export interface MapPickState {
  place: Place
  resolving: boolean
  error?: "quota" | "error"
}

export function mapPoint(point: LatLng): Place {
  const lat = Number(point.lat.toFixed(6))
  const lng = Number(point.lng.toFixed(6))
  return { id: `map:${lat},${lng}`, name: "", address: "", lat, lng, source: "map" }
}

/** A POI click is free; a bare coordinate remains addable if reverse geocoding fails. */
export function resolveMapPick(
  client: GeoClient,
  event: MapEvents["click"],
  onState: (state: MapPickState) => void,
): () => void {
  const controller = new AbortController()
  const fallback = mapPoint(event.poi?.latLng ?? event.latLng)
  if (event.poi) {
    onState({ place: { ...fallback, name: event.poi.name }, resolving: false })
  } else {
    onState({ place: fallback, resolving: true })
    Promise.resolve()
      .then(() => {
        if (controller.signal.aborted) return fallback
        return client.reverse(event.latLng, { signal: controller.signal })
      })
      .then((place) => {
        if (!controller.signal.aborted) onState({ place, resolving: false })
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          onState({
            place: fallback,
            resolving: false,
            error: isGeoQuota(error) ? "quota" : "error",
          })
      })
  }
  return () => controller.abort()
}
