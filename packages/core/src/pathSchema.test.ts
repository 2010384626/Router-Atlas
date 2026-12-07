import { describe, expect, it } from "vitest"
import { API_LIMITS, PathBodySchema, PathLegSchema, PathResponseSchema } from "./schema"

const path = [
  { lat: 30.663519, lng: 104.053628 },
  { lat: 30.641741, lng: 104.049256 },
]
const road = {
  geometrySource: "road",
  source: "road",
  path,
  distanceM: 1234.5,
  durationS: 135,
  fetchedAt: 1000,
  expiresAt: 2000,
}
const unavailable = {
  geometrySource: "unavailable",
  source: "estimate",
  path: null,
  distanceM: 0,
  durationS: 0,
  reason: "no_route",
}

describe("M6 shared path contract", () => {
  it("accepts 2–41 ordered points and only the three supported modes", () => {
    for (const mode of ["driving", "walking", "bicycling"]) {
      for (const count of [2, 41])
        expect(PathBodySchema.safeParse({ mode, points: Array(count).fill(path[0]) }).success).toBe(
          true,
        )
    }
    for (const count of [0, 1, 42])
      expect(
        PathBodySchema.safeParse({ mode: "walking", points: Array(count).fill(path[0]) }).success,
      ).toBe(false)
    expect(PathBodySchema.safeParse({ mode: "transit", points: path }).success).toBe(false)
  })

  it("keeps road, mock and unavailable sources distinct", () => {
    expect(PathLegSchema.parse(road)).toEqual(road)
    expect(
      PathLegSchema.safeParse({ ...road, geometrySource: "mock", source: "estimate" }).success,
    ).toBe(true)
    for (const reason of ["quota", "no_route", "upstream"]) {
      for (const source of ["road", "estimate"])
        expect(PathLegSchema.safeParse({ ...unavailable, reason, source }).success).toBe(true)
    }
    for (const bad of [
      { ...road, source: "estimate" },
      { ...road, geometrySource: "mock" },
      { ...unavailable, path },
      { ...unavailable, reason: "private upstream message" },
    ])
      expect(PathLegSchema.safeParse(bad).success).toBe(false)
  })

  it.each(["distanceM", "durationS", "fetchedAt", "expiresAt"])(
    "rejects non-finite or negative %s",
    (field) => {
      for (const value of [-1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
        expect(PathLegSchema.safeParse({ ...road, [field]: value }).success).toBe(false)
      }
    },
  )

  it("requires increasing timestamps and bounded six-decimal GCJ-02 geometry", () => {
    expect(PathLegSchema.safeParse({ ...road, expiresAt: road.fetchedAt }).success).toBe(false)
    expect(PathLegSchema.safeParse({ ...road, expiresAt: road.fetchedAt - 1 }).success).toBe(false)
    for (const bad of [
      [],
      [path[0]],
      [{ lat: 91, lng: 104 }, path[1]],
      [{ lat: 30.1234567, lng: 104 }, path[1]],
      [{ lat: 30, lng: Number.NaN }, path[1]],
    ]) {
      expect(PathLegSchema.safeParse({ ...road, path: bad }).success).toBe(false)
    }
    expect(
      PathLegSchema.safeParse({
        ...road,
        path: Array(API_LIMITS.pathGeometryPointsMax).fill(path[0]),
      }).success,
    ).toBe(true)
    expect(
      PathLegSchema.safeParse({
        ...road,
        path: Array(API_LIMITS.pathGeometryPointsMax + 1).fill(path[0]),
      }).success,
    ).toBe(false)
  })

  it("retains mixed successful and unavailable items, up to forty directed legs", () => {
    expect(PathResponseSchema.parse({ legs: [road, unavailable] }).legs).toHaveLength(2)
    expect(PathResponseSchema.safeParse({ legs: Array(40).fill(unavailable) }).success).toBe(true)
    expect(PathResponseSchema.safeParse({ legs: Array(41).fill(unavailable) }).success).toBe(false)
    expect(PathResponseSchema.safeParse({ legs: [] }).success).toBe(false)
  })
})
