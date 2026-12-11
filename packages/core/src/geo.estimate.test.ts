import { describe, expect, it } from "vitest"
import { estimateLeg, haversine } from "./geo"

const A = { lat: 30.663519, lng: 104.053628 }
const B = { lat: 30.641741, lng: 104.049256 }

describe("distance fallback (PLAN §7.3)", () => {
  it.each([
    ["driving", 1.4, 30],
    ["walking", 1.25, 4.8],
    ["bicycling", 1.3, 13],
    ["transit", 1.35, 22],
  ] as const)("estimates %s using its detour factor and speed", (mode, detour, speed) => {
    const estimate = estimateLeg(mode, A, B)
    expect(estimate.distanceM).toBeCloseTo(haversine(A, B) * detour, 8)
    expect(estimate.durationS).toBeCloseTo(estimate.distanceM / (speed / 3.6), 8)
    expect(estimateLeg(mode, B, A)).toEqual(estimate)
  })

  it("has zero length for a repeated point", () => {
    expect(estimateLeg("walking", A, A)).toEqual({ distanceM: 0, durationS: 0 })
  })
})
