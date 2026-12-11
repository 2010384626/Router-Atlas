import { describe, expect, it } from "vitest"
import { chipTextColor, contrastRatio } from "./transitColor"

describe("transit line colors", () => {
  it("compares sRGB luminance rather than RGB distance", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBe(21)
    expect(contrastRatio("#FFFFFF", "#ffffff")).toBe(1)
    expect(contrastRatio("#00847F", "#f3f5f9")).toBeGreaterThanOrEqual(3)
    expect(contrastRatio("#00847F", "#12151f")).toBeGreaterThanOrEqual(3)
    expect(contrastRatio("#ffffff", "#f3f5f9")).toBeLessThan(3)
    expect(contrastRatio("url(test)", "#ffffff")).toBe(0)
  })

  it("chooses a readable fixed ink, falling back if neither reaches AA", () => {
    expect(chipTextColor("#ffffff")).toBe("var(--day-0-on)")
    expect(chipTextColor("#001337")).toBe("var(--day-2-on)")
    expect(chipTextColor("#777777")).toBeUndefined()
    for (const value of [undefined, "", "url(test)", "#fff9"])
      expect(chipTextColor(value)).toBeUndefined()
  })
})
