import type { PathLeg } from "@route-atlas/core"
import { QueryClient } from "@tanstack/react-query"
import { afterEach, describe, expect, it } from "vitest"
import {
  dayFingerprint,
  deriveDayRoute,
  effectiveDay,
  endpointLinks,
  entryFresh,
  fallbackLeg,
  type PathCacheEntry,
  pathExpiresAt,
  pathKey,
  pathTtl,
  routeBounds,
  routeTarget,
} from "./model"
import { day, idleUi, pointA, pointB, pointC, road, trip } from "./testFixtures"

const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } })
afterEach(() => client.clear())
const options = {
  now: 1_000,
  preview: false,
  loading: false,
  offline: false,
  target: true,
  blocked: false,
  quota: false,
}
const save = (from: typeof pointA, to: typeof pointA, leg: PathLeg) =>
  client.setQueryData<PathCacheEntry>(pathKey("driving", from, to), { leg })

describe("directed route model", () => {
  it("isolates direction, mode and coordinates at six decimals, not stop identities", () => {
    expect(pathKey("driving", pointA, pointB)).not.toEqual(pathKey("driving", pointB, pointA))
    expect(pathKey("driving", pointA, pointB)).not.toEqual(pathKey("walking", pointA, pointB))
    expect(pathKey("driving", pointA, pointB)).not.toEqual(
      pathKey("driving", { ...pointA, lat: pointA.lat + 0.000001 }, pointB),
    )
    const current = day()
    const renamed = {
      ...current,
      stops: current.stops.map((s) => ({ ...s, name: "Changed", note: "Note" })),
    }
    expect(dayFingerprint("trip", current)).toBe(dayFingerprint("trip", renamed))
    expect(dayFingerprint("trip", current)).not.toBe(dayFingerprint("other", current))
    expect(dayFingerprint("trip", current)).not.toBe(
      dayFingerprint("trip", { ...current, stops: [...current.stops].reverse() }),
    )
  })

  it("chooses valid focus, then active, then first day", () => {
    const snapshot = trip([day(), day("two")])
    expect(routeTarget(snapshot, { activeDayId: "one", focusedDayId: "two" })?.id).toBe("two")
    expect(routeTarget(snapshot, { activeDayId: "two", focusedDayId: "deleted" })?.id).toBe("two")
    expect(routeTarget(snapshot, { activeDayId: "deleted", focusedDayId: null })?.id).toBe("one")
    expect(routeTarget(trip([]), idleUi)).toBeUndefined()
  })

  it("bounds freshness by both server expiresAt and the mode TTL", () => {
    const leg = road(pointA, pointB, 1_000)
    if (leg.geometrySource === "unavailable") throw new Error("Expected geometry")
    expect(pathExpiresAt({ ...leg, expiresAt: 2_000 }, "driving")).toBe(2_000)
    expect(pathExpiresAt({ ...leg, expiresAt: 100_000_000 }, "driving")).toBe(
      leg.fetchedAt + pathTtl("driving"),
    )
    expect(pathExpiresAt({ ...leg, expiresAt: 100_000_000 }, "transit")).toBe(
      leg.fetchedAt + 900_000,
    )
    expect(pathExpiresAt({ ...leg, expiresAt: 100_000_000 }, "walking")).toBe(
      leg.fetchedAt + 86_400_000,
    )
    expect(entryFresh({ leg }, "driving", leg.expiresAt)).toBe(false)
    expect(entryFresh({ leg: fallbackLeg("driving", pointA, pointB) }, "driving", 1)).toBe(false)
  })

  it("keeps geometry, per-leg numbers and totals together, preserving mixed schematic road numbers", () => {
    const first = road(pointA, pointB, 1_000, 85)
    const failure: PathLeg = {
      geometrySource: "unavailable",
      source: "road",
      path: null,
      distanceM: 33,
      durationS: 12,
      reason: "no_route",
    }
    save(pointA, pointB, first)
    save(pointB, pointC, failure)
    const state = deriveDayRoute(client, "trip", day(), options)
    expect(state.status).toBe("partial")
    expect(state.total).toEqual({ distanceM: 533, durationS: 97, estimate: false })
    expect(state.legs[0]?.leg).toBe(first)
    expect(state.reasons).toEqual(["no_route"])
    expect(state.canRetry).toBe(true)
  })

  it("retains matching expired geometry offline, but never for reversed pairs or another mode", () => {
    const old = road(pointA, pointB, 1_000)
    save(pointA, pointB, old)
    const current = day("one", [pointA, pointB])
    const state = deriveDayRoute(client, "trip", current, {
      ...options,
      now: 1_000_000,
      offline: true,
    })
    expect(state).toMatchObject({
      status: "stale",
      stale: true,
      offline: true,
      canRetry: false,
      total: { distanceM: 500, durationS: 60, estimate: true },
    })
    expect(state.legs[0]?.leg.path).toEqual(old.path)
    for (const changed of [
      { ...current, mode: "walking" as const },
      { ...current, stops: [...current.stops].reverse() },
    ]) {
      expect(
        deriveDayRoute(client, "trip", changed, { ...options, offline: true }).legs[0]?.leg
          .geometrySource,
      ).toBe("unavailable")
    }
  })

  it("marks the source and destination drag days as previews and keeps unrelated days cached", () => {
    const first = day()
    const second = day("two", [pointC])
    const snapshot = trip([first, second, day("three")])
    const ui = {
      ...idleUi,
      dragPreview: {
        stopId: "one-0",
        groups: {
          one: ["one-1", "one-2"],
          two: ["two-0", "one-0"],
          three: ["three-0", "three-1", "three-2"],
        },
      },
    }
    const source = effectiveDay(first, snapshot, ui)
    expect(source.preview).toBe(true)
    expect(source.day.stops.map((s) => s.id)).toEqual(["one-1", "one-2"])
    expect(effectiveDay(second, snapshot, ui).preview).toBe(true)
    expect(effectiveDay(day("three"), snapshot, ui).preview).toBe(false)
    save(pointB, pointC, road(pointB, pointC, 1_000))
    expect(deriveDayRoute(client, "trip", source.day, { ...options, preview: true }).status).toBe(
      "preview",
    )
    expect(
      deriveDayRoute(client, "trip", source.day, { ...options, preview: true }).legs[0]?.leg
        .geometrySource,
    ).toBe("unavailable")
  })

  it("adds only endpoint gaps above 10m; connections never alter route numbers or endpoints", () => {
    const from = { ...pointA, lat: pointA.lat + 0.0002 }
    const to = { ...pointB, lat: pointB.lat + 0.0002 }
    const leg = road(from, to, 1_000)
    expect(endpointLinks(pointA, pointB, leg)).toEqual([
      [pointA, from],
      [to, pointB],
    ])
    expect(endpointLinks(from, to, leg)).toEqual([])
    expect(endpointLinks({ ...from, lat: from.lat + 0.00001 }, to, leg)).toEqual([])
    save(pointA, pointB, leg)
    const current = day("one", [pointA, pointB])
    expect(deriveDayRoute(client, "trip", current, options)).toMatchObject({
      hasConnectors: true,
      total: { distanceM: 500, durationS: 60 },
    })
  })

  it("fits all matched loaded path bends, including a subset, without using changed coordinates", () => {
    const current = day()
    save(pointA, pointB, road(pointA, pointB, 1_000))
    const detour = road(pointB, pointC, 1_000)
    if (!detour.path) throw new Error("Expected path")
    detour.path[1] = { lat: 30.9, lng: 104.5 }
    save(pointB, pointC, detour)
    const state = deriveDayRoute(client, "trip", current, options)
    const routes = { days: { one: state } }
    expect(routeBounds(trip(), routes)).toContainEqual(detour.path[1])
    expect(
      routeBounds(trip([{ ...current, stops: current.stops.slice(1) }]), routes),
    ).toContainEqual(detour.path[1])
    const moved = { ...current, stops: current.stops.map((s) => ({ ...s, lat: s.lat + 0.1 })) }
    expect(routeBounds(trip([moved]), routes)).toEqual(moved.stops)
  })

  it("has no state for zero/one place and no fake travel or usable retry for coincident places", () => {
    for (const points of [[], [pointA]])
      expect(deriveDayRoute(client, "trip", day("one", points), options)).toMatchObject({
        status: "empty",
        canRetry: false,
        legs: [],
      })
    const coincident = deriveDayRoute(client, "trip", day("one", [pointA, pointA]), options)
    expect(coincident).toMatchObject({
      status: "schematic",
      canRetry: false,
      total: { distanceM: 0, durationS: 0 },
    })
    expect(coincident.legs[0]?.leg).toMatchObject({
      geometrySource: "unavailable",
      reason: "no_route",
      path: null,
    })
  })
})
