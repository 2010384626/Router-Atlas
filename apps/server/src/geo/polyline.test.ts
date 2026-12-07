import { API_LIMITS } from "@route-atlas/core"
import { describe, expect, it, vi } from "vitest"
import { routePath, routePolyline } from "./fixtures/routes"
import { decodeTencentPolyline } from "./polyline"
import { UpstreamError } from "./provider"

describe("Tencent forward-differenced latitude/longitude", () => {
  it("decodes positive, negative and zero differences without mutating input or smoothing turns", () => {
    const frozen = Object.freeze([...routePolyline])
    expect(decodeTencentPolyline(frozen)).toEqual(routePath)
    expect(frozen).toEqual(routePolyline)
    expect(decodeTencentPolyline([50.243916, 127.496637, -345, -1828, 19867, -26154])).toEqual([
      { lat: 50.243916, lng: 127.496637 },
      { lat: 50.243571, lng: 127.494809 },
      { lat: 50.263438, lng: 127.468655 },
    ])
  })

  it("rounds only the final coordinates, preserving sub-microdegree accumulation", () => {
    expect(decodeTencentPolyline([30.0000004, 104.0000004, 0.4, 0.4, 0.4, 0.4])).toEqual([
      { lat: 30, lng: 104 },
      { lat: 30.000001, lng: 104.000001 },
      { lat: 30.000001, lng: 104.000001 },
    ])
    expect(decodeTencentPolyline([30, 104, 0, 0])).toEqual([
      { lat: 30, lng: 104 },
      { lat: 30, lng: 104 },
    ])
  })

  it.each([
    null,
    "encoded polyline",
    [],
    [30, 104],
    [30, 104, 1],
    [30, 104, "1", 1],
    [Number.NaN, 104, 1, 1],
    [30, Number.POSITIVE_INFINITY, 1, 1],
    [30, 104, 1, Number.NaN],
    [91, 104, 0, 0],
    [30, 181, 0, 0],
    [90, 180, 1, 0],
    [-90, -180, 0, -1],
  ])("rejects invalid input %#", (input) => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
    expect(() => decodeTencentPolyline(input)).toThrow(UpstreamError)
    warn.mockRestore()
  })

  it("accepts fifty thousand points without truncation, rejects any excess", () => {
    const encoded = Array(API_LIMITS.pathGeometryPointsMax * 2).fill(0)
    encoded[0] = 30
    encoded[1] = 104
    expect(decodeTencentPolyline(encoded)).toHaveLength(API_LIMITS.pathGeometryPointsMax)
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
    expect(() => decodeTencentPolyline([...encoded, 0, 0])).toThrow(UpstreamError)
    warn.mockRestore()
  })
})
