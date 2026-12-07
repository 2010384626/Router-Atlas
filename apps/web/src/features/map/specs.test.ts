import { addDay, addStop, createTripDoc, POOL, toSnapshot } from "@route-atlas/core"
import { describe, expect, it } from "vitest"
import { type MapSpecOptions, snapshotMapSpecs } from "./specs"

const options: MapSpecOptions = {
  selectedStopId: null,
  hoveredStopId: null,
  focusedDayId: null,
  dragPreview: null,
  tone: (color) => ({ fill: `fill-${color}`, on: "on", edge: "edge" }),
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
    expect(specs.routes[0]?.arrows).toBe(true)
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
    expect(specs.routes.map((route) => route.id)).toEqual([second])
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
