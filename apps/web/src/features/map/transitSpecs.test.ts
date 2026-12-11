import type { LatLng, PathLeg, TransitStep } from "@route-atlas/core"
import { QueryClient } from "@tanstack/react-query"
import { describe, expect, it } from "vitest"
import { deriveDayRoute, pathKey } from "@/features/route/model"
import { day, trip } from "@/features/route/testFixtures"
import { type MapSpecOptions, snapshotMapSpecs } from "./specs"

const point = (n: number): LatLng => ({ lat: 30 + n / 1000, lng: 104 + n / 1000 })
const walk = (...indices: number[]): TransitStep => ({
  kind: "walk",
  path: indices.map(point),
  distanceM: 100,
  durationS: 60,
})
const ride = (color: string | undefined, ...indices: number[]): TransitStep => ({
  kind: "ride",
  vehicle: "SUBWAY",
  title: "2",
  color,
  path: indices.map(point),
  distanceM: 500,
  durationS: 120,
})
const dayTone = { fill: "#1d9bf0", on: "#0f1222", edge: "#0b6fb8" }
const options: MapSpecOptions = {
  selectedStopId: null,
  hoveredStopId: null,
  focusedDayId: null,
  dragPreview: null,
  tone: () => dayTone,
  transitPalette: { land: "#f3f5f9", walk: "#474d66" },
  dayLabel: String,
}
function fixture(steps?: TransitStep[], source: "road" | "mock" = "road") {
  const current = day("one", [point(0), point(9)], "transit")
  const snapshot = trip([current, day("two", [point(16), point(18)])])
  const leg: PathLeg = {
    ...(source === "road"
      ? ({ geometrySource: "road", source: "road" } as const)
      : ({ geometrySource: "mock", source: "estimate" } as const)),
    path: steps?.flatMap((s) => s.path) ?? [point(1), point(8)],
    transitSteps: steps,
    distanceM: 1000,
    durationS: 240,
    fetchedAt: 10,
    expiresAt: 1_000,
  }
  const client = new QueryClient()
  client.setQueryData(pathKey("transit", point(0), point(9)), { leg })
  const state = deriveDayRoute(client, "trip", current, {
    now: 100,
    preview: false,
    loading: false,
    offline: false,
    target: true,
    blocked: false,
    quota: false,
  })
  client.clear()
  const draw = (overrides: Partial<MapSpecOptions> = {}) =>
    snapshotMapSpecs(snapshot, {
      ...options,
      dayRoutes: { targetDayId: "one", days: { one: state } },
      ...overrides,
    })
  return { leg, state, draw }
}

describe("transit map geometry", () => {
  it.each(["road", "mock"] as const)(
    "renders %s steps, not the aggregate or cross-platform gaps",
    (source) => {
      const steps = [walk(1, 2), ride("#004488", 3, 4, 5), walk(6, 8)]
      const { draw, leg } = fixture(steps, source)
      const { routes, markers } = draw()
      const strokes = routes.filter((r) => r.transitKind)
      expect(strokes.map((r) => [r.kind, r.transitKind, r.tone.fill, r.arrows])).toEqual([
        [source, "walk", options.transitPalette.walk, false],
        [source, "ride", "#004488", true],
        [source, "walk", options.transitPalette.walk, false],
      ])
      strokes.forEach((r, i) => {
        expect(r.paths).toHaveLength(1)
        expect(r.paths[0]).toBe(steps[i]?.path)
        expect(r.paths[0]).not.toBe(leg.path)
      })
      expect(new Set(strokes.map((r) => r.id)).size).toBe(3)
      expect(routes.find((r) => r.kind === "connector")).toMatchObject({
        arrows: false,
        paths: [
          [expect.objectContaining(point(0)), point(1)],
          [point(8), expect.objectContaining(point(9))],
        ],
      })
      expect(markers.filter((m) => m.kind === "transit-node").map((m) => m.position)).toEqual([
        point(3),
        point(5),
      ])
      expect(
        markers.filter((m) => m.kind === "stop" && m.dayId === "one").map((m) => m.position),
      ).toEqual([point(0), point(9)])
    },
  )

  it("re-evaluates official colour against this theme's land; handles missing and invalid colour", () => {
    const { draw } = fixture([
      ride("#f3f5f9", 0, 2),
      ride("#004488", 2, 4),
      ride(undefined, 4, 6),
      ride("invalid", 6, 9),
    ])
    const light = draw()
    const dark = draw({ transitPalette: { land: "#12151f", walk: "#b3b9cf" } })
    const colors = (result: typeof light) =>
      result.routes.filter((r) => r.transitKind).map((r) => r.tone.fill)
    expect(colors(light)).toEqual([dayTone.fill, "#004488", dayTone.fill, dayTone.fill])
    expect(colors(dark)).toEqual(["#f3f5f9", dayTone.fill, dayTone.fill, dayTone.fill])
    expect(light.markers.filter((m) => m.kind === "transit-node").map((m) => m.position)).toEqual([
      point(2),
      point(4),
      point(6),
    ])
    expect(light.markers[0]?.kind).toBe("transit-node")
  })

  it("dims inactive and stale steps/nodes, and removes them during preview and on mismatch", () => {
    const { state, draw } = fixture([walk(0, 2), ride("#004488", 3, 5), walk(6, 9)])
    const otherDay = draw({ dayRoutes: { targetDayId: "two", days: { one: state } } })
    const first = state.legs[0]
    if (!first) throw new Error("Missing leg")
    first.stale = true
    for (const view of [otherDay, draw()]) {
      const steps = view.routes.filter((r) => r.transitKind)
      expect(steps).toHaveLength(3)
      expect(steps.every((r) => r.dimmed && !r.arrows)).toBe(true)
      const nodes = view.markers.filter((m) => m.kind === "transit-node")
      expect(nodes).toHaveLength(2)
      expect(nodes.every((m) => m.dimmed)).toBe(true)
    }
    const preview = draw({ optimizePreview: { dayId: "one", order: ["one-1", "one-0"] } })
    state.mode = "driving"
    for (const view of [preview, draw()]) {
      expect(view.routes.every((r) => r.kind === "schematic" && !r.arrows)).toBe(true)
      expect(view.markers.some((m) => m.kind === "transit-node")).toBe(false)
    }
  })

  it("keeps direct walk geometry, but never styles a step-less aggregate as a usable transit path", () => {
    const direct = fixture([walk(0, 4, 9)]).draw()
    expect(direct.routes.filter((r) => r.dayId === "one")).toMatchObject([
      { kind: "road", transitKind: "walk", arrows: false },
    ])
    expect(direct.markers.some((m) => m.kind === "transit-node")).toBe(false)
    const { draw, leg } = fixture()
    const incomplete = draw().routes.filter((r) => r.dayId === "one")
    expect(incomplete).toMatchObject([{ kind: "schematic", arrows: false }])
    expect(incomplete[0]?.paths[0]).not.toBe(leg.path)
  })
})
