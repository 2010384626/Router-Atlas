import { addDay, addStop, createTripDoc, POOL, toSnapshot } from "@route-atlas/core"
import { QueryClient } from "@tanstack/react-query"
import { describe, expect, it } from "vitest"
import { deriveDayRoute, type PathCacheEntry, pathKey } from "@/features/route/model"
import { day, pointA, pointB, pointC, road, trip } from "@/features/route/testFixtures"
import { type MapSpecOptions, snapshotMapSpecs } from "./specs"

const options: MapSpecOptions = {
  selectedStopId: null,
  hoveredStopId: null,
  focusedDayId: null,
  dragPreview: null,
  tone: (color) => ({ fill: `fill-${color}`, on: "on", edge: "edge" }),
  transitPalette: { land: "#f3f5f9", walk: "#474d66" },
  dayLabel: (n) => `Day ${n}`,
}

function fixture() {
  const doc = createTripDoc({
    title: "Test",
    regionName: "City",
    regionLat: 30.67,
    regionLng: 104.06,
  })
  const first = toSnapshot(doc).days[0]?.id ?? ""
  const a = addStop(
    doc,
    { name: "A", address: "A", lat: 30.67, lng: 104.06 },
    { dayId: first },
    "local",
  )
  const b = addStop(
    doc,
    { name: "B", address: "B", lat: 30.68, lng: 104.08 },
    { dayId: first },
    "local",
  )
  const pool = addStop(
    doc,
    { name: "Pool", address: "Pool", lat: 30.69, lng: 104.07 },
    { dayId: POOL },
    "local",
  )
  return { doc, first, a, b, pool }
}

describe("M6 road specs", () => {
  function loaded() {
    const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } })
    const current = day()
    client.setQueryData<PathCacheEntry>(pathKey("driving", pointA, pointB), {
      leg: road(pointA, pointB, 1_000),
    })
    client.setQueryData<PathCacheEntry>(pathKey("driving", pointB, pointC), {
      leg: road(pointB, pointC, 1_000),
    })
    const state = deriveDayRoute(client, "trip", current, {
      now: 1_000,
      preview: false,
      loading: false,
      offline: false,
      target: true,
      blocked: false,
      quota: false,
    })
    client.clear()
    return { snapshot: trip([current, day("two", [pointC, pointA])]), state }
  }

  it("keeps active day arrows without focus, dims only other routes and uses shared totals in tags", () => {
    const { snapshot, state } = loaded()
    const specs = snapshotMapSpecs(snapshot, {
      ...options,
      dayRoutes: { days: { one: state }, targetDayId: "one" },
      showDistance: true,
      dayDistanceLabel: (label, total) => `${label}: ${total.distanceM}`,
    })
    expect(
      specs.routes
        .filter((route) => route.dayId === "one")
        .every((route) => route.kind === "road" && route.arrows && !route.dimmed),
    ).toBe(true)
    expect(
      specs.routes
        .filter((route) => route.dayId === "two")
        .every((route) => route.kind === "schematic" && !route.arrows && route.dimmed),
    ).toBe(true)
    expect(specs.markers.every((marker) => !marker.dimmed)).toBe(true)
    expect(specs.markers[0]?.dayTag).toBe("Day 1: 1000")
    expect(specs.routes[0]?.paths[0]).toBe(state.legs[0]?.leg.path)
  })

  it("refuses outdated order, coordinates and mode even if handed a late route state", () => {
    const { snapshot, state } = loaded()
    const current = snapshot.days[0]
    if (!current) throw new Error("Missing day")
    const changedDays = [
      { ...current, stops: [...current.stops].reverse() },
      { ...current, mode: "walking" as const },
      { ...current, stops: current.stops.map((stop) => ({ ...stop, lat: stop.lat + 0.01 })) },
    ]
    for (const changed of changedDays) {
      const specs = snapshotMapSpecs(trip([changed]), {
        ...options,
        dayRoutes: { days: { one: state }, targetDayId: "one" },
      })
      expect(specs.routes.every((route) => route.kind === "schematic" && !route.arrows)).toBe(true)
    }
  })

  it("uses separated neutral connectors without pulling road ends to markers or drawing stale arrows", () => {
    const { snapshot, state } = loaded()
    const first = state.legs[0]
    if (!first?.leg.path) throw new Error("Missing road")
    const shifted = { lat: pointA.lat + 0.001, lng: pointA.lng }
    first.leg.path[0] = shifted
    first.stale = true
    const specs = snapshotMapSpecs(snapshot, {
      ...options,
      dayRoutes: { days: { one: state }, targetDayId: "one" },
    })
    expect(specs.markers[0]?.position).toEqual(pointA)
    expect(specs.routes[0]).toMatchObject({ kind: "road", dimmed: true, arrows: false })
    expect(specs.routes[0]?.paths[0]?.[0]).toEqual(shifted)
    expect(specs.routes[1]).toMatchObject({
      kind: "connector",
      dayId: "one",
      arrows: false,
      paths: [[expect.objectContaining(pointA), shifted]],
    })
  })

  it("can defer optimization marker numbers until 300ms while immediately showing only schematic preview", () => {
    const { snapshot, state } = loaded()
    const input = {
      ...options,
      optimizePreview: { dayId: "one", order: ["one-2", "one-1", "one-0"] },
      dayRoutes: { days: { one: state }, targetDayId: "one" },
    }
    const oldNumbers = snapshotMapSpecs(snapshot, { ...input, previewNumbers: false })
    const newNumbers = snapshotMapSpecs(snapshot, { ...input, previewNumbers: true })
    expect(oldNumbers.markers.find((marker) => marker.id === "one-0")?.label).toBe("1")
    expect(newNumbers.markers.find((marker) => marker.id === "one-0")?.label).toBe("3")
    expect(oldNumbers.routes).toEqual(newNumbers.routes)
    expect(oldNumbers.routes.every((route) => route.kind === "schematic" && !route.arrows)).toBe(
      true,
    )
  })
})

