import { estimateLeg } from "@route-atlas/core/geo"
import { createMockGeoClient } from "@route-atlas/core/mockGeo"
import type { GeoProvider } from "./provider"

/** The shared fixtures contain 30 places each in Chengdu and Shanghai. */
export function createMockGeoProvider(): GeoProvider {
  const mock = createMockGeoClient()
  return {
    kind: "mock",
    suggest: (q, opts) => mock.suggest(q, opts),
    reverse: (point) => mock.reverse(point),
    regions: (q) => mock.regions(q),
    matrix: async (mode, from, to) =>
      from.map((start) =>
        to.map((end) => {
          const cell = estimateLeg(mode, start, end)
          return { distanceM: Math.round(cell.distanceM), durationS: Math.round(cell.durationS) }
        }),
      ),
  }
}
