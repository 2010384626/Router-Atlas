import { describe, expect, it, vi } from "vitest"
import type { MapAdapter, RouteSpec } from "./adapters/types"
import { RoutePresentation } from "./routePresentation"

const route: RouteSpec = {
  id: "day:preview",
  dayId: "day",
  kind: "schematic",
  tone: { fill: "fill", edge: "edge", on: "on" },
  paths: [
    [
      { lat: 30, lng: 104 },
      { lat: 31, lng: 105 },
    ],
  ],
}

function fixture() {
  const setRoutes = vi.fn()
  const animateRoutesTo = vi.fn().mockResolvedValue(undefined)
  const adapter = { setRoutes, animateRoutesTo } as unknown as MapAdapter
  let now = 0
  return {
    setRoutes,
    animateRoutesTo,
    presentation: new RoutePresentation(adapter, () => now),
    tick: (n: number) => {
      now = n
    },
  }
}

describe("order preview presentation", () => {
  it("does not serialize detailed road geometry on incidental renders", () => {
    const f = fixture()
    const road: RouteSpec = {
      ...route,
      kind: "road",
      paths: [Array.from({ length: 10_000 }, (_, i) => ({ lat: 30 + i / 1_000_000, lng: 104 }))],
    }
    const options = { preview: null, reduced: true, oldPreview: () => [] }
    f.presentation.update([road], options)
    const stringify = vi.spyOn(JSON, "stringify")
    f.presentation.update([{ ...road, paths: [...road.paths] }], options)
    const calls = stringify.mock.calls.length
    stringify.mockRestore()
    expect(calls).toBe(0)
    expect(f.setRoutes).toHaveBeenCalledTimes(1)
  })

  it("begins with old schematic order; incidental renders do not restart the 700ms animation", () => {
    const f = fixture()
    const preview = {}
    const old = {
      ...route,
      paths: [
        [
          { lat: 30, lng: 104 },
          { lat: 32, lng: 105 },
        ],
      ],
    }
    const options = { preview, reduced: false, oldPreview: () => [old] }
    f.presentation.update([route], options)
    expect(f.setRoutes).toHaveBeenCalledExactlyOnceWith([old])
    expect(f.animateRoutesTo).toHaveBeenCalledExactlyOnceWith([route], { duration: 700 })
    f.tick(300)
    f.presentation.update(structuredClone([route]), options)
    expect(f.animateRoutesTo).toHaveBeenCalledTimes(1)
    const themed = { ...route, tone: { ...route.tone, edge: "night" } }
    f.presentation.update([themed], options)
    expect(f.animateRoutesTo).toHaveBeenLastCalledWith([themed], { duration: 400 })
    expect(f.setRoutes).toHaveBeenCalledTimes(1)
  })

  it("restores the latest state immediately on cancellation, and reduces motion to a switch", () => {
    const f = fixture()
    f.presentation.update([route], { preview: {}, reduced: false, oldPreview: () => [route] })
    const road: RouteSpec = { ...route, id: "day:a:b:road", kind: "road" }
    f.presentation.update([road], { preview: null, reduced: false, oldPreview: () => [] })
    expect(f.setRoutes).toHaveBeenLastCalledWith([road], { revealLastSegment: undefined })
    f.presentation.update([route], { preview: {}, reduced: true, oldPreview: () => [] })
    expect(f.setRoutes).toHaveBeenLastCalledWith([route], { revealLastSegment: undefined })
    expect(f.animateRoutesTo).toHaveBeenCalledTimes(1)
  })

  it("passes a dayId for first and appended segment growth", () => {
    const f = fixture()
    f.presentation.update([route], {
      preview: null,
      reduced: false,
      oldPreview: () => [],
      revealLastSegment: "day",
    })
    expect(f.setRoutes).toHaveBeenCalledExactlyOnceWith([route], { revealLastSegment: "day" })
  })
})