describe("snapshot map specs", () => {
  it("numbers stops in each day and leaves pool markers unnumbered and unconnected", () => {
    const { doc, a, b, pool } = fixture()
    const specs = snapshotMapSpecs(toSnapshot(doc), options)
    expect(specs.markers.map((marker) => [marker.id, marker.label])).toEqual([
      [a, "1"],
      [b, "2"],
      [pool, undefined],
    ])
    expect(specs.markers.every((marker) => marker.dayTag === undefined)).toBe(true)
    expect(specs.routes).toHaveLength(1)
    expect(specs.routes[0]?.paths[0]).toHaveLength(24)
    doc.destroy()
  })

  it("shows day tags only for first stops in a multi-day trip, and dims other groups", () => {
    const { doc, first, a, pool } = fixture()
    addDay(doc)
    const specs = snapshotMapSpecs(toSnapshot(doc), {
      ...options,
      selectedStopId: a,
      focusedDayId: first,
    })
    expect(specs.markers.find((marker) => marker.id === a)).toMatchObject({
      dayTag: "Day 1",
      selected: true,
      dimmed: false,
    })
    expect(specs.markers.find((marker) => marker.id === pool)?.dimmed).toBe(true)
    expect(specs.routes[0]?.arrows).toBe(false)
    expect(specs.routes[0]?.kind).toBe("schematic")
    doc.destroy()
  })

  it("previews cross-day route order without changing marker colour or membership", () => {
    const { doc, first, a, b, pool } = fixture()
    const second = addDay(doc)
    const snapshot = toSnapshot(doc)
    const initial = snapshotMapSpecs(snapshot, options)
    const specs = snapshotMapSpecs(snapshot, {
      ...options,
      dragPreview: { stopId: a, groups: { [first]: [b], [second]: [pool, a], [POOL]: [] } },
    })
    expect(specs.markers.find((marker) => marker.id === a)).toMatchObject({
      dayId: first,
      selected: true,
      tone: initial.markers[0]?.tone,
    })
    expect(specs.markers.find((marker) => marker.id === pool)?.kind).toBe("pool")
    expect(specs.routes.map((route) => route.dayId)).toEqual([second])
    expect(specs.routes[0]?.kind).toBe("schematic")
    expect(specs.routes[0]?.paths[0]?.[0]).toEqual({ lat: 30.69, lng: 104.07 })
    expect(specs.routes[0]?.paths[0]?.at(-1)).toEqual({ lat: 30.67, lng: 104.06 })
    doc.destroy()
  })

  it("adds peer colour, accessible selection/drag labels to both day and pool markers", () => {
    const { doc, a, b, pool } = fixture()
    const peer = { name: "Peer", color: 4 }
    const snapshot = toSnapshot(doc)
    const specs = snapshotMapSpecs(snapshot, {
      ...options,
      peers: { selections: { [a]: peer, [pool]: peer }, dragging: { [pool]: peer } },
      peerLabel: (name, dragging) => `${name}:${dragging ? "dragging" : "selected"}`,
    })
    expect(specs.markers.find((marker) => marker.id === a)).toMatchObject({
      peerColor: "var(--peer-4)",
      peerName: "Peer",
      peerLabel: "Peer:selected",
      peerDragging: false,
    })
    expect(specs.markers.find((marker) => marker.id === pool)).toMatchObject({
      peerColor: "var(--peer-4)",
      peerLabel: "Peer:dragging",
      peerDragging: true,
    })
    expect(specs.markers.find((marker) => marker.id === b)?.peerColor).toBeUndefined()
    expect(snapshotMapSpecs(snapshot, options).markers.every((marker) => !marker.peerColor)).toBe(
      true,
    )
    expect(snapshot.stopCount).toBe(3)
    doc.destroy()
  })

  it("exposes hover and a separate preview marker without changing the snapshot", () => {
    const { doc, a } = fixture()
    const snapshot = toSnapshot(doc)
    const specs = snapshotMapSpecs(snapshot, {
      ...options,
      hoveredStopId: a,
      preview: { id: "preview", name: "Preview", address: "", lat: 31, lng: 105, source: "mock" },
    })
    expect(specs.markers[0]?.hovered).toBe(true)
    expect(specs.markers.at(-1)).toMatchObject({
      id: "map-preview",
      kind: "preview",
      position: { lat: 31, lng: 105 },
    })
    expect(snapshot.stopCount).toBe(3)
    doc.destroy()
  })
})
