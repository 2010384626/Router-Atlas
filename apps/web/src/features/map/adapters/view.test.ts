import { describe, expect, it } from "vitest"
import type { RouteSpec } from "./types"
import {
  fitPoints,
  interpolateRoutes,
  projectPoint,
  tracePath,
  unprojectPoint,
  visibleArea,
} from "./view"

const viewport = { width: 1440, height: 900, padding: { left: 396, top: 0, right: 0, bottom: 0 } }
const center = { lat: 30.67, lng: 104.06 }

describe("padded map view", () => {
  it("places the geographic center in the unobscured area", () => {
    expect(projectPoint(center, center, 15, viewport)).toEqual({ x: 918, y: 450 })
    const mobile = { width: 390, height: 844, padding: { top: 56, right: 0, left: 0, bottom: 439 } }
    expect(projectPoint(center, center, 15, mobile)).toEqual({ x: 195, y: 230.5 })
  })

  it("round trips mouse pixels and clips an oversized drawer", () => {
    const point = { x: 820, y: 210 }
    const p = unprojectPoint(point, center, 14, viewport)
    const projected = projectPoint(p, center, 14, viewport)
    expect(projected.x).toBeCloseTo(point.x, 6)
    expect(projected.y).toBeCloseTo(point.y, 6)
    const area = visibleArea({
      ...viewport,
      padding: { top: 2000, left: 2000, right: 0, bottom: 0 },
    })
    expect(area.right - area.left).toBeGreaterThan(0)
    expect(area.bottom - area.top).toBeGreaterThan(0)
  })

  it("fits multiple points with margin in both desktop and mobile views", () => {
    const points = [center, { lat: 30.78, lng: 104.18 }, { lat: 30.6, lng: 104.0 }]
    for (const view of [
      viewport,
      { width: 390, height: 844, padding: { left: 0, right: 0, top: 56, bottom: 439 } },
    ]) {
      const fit = fitPoints(points, view)
      expect(fit).not.toBeNull()
      if (!fit) continue
      const area = visibleArea(view)
      for (const p of points) {
        const pixel = projectPoint(p, fit.center, fit.zoom, view)
        expect(pixel.x).toBeGreaterThanOrEqual(area.left + 31.999)
        expect(pixel.x).toBeLessThanOrEqual(area.right - 31.999)
        expect(pixel.y).toBeGreaterThanOrEqual(area.top + 31.999)
        expect(pixel.y).toBeLessThanOrEqual(area.bottom - 31.999)
      }
    }
  })

  it("handles empty, duplicate and antimeridian bounds", () => {
    expect(fitPoints([], viewport)).toBeNull()
    expect(fitPoints([center, center], viewport)?.zoom).toBe(15)
    const fit = fitPoints(
      [
        { lat: 10, lng: 179.9 },
        { lat: 10, lng: -179.9 },
      ],
      viewport,
    )
    expect(fit?.zoom).toBeGreaterThan(10)
    expect(Math.abs(fit?.center.lng ?? 0)).toBeCloseTo(180)
  })
})

describe("route interpolation", () => {
  const tone = { fill: "fill", on: "on", edge: "edge" }
  const a: RouteSpec = {
    id: "day-a:preview",
    dayId: "day-a",
    kind: "schematic",
    tone,
    paths: [[center, { lat: 31, lng: 104 }]],
  }
  const b: RouteSpec = {
    id: "day-a:preview",
    dayId: "day-a",
    kind: "schematic",
    tone,
    paths: [
      [{ lat: 30, lng: 103 }, center, { lat: 31, lng: 105 }],
      [center, { lat: 32, lng: 103 }],
    ],
  }

  it("matches by id, resamples points and pads missing segments", () => {
    const middle = interpolateRoutes([a], [b], 0.5)
    expect(middle[0]?.paths).toHaveLength(2)
    expect(middle[0]?.paths[0]).toHaveLength(3)
    expect(
      middle
        .flatMap((route) => route.paths.flat())
        .every((p) => Number.isFinite(p.lat) && Number.isFinite(p.lng)),
    ).toBe(true)
    expect(interpolateRoutes([a], [b], 1)).toEqual([b])
    expect(interpolateRoutes([b], [a], 0.5)[0]?.paths).toHaveLength(2)
    expect(interpolateRoutes([b], [a], 1)).toEqual([a])
  })

  it("never interpolates road, mock or connector shapes", () => {
    for (const kind of ["road", "mock", "connector"] as const) {
      const road = { ...b, kind }
      expect(interpolateRoutes([a], [road], 0.5)).toEqual([road])
    }
  })

  it("handles a route appearing or disappearing without invalid points", () => {
    expect(interpolateRoutes([], [a], 0.5)[0]?.paths[0]).toHaveLength(2)
    expect(interpolateRoutes([a], [], 0.5)).toEqual([])
    expect(interpolateRoutes([a], [{ ...a, paths: [] }], 0.5)[0]?.paths[0]).toHaveLength(2)
    expect(interpolateRoutes([], [{ ...a, paths: [] }], 0.5)[0]?.paths).toEqual([])
  })
})

describe("drawing a new route segment", () => {
  it("follows the existing bends by distance instead of morphing the curve", () => {
    const path = [
      { lat: 0, lng: 0 },
      { lat: 0, lng: 1 },
      { lat: 0, lng: 4 },
    ]
    expect(tracePath(path, 0)).toEqual([path[0]])
    const halfway = tracePath(path, 0.5)
    expect(halfway.slice(0, -1)).toEqual(path.slice(0, 2))
    expect(halfway.at(-1)?.lng).toBeCloseTo(2, 8)
    expect(tracePath(path, 1)).toEqual(path)
  })

  it("keeps duplicate points and empty paths finite", () => {
    expect(tracePath([], 0.5)).toEqual([])
    expect(tracePath([center], 0.5)).toEqual([center])
    expect(tracePath([center, center], 0.5)).toEqual([center, center])
  })
})
