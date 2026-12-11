import { setTimeout } from "node:timers/promises"
import type { LatLng, TransitStep, TravelMode } from "@route-atlas/core"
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

function segment(path: LatLng[], kmPerHour: number) {
  const distanceM = Math.round(
    path.slice(1).reduce((sum, point, i) => sum + haversine(path[i], point), 0),
  )
  return { path, distanceM, durationS: Math.round(distanceM / (kmPerHour / 3.6)) }
}

/** Deterministic bent paths, intentionally NOT a claim about the transport network. */
export function mockRoute(mode: TravelMode, from: LatLng, to: LatLng): RouteResult {
  const start = roundPoint(from)
  const end = roundPoint(to)
  const dx = end.lng - start.lng
  const dy = end.lat - start.lat
  // Reversing direction reverses the side of the dog-leg. Horizontal/vertical pairs still turn.
  const pointAt = (fraction: number, bend: number) =>
    roundPoint({
      lat: Math.max(-90, Math.min(90, start.lat + dy * fraction + dx * bend)),
      lng: Math.max(-180, Math.min(180, start.lng + dx * fraction - dy * bend)),
    })
  if (mode === "transit") {
    const board = pointAt(0.16, 0.04)
    const alight = pointAt(0.84, -0.04)
    const transitSteps: TransitStep[] = [
      { kind: "walk", ...segment([start, pointAt(0.08, 0.06), board], 4.8) },
      {
        kind: "ride",
        vehicle: "SUBWAY",
        title: "8号线",
        color: "#00847F",
        stationCount: 3,
        fromStation: "西门站",
        toStation: "东门站",
        ...segment([board, pointAt(0.38, 0.16), pointAt(0.65, 0.12), alight], 22),
      },
      { kind: "walk", ...segment([alight, pointAt(0.94, -0.06), end], 4.8) },
    ]
    return {
      path: transitSteps.flatMap((step) => step.path),
      distanceM: transitSteps.reduce((total, step) => total + step.distanceM, 0),
      durationS: transitSteps.reduce((total, step) => total + step.durationS, 0),
      transitSteps,
    }
  }
  const bend = { driving: 0.24, walking: 0.1, bicycling: -0.16 }[mode]
  const kmPerHour = { driving: 30, walking: 4.8, bicycling: 13 }[mode]
  return segment([start, pointAt(0.3, bend), pointAt(0.7, bend), end], kmPerHour)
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
