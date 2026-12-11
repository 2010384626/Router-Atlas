import { arcPath } from "@route-atlas/core/geo"
import { describe, expect, it } from "vitest"
import { day, pointA, pointB, pointC, stop, trip } from "@/features/route/testFixtures"
import { radiusPixels } from "./adapters/mockOverlays"
import { crossDayPaths, selectedWalkRing } from "./overlays"

describe("workbench overlay geometry", () => {
  it("only links the last and first places of immediate neighbors, in snapshot order", () => {
    const a = day("a", [pointA, pointB])
    const b = day("b", [pointC, pointA])
    const c = day("c", [pointB])
    expect(crossDayPaths([a, b, c])).toEqual([arcPath(pointB, pointC), arcPath(pointA, pointB)])
    expect(crossDayPaths([a, day("empty", []), c])).toEqual([])
    expect(crossDayPaths([a])).toEqual([])
    expect(crossDayPaths([])).toEqual([])
    expect(crossDayPaths([a, c])).toEqual([]) // No invented link between coincident endpoints.
  })

  it("follows the selected place and its current day without including stop metadata", () => {
    const snapshot = trip([{ ...day("a", [pointA]), color: 4 }])
    const pool = stop("u", pointB, "pool")
    snapshot.pool = [pool]
    const fill = (n: number | null) => (n === null ? "pool" : `day-${n}`)
    expect(selectedWalkRing(snapshot, "a-0", fill)).toEqual({
      position: pointA,
      radiusM: 500,
      color: "day-4",
    })
    expect(selectedWalkRing(snapshot, "u", fill)).toEqual({
      position: pointB,
      radiusM: 500,
      color: "pool",
    })
    expect(selectedWalkRing(snapshot, "deleted", fill)).toBeNull()
    expect(selectedWalkRing(snapshot, null, fill)).toBeNull()
  })

  it("uses ground metres rather than a fixed pixel circle", () => {
    const equator = radiusPixels(500, 0, 15)
    expect(equator).toBeCloseTo(104.78, 1)
    expect(radiusPixels(500, 60, 15)).toBeCloseTo(2 * equator, 8)
    expect(radiusPixels(500, -60, 14)).toBeCloseTo(equator, 8)
    expect(radiusPixels(500, 90, 14)).toBeLessThan(1000)
  })
})
