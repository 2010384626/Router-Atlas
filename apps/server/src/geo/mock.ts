import { setTimeout } from "node:timers/promises"
import type { LatLng, TravelMode } from "@route-atlas/core"
import { estimateLeg, haversine } from "@route-atlas/core/geo"
import { createMockGeoClient } from "@route-atlas/core/mockGeo"
import {
  type GeoProvider,
  NoRoute,
  QuotaExceeded,
  type RouteResult,
  roundPoint,
  UpstreamError,
} from "./provider"
import type { RouteScheduler } from "./scheduler"

export interface MockRouteOptions {
  delayMs?: number
  /** Per-pair fault injection; never enables an HTTP debug endpoint. */
  fault?: (
    mode: TravelMode,
    from: LatLng,
    to: LatLng,
  ) => "quota" | "no_route" | "upstream" | undefined
  /** Tests can exercise the same queue without waiting for production QPS. */
  scheduler?: RouteScheduler
}

/** A deterministic bent polyline, intentionally NOT a claim about the road network. */
export function mockRoute(mode: TravelMode, from: LatLng, to: LatLng): RouteResult {
  const start = roundPoint(from)
  const end = roundPoint(to)
  const dx = end.lng - start.lng
  const dy = end.lat - start.lat
  const bend = { driving: 0.24, walking: 0.1, bicycling: -0.16 }[mode]
  // Reversing direction reverses the side of the dog-leg. Horizontal/vertical pairs still turn.
  const path = [
    start,
    roundPoint({ lat: start.lat + dy * 0.3 + dx * bend, lng: start.lng + dx * 0.3 - dy * bend }),
    roundPoint({ lat: start.lat + dy * 0.7 + dx * bend, lng: start.lng + dx * 0.7 - dy * bend }),
    end,
  ].map((p) => ({
    lat: Math.max(-90, Math.min(90, p.lat)),
    lng: Math.max(-180, Math.min(180, p.lng)),
  }))
  const distanceM = Math.round(
    path.slice(1).reduce((sum, point, i) => sum + haversine(path[i], point), 0),
  )
  const speed = { driving: 30, walking: 4.8, bicycling: 13 }[mode] / 3.6
  return { path, distanceM, durationS: Math.round(distanceM / speed) }
}

/** The shared fixtures contain 30 places each in Chengdu and Shanghai. */
export function createMockGeoProvider(options: MockRouteOptions = {}): GeoProvider {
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
    route: (mode, from, to, opts = {}) => {
      const task = async () => {
        opts.signal?.throwIfAborted()
        if (options.delayMs) await setTimeout(options.delayMs, undefined, { signal: opts.signal })
        const fault = options.fault?.(mode, from, to)
        if (fault === "quota") throw new QuotaExceeded()
        if (fault === "no_route") throw new NoRoute()
        if (fault === "upstream") throw new UpstreamError()
        return mockRoute(mode, from, to)
      }
      return options.scheduler ? options.scheduler.run(task, opts.signal) : task()
    },
  }
}
