import { describe, expect, it } from "vitest"
import {
  arcPath,
  EARTH_RADIUS_M,
  haversine,
  MAX_MERCATOR_LATITUDE,
  mercatorDeltaX,
  mercatorProject,
  mercatorUnproject,
} from "./geo"

const a = { lat: 30.67, lng: 104.06 }
const b = { lat: 30.67, lng: 104.08 }

describe("haversine", () => {
  it("is symmetric, returns metres and handles coincident and antipodal points", () => {
    expect(haversine(a, a)).toBe(0)
    expect(haversine(a, b)).toBeCloseTo(haversine(b, a), 9)
    expect(haversine({ lat: 0, lng: 0 }, { lat: 0, lng: 1 })).toBeCloseTo(111_195.08, 2)
    expect(haversine({ lat: 0, lng: 0 }, { lat: 0, lng: 180 })).toBeCloseTo(
      Math.PI * EARTH_RADIUS_M,
      5,
    )
  })
})

describe("Web Mercator", () => {
  it("round trips coordinates without losing precision", () => {
    for (const p of [a, b, { lat: -60.123456, lng: -179.999999 }, { lat: 0, lng: 0 }]) {
      const roundTrip = mercatorUnproject(mercatorProject(p))
      expect(roundTrip.lat).toBeCloseTo(p.lat, 8)
      expect(roundTrip.lng).toBeCloseTo(p.lng, 8)
    }
    expect(mercatorProject({ lat: 0, lng: 0 })).toEqual({ x: 0.5, y: 0.5 })
  })

  it("clips polar latitudes and out-of-world y values", () => {
    expect(mercatorProject({ lat: 90, lng: 0 }).y).toBe(0)
    expect(mercatorProject({ lat: -90, lng: 0 }).y).toBe(1)
    expect(mercatorUnproject({ x: 0.5, y: -2 }).lat).toBeCloseTo(MAX_MERCATOR_LATITUDE, 8)
    expect(mercatorUnproject({ x: 0.5, y: 2 }).lat).toBeCloseTo(-MAX_MERCATOR_LATITUDE, 8)
    expect(mercatorUnproject({ x: 1.5, y: 0.5 }).lng).toBe(0)
  })

  it("takes the short way over the antimeridian", () => {
    expect(mercatorDeltaX(0.99, 0.01)).toBeCloseTo(0.02)
    expect(mercatorDeltaX(0.01, 0.99)).toBeCloseTo(-0.02)
  })
})

describe("arcPath", () => {
  it("samples 24 points, preserves endpoints and uses six decimal places", () => {
    const path = arcPath(a, b)
    expect(path).toHaveLength(24)
    expect(path[0]).toEqual(a)
    expect(path.at(-1)).toEqual(b)
    for (const p of path) {
      expect(Number(p.lat.toFixed(6))).toBe(p.lat)
      expect(Number(p.lng.toFixed(6))).toBe(p.lng)
    }
  })

  it("bends to the right; opposite journeys cannot overlap", () => {
    const out = arcPath(a, b)
    const back = arcPath(b, a)
    expect(out[12]?.lat).toBeLessThan(a.lat)
    expect(back[12]?.lat).toBeGreaterThan(a.lat)
    expect(arcPath(a, { lat: a.lat + 0.02, lng: a.lng })[12]?.lng).toBeGreaterThan(a.lng)
  })

  it("uses a straight line only below 30 metres, including coincident points", () => {
    const origin = { lat: 0, lng: 0 }
    const atDistance = (metres: number) => ({
      lat: 0,
      lng: (metres / EARTH_RADIUS_M) * (180 / Math.PI),
    })
    expect(arcPath(origin, origin)).toEqual([origin, origin])
    expect(arcPath(origin, atDistance(29.999))).toHaveLength(2)
    expect(arcPath(origin, atDistance(30.001))).toHaveLength(24)
  })

  it("supports sampling and bulge options without NaN at the boundaries", () => {
    expect(arcPath(a, b, { samples: 0 })).toHaveLength(2)
    expect(arcPath(a, b, { samples: 7.9 })).toHaveLength(7)
    expect(arcPath(a, b, { samples: Number.NaN })).toHaveLength(24)
    expect(arcPath(a, b, { bulge: 0 }).every((p) => p.lat === a.lat)).toBe(true)
    for (const p of arcPath({ lat: 90, lng: 0 }, { lat: -90, lng: 10 })) {
      expect(Number.isFinite(p.lng)).toBe(true)
      expect(Math.abs(p.lat)).toBeLessThanOrEqual(Number(MAX_MERCATOR_LATITUDE.toFixed(6)))
    }
  })

  it("keeps antimeridian arcs close to the endpoints", () => {
    const path = arcPath({ lat: 10, lng: 179.9 }, { lat: 10, lng: -179.9 })
    expect(path.every((p) => Math.abs(p.lng) >= 179.9)).toBe(true)
    expect(path.every((p) => p.lat <= 10 && p.lat > 9.9)).toBe(true)
  })
})
