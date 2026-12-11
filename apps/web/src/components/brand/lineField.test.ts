import { describe, expect, it } from "vitest"
import { MARK, ORBIT_TRANSFORM, STAR_PATH } from "./geometry"
import { BAR_HEIGHT, GRIDS, levelAt, makeField, PWM } from "./lineField"

const rest = (cell: ReturnType<typeof makeField>["cells"][number]) =>
  levelAt(cell, null, null, null)

describe("the shared 64-unit master", () => {
  it("reconstructs all four curves of the approved upright star inside the tilted ellipse", () => {
    expect(ORBIT_TRANSFORM).toBe("rotate(-30 32 32)")
    expect(STAR_PATH).toBe(
      "M32 21.5 C32.6 28.2 35.8 31.4 42.5 32 C35.8 32.6 32.6 35.8 32 42.5 C31.4 35.8 28.2 32.6 21.5 32 C28.2 31.4 31.4 28.2 32 21.5 Z",
    )
  })
})

it.each(["poster", 88, 64, 44] as const)(
  "%s samples the orbit and all four narrow tips independently",
  (preset) => {
    const { cols, rows } = GRIDS[preset]
    const { cells, w, h } = makeField(preset)
    expect(cells).toHaveLength(cols * rows)
    expect(w * cols).toBeCloseTo(MARK.size)
    expect(h * rows).toBeCloseTo(MARK.size)
    const middle = (cells.length - 1) / 2
    expect(cells[middle]).toMatchObject({ x: 32, y: 32, orbit: 1, star: 1 })
    const tipX = Math.round(MARK.star.radius / w)
    const tipY = Math.round(MARK.star.radius / h)
    for (const sign of [1, -1]) {
      // These cells contain only a fraction of a tip. Sampling just the center of the coarse
      // cells would miss it; averaging the whole cell would round off the four-point cutout.
      const horizontal = cells[middle + sign * tipX]
      const vertical = cells[middle + sign * tipY * cols]
      for (const tip of [horizontal, vertical]) {
        expect(tip.star).toBeGreaterThan(0.2)
        expect(tip.orbit).toBeGreaterThan(0.5)
        expect(rest(tip)).toBeLessThan(rest({ ...tip, star: 0 }))
      }
      expect(horizontal.star).toBeGreaterThan(cells[middle + sign * tipX + cols].star)
      expect(vertical.star).toBeGreaterThan(cells[middle + sign * tipY * cols + 1].star)
      expect(cells[middle + sign * (tipX + 1)].star).toBe(0)
    }
    expect([...new Set(cells.map(rest))].sort()).toEqual([0, 1, 2, 3, 4, 5])
  },
)

it("only six separated PWM widths are possible, from the background hairline to the ice core", () => {
  const widths = PWM.map((p) => p.width)
  expect(widths).toHaveLength(6)
  expect(widths).toEqual([...new Set(widths)].sort((a, b) => a - b))
  expect(widths[0]).toBe(0.115)
  expect(widths.at(-1)).toBe(0.8)
  expect(PWM.at(-1)?.ink).toBe("#ECF7FF")
  expect(BAR_HEIGHT).toBeLessThan(1)
})

it("scan, spring lens and expanding ring independently change bar levels, never filling the cutout", () => {
  const { cells } = makeField("poster")
  const base = cells.map(rest)
  const lens = { x: 18, y: 26, strength: 1 }
  const pulse = { x: 18, y: 26, progress: 0.18 }
  const variations = [
    cells.map((c) => levelAt(c, 0.5, null, null)),
    cells.map((c) => levelAt(c, null, lens, null)),
    cells.map((c) => levelAt(c, null, null, pulse)),
    cells.map((c) => levelAt(c, null, null, { ...pulse, progress: 0.4 })),
  ]
  for (const frame of variations) {
    expect(frame).not.toEqual(base)
    expect(frame[(cells.length - 1) / 2]).toBe(0)
    expect(frame.every((level) => Number.isInteger(level) && level >= 0 && level <= 5)).toBe(true)
  }
  expect(variations[2]).not.toEqual(variations[3])
})
