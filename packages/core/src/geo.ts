import type { LatLng, TravelMode } from "./types"

export const EARTH_RADIUS_M = 6_371_008.8
export const MAX_MERCATOR_LATITUDE = 85.0511287798066
const RAD = Math.PI / 180

export interface MercatorPoint {
  x: number
  y: number
}

export function haversine(a: LatLng, b: LatLng): number {
  const sinLat = Math.sin(((b.lat - a.lat) * RAD) / 2)
  const sinLng = Math.sin(((b.lng - a.lng) * RAD) / 2)
  const h = sinLat ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * sinLng ** 2
  return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(Math.max(0, Math.min(1, h))))
}

const ESTIMATE_PARAMETERS = {
  driving: { detour: 1.4, kmPerHour: 30 },
  walking: { detour: 1.25, kmPerHour: 4.8 },
  bicycling: { detour: 1.3, kmPerHour: 13 },
  transit: { detour: 1.35, kmPerHour: 22 },
} satisfies Record<TravelMode, { detour: number; kmPerHour: number }>

/** PLAN §7.3. Keep unrounded values until the service stores whole metres/seconds. */
export function estimateLeg(mode: TravelMode, from: LatLng, to: LatLng) {
  const { detour, kmPerHour } = ESTIMATE_PARAMETERS[mode]
  const distanceM = haversine(from, to) * detour
  return { distanceM, durationS: distanceM / (kmPerHour / 3.6) }
}

/** Normalized Web Mercator world, with y increasing southward. */
export function mercatorProject(p: LatLng): MercatorPoint {
  const lat = Math.max(-MAX_MERCATOR_LATITUDE, Math.min(MAX_MERCATOR_LATITUDE, p.lat))
  const sin = Math.sin(lat * RAD)
  return {
    x: (p.lng + 180) / 360,
    y: Math.max(0, Math.min(1, 0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI))),
  }
}

export function mercatorUnproject(p: MercatorPoint): LatLng {
  const y = Math.max(0, Math.min(1, p.y))
  return {
    lat: Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) / RAD,
    lng: ((((p.x * 360) % 360) + 360) % 360) - 180,
  }
}

/** The signed shortest horizontal offset in normalized world coordinates. */
export function mercatorDeltaX(from: number, to: number): number {
  const delta = to - from
  return delta - Math.round(delta)
}

function rounded(p: LatLng): LatLng {
  return { lat: Number(p.lat.toFixed(6)), lng: Number(p.lng.toFixed(6)) }
}

export function arcPath(
  a: LatLng,
  b: LatLng,
  opts: { bulge?: number; samples?: number } = {},
): LatLng[] {
  const start = mercatorProject(a)
  const end = mercatorProject(b)
  end.x = start.x + mercatorDeltaX(start.x, end.x)
  if (haversine(a, b) < 30) {
    return [rounded(mercatorUnproject(start)), rounded(mercatorUnproject(end))]
  }
  const samples = Number.isFinite(opts.samples) ? Math.max(2, Math.floor(opts.samples ?? 24)) : 24
  const bulge = Number.isFinite(opts.bulge) ? (opts.bulge ?? 0.12) : 0.12
  const dx = end.x - start.x
  const dy = end.y - start.y
  const control = {
    x: (start.x + end.x) / 2 - dy * bulge,
    y: (start.y + end.y) / 2 + dx * bulge,
  }
  return Array.from({ length: samples }, (_, i) => {
    const t = i / (samples - 1)
    const u = 1 - t
    return rounded(
      mercatorUnproject({
        x: u * u * start.x + 2 * u * t * control.x + t * t * end.x,
        y: u * u * start.y + 2 * u * t * control.y + t * t * end.y,
      }),
    )
  })
}
