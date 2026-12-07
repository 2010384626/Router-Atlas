import type { TripSnapshot } from "@route-atlas/core"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { readTripPreview, saveTripPreview, toTripPreview } from "./tripPreview"

const snapshot = {
  days: [
    {
      id: "day-1",
      color: 3,
      title: "private day",
      stops: [
        {
          id: "stop-1",
          lat: 30.123456,
          lng: 104.123456,
          name: "private place",
          note: "private note",
        },
      ],
    },
  ],
  pool: [],
  meta: { title: "private title" },
} as unknown as TripSnapshot

let store: Map<string, string>
beforeEach(() => {
  store = new Map()
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
  })
})
afterEach(() => vi.unstubAllGlobals())

describe("lightweight home previews", () => {
  it("persists only schematic ids, colors and coordinates without any CRDT or private text", () => {
    const expected = {
      days: [{ id: "day-1", color: 3, stops: [{ id: "stop-1", lat: 30.123456, lng: 104.123456 }] }],
    }
    expect(toTripPreview(snapshot)).toEqual(expected)
    saveTripPreview("trip-1", snapshot)
    expect(readTripPreview("trip-1")).toEqual(expected)
    expect([...store.values()].join("")).not.toMatch(/private|note|name|meta|pool/)
    expect(snapshot.days[0].stops[0].note).toBe("private note")
  })

  it("uses no document/network fallback for missing or broken previews", () => {
    expect(readTripPreview("legacy-trip")).toBeNull()
    store.set("ra.trip-preview.v1.bad", "not json")
    expect(readTripPreview("bad")).toBeNull()
    store.set("ra.trip-preview.v1.bad", "a".repeat(64_001))
    expect(readTripPreview("bad")).toBeNull()
  })

  it.each([
    null,
    [],
    { days: [null] },
    { days: [{ id: "d", color: 8, stops: [] }] },
    { days: [{ id: "d", color: 1, stops: [{ id: "p", lat: 91, lng: 104 }] }] },
    { days: [{ id: "d", color: 1, stops: [{ id: "p", lat: "30", lng: 104 }] }] },
    { days: Array.from({ length: 31 }, () => ({ id: "d", color: 0, stops: [] })) },
    {
      days: [
        {
          id: "d",
          color: 0,
          stops: Array.from({ length: 41 }, () => ({ id: "p", lat: 30, lng: 104 })),
        },
      ],
    },
  ])("ignores invalid preview %j", (value) => {
    store.set("ra.trip-preview.v1.bad", JSON.stringify(value))
    expect(readTripPreview("bad")).toBeNull()
  })

  it("ignores unavailable or full storage without breaking navigation", () => {
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("denied")
      },
      setItem: () => {
        throw new Error("quota")
      },
    })
    expect(() => saveTripPreview("trip", snapshot)).not.toThrow()
    expect(readTripPreview("trip")).toBeNull()
  })
})
