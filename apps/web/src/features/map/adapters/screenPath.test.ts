import { describe, expect, it } from "vitest"
import { screenPath } from "./screenPath"

describe("subpixel display-only path simplification", () => {
  it("bounds pathological zigzag work by retaining the unmodified complete geometry", () => {
    const zigzag = Array.from({ length: 3000 }, (_, index) => ({ x: index, y: index % 2 }))
    expect(screenPath(zigzag)).toBe(zigzag)
  })

  it("reduces dense straight segments while preserving exact endpoints and corners", () => {
    const original = Array.from({ length: 1000 }, (_, i) => ({ x: i / 10, y: 0 }))
    const points = [...original, { x: 99.9, y: 50 }, { x: 200, y: 50 }]
    expect(screenPath(points)).toEqual([points[0], points[999], points[1000], points[1001]])
    expect(original).toHaveLength(1000)
    expect(screenPath(points, 0)).toBe(points)
  })

  it("retains turns and keeps every source point within the configured quarter-pixel error", () => {
    const source = Array.from({ length: 2000 }, (_, i) => ({ x: i / 10, y: Math.sin(i / 80) * 8 }))
    const rendered = screenPath(source)
    expect(rendered.length).toBeLessThan(200)
    expect(rendered[0]).toBe(source[0])
    expect(rendered.at(-1)).toBe(source.at(-1))
    for (const p of source) {
      const error = Math.min(
        ...rendered.slice(1).map((b, i) => {
          const a = rendered[i] ?? b
          const dx = b.x - a.x
          const dy = b.y - a.y
          const ratio = Math.max(
            0,
            Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy)),
          )
          return Math.hypot(p.x - a.x - ratio * dx, p.y - a.y - ratio * dy)
        }),
      )
      expect(error).toBeLessThanOrEqual(0.2500001)
    }
    const zigzag = [
      { x: 0, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 0 },
    ]
    expect(screenPath(zigzag)).toEqual(zigzag)
  })
})
