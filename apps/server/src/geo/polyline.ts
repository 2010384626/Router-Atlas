import { API_LIMITS, type LatLng } from "@route-atlas/core"
import { roundPoint, UpstreamError } from "./provider"

/** Tencent's array is forward-differenced latitude/longitude, not an encoded string. */
export function decodeTencentPolyline(
  polyline: unknown,
  remainingPoints: number = API_LIMITS.pathGeometryPointsMax,
): LatLng[] {
  if (
    !Array.isArray(polyline) ||
    polyline.length < 4 ||
    polyline.length % 2 !== 0 ||
    !Number.isSafeInteger(remainingPoints) ||
    polyline.length > Math.min(remainingPoints, API_LIMITS.pathGeometryPointsMax) * 2
  ) {
    console.warn("[geo] Invalid route geometry size")
    throw new UpstreamError()
  }
  // Never round intermediate values or mutate the response; both lose small turns/endpoints.
  let lat = 0
  let lng = 0
  const result: LatLng[] = []
  for (let index = 0; index < polyline.length; index += 2) {
    const y: unknown = polyline[index]
    const x: unknown = polyline[index + 1]
    if (typeof y !== "number" || typeof x !== "number" || !Number.isFinite(y + x)) {
      throw new UpstreamError()
    }
    lat = index === 0 ? y : lat + y / 1_000_000
    lng = index === 0 ? x : lng + x / 1_000_000
    if (!Number.isFinite(lat + lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      throw new UpstreamError()
    }
    result.push(roundPoint({ lat, lng }))
  }
  return result
}
