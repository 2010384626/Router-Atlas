import type { LatLng } from "@route-atlas/core"

const PI = Math.PI
const A = 6378245
const EE = 0.006693421622965943

/** Browser geolocation is WGS-84. Convert at the input boundary, never inside the document. */
export function browserPositionToGcj02(latitude: number, longitude: number): LatLng {
  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    Math.abs(latitude) > 90 ||
    Math.abs(longitude) > 180
  )
    throw new RangeError("Invalid browser coordinates")
  let lat = latitude
  let lng = longitude
  // Outside the mainland transform's bounds, preserve WGS-84.
  if (longitude >= 72.004 && longitude <= 137.8347 && latitude >= 0.8293 && latitude <= 55.8271) {
    const x = longitude - 105
    const y = latitude - 35
    const waves = ((20 * Math.sin(6 * x * PI) + 20 * Math.sin(2 * x * PI)) * 2) / 3
    let dLat =
      -100 + 2 * x + 3 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x)) + waves
    dLat += ((20 * Math.sin(y * PI) + 40 * Math.sin((y * PI) / 3)) * 2) / 3
    dLat += ((160 * Math.sin((y * PI) / 12) + 320 * Math.sin((y * PI) / 30)) * 2) / 3
    let dLng = 300 + x + 2 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x)) + waves
    dLng += ((20 * Math.sin(x * PI) + 40 * Math.sin((x * PI) / 3)) * 2) / 3
    dLng += ((150 * Math.sin((x * PI) / 12) + 300 * Math.sin((x * PI) / 30)) * 2) / 3
    const rad = (latitude * PI) / 180
    const magic = 1 - EE * Math.sin(rad) ** 2
    const sqrt = Math.sqrt(magic)
    lat += (dLat * 180) / (((A * (1 - EE)) / (magic * sqrt)) * PI)
    lng += (dLng * 180) / ((A / sqrt) * Math.cos(rad) * PI)
  }
  return { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) }
}
