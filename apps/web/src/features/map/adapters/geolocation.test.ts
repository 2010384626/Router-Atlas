import { describe, expect, it } from "vitest"
import { browserPositionToGcj02 } from "./geolocation"

describe("browserPositionToGcj02", () => {
  it("converts WGS-84 once at the boundary and rounds to six decimals", () => {
    expect(browserPositionToGcj02(39.908823, 116.39747)).toEqual({
      lat: 39.910226,
      lng: 116.403714,
    })
    expect(browserPositionToGcj02(31.2304, 121.4737)).toEqual({ lat: 31.228458, lng: 121.478223 })
  })
  it("preserves coordinates outside the transform bounds", () => {
    expect(browserPositionToGcj02(48.8566137, 2.3522219)).toEqual({ lat: 48.856614, lng: 2.352222 })
    expect(browserPositionToGcj02(-33.8, 151.2)).toEqual({ lat: -33.8, lng: 151.2 })
  })
  it("rejects invalid browser coordinates", () => {
    for (const [lat, lng] of [
      [Number.NaN, 1],
      [30, Number.POSITIVE_INFINITY],
      [91, 0],
      [0, 181],
    ]) {
      expect(() => browserPositionToGcj02(lat as number, lng as number)).toThrow(RangeError)
    }
  })
})
