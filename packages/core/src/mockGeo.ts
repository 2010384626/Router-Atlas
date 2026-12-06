import { type FixturePlace, mockPlaces, mockRegions } from "./fixtures/places"
import { haversine } from "./geo"
import { API_LIMITS, truncateCodePoints } from "./schema"
import type { LatLng, Place } from "./types"

/** Structural cancellation keeps core independent of both DOM and Node types. */
export interface GeoCancellation {
  readonly aborted: boolean
}

export interface MockGeoOptions {
  signal?: GeoCancellation
}

export interface MockGeoClient {
  suggest(q: string, opts?: MockGeoOptions & { region?: string; near?: LatLng }): Promise<Place[]>
  reverse(point: LatLng, opts?: MockGeoOptions): Promise<Place>
  resolveBatch(
    lines: string[],
    region?: string,
    opts?: MockGeoOptions,
  ): Promise<{ line: string; candidates: Place[] }[]>
  regions(q: string, opts?: MockGeoOptions): Promise<{ name: string; lat: number; lng: number }[]>
}

function normalized(value: string) {
  return value.trim().toLowerCase()
}

function plainPlace({ region: _region, ...place }: FixturePlace): Place {
  return { ...place }
}

/** No timers, network, browser globals, or randomness. A microtask also permits immediate aborts. */
function result<T>(signal: GeoCancellation | undefined, compute: () => T): Promise<T> {
  return Promise.resolve().then(() => {
    if (signal?.aborted) {
      const error = new Error("Aborted")
      error.name = "AbortError"
      throw error
    }
    return compute()
  })
}

function matches(q: string, region?: string, near?: LatLng): Place[] {
  const needle = normalized(q)
  if (!needle) return []
  const city = normalized(region ?? "").replace(/市$/, "")
  const found = mockPlaces.filter(
    (place) =>
      (!city || place.region === city) &&
      (normalized(place.name).includes(needle) || normalized(place.address).includes(needle)),
  )
  // Exact names first; when nearby coordinates are provided, rank remaining matches by distance.
  found.sort((a, b) => {
    const exact = Number(normalized(b.name) === needle) - Number(normalized(a.name) === needle)
    return exact || (near ? haversine(near, a) - haversine(near, b) : 0)
  })
  return found.map(plainPlace)
}

export function createMockGeoClient(): MockGeoClient {
  return {
    suggest(q, opts = {}) {
      return result(opts.signal, () => matches(q, opts.region, opts.near).slice(0, 10))
    },
    reverse(point, opts = {}) {
      return result(opts.signal, () => {
        let closest: FixturePlace | undefined
        let distance = Number.POSITIVE_INFINITY
        for (const place of mockPlaces) {
          const next = haversine(point, place)
          if (next < distance) {
            distance = next
            closest = place
          }
        }
        if (closest && distance <= 1_000) return plainPlace(closest)
        // No invented POI far from fixtures. The UI localizes the empty name on display/add.
        const lat = Number(point.lat.toFixed(6))
        const lng = Number(point.lng.toFixed(6))
        return {
          id: `mock-point:${lat.toFixed(6)},${lng.toFixed(6)}`,
          name: "",
          address: "",
          lat,
          lng,
          source: "mock",
        }
      })
    },
    resolveBatch(lines, region, opts = {}) {
      return result(opts.signal, () =>
        lines
          .map((line) => truncateCodePoints(line.trim(), API_LIMITS.resolveLineMax))
          .filter(Boolean)
          .slice(0, API_LIMITS.resolveLinesMax)
          .map((line) => ({ line, candidates: matches(line, region).slice(0, 3) })),
      )
    },
    regions(q, opts = {}) {
      return result(opts.signal, () => {
        const needle = normalized(q).replace(/市$/, "")
        return mockRegions
          .filter((region) => region.name.includes(needle))
          .map((region) => ({
            ...region,
          }))
      })
    },
  }
}
