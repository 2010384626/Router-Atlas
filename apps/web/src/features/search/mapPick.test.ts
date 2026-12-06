import type { Place } from "@route-atlas/core"
import { createMockGeoClient } from "@route-atlas/core/mockGeo"
import { describe, expect, it, vi } from "vitest"
import { mapPoint, resolveMapPick } from "./mapPick"

const point = { lat: 30.12345678, lng: 104.76543219 }
const flush = () => new Promise((resolve) => setTimeout(resolve, 0))

describe("map picks", () => {
  it("bypasses reverse geocoding for a map POI", () => {
    const client = createMockGeoClient()
    const reverse = vi.spyOn(client, "reverse")
    const onState = vi.fn()
    resolveMapPick(client, { latLng: point, poi: { name: "POI", latLng: point } }, onState)
    expect(reverse).not.toHaveBeenCalled()
    expect(onState).toHaveBeenCalledExactlyOnceWith({
      place: { ...mapPoint(point), name: "POI" },
      resolving: false,
    })
  })
  it("resolves coordinates and keeps a fallback while loading", async () => {
    const onState = vi.fn()
    resolveMapPick(createMockGeoClient(), { latLng: point }, onState)
    expect(onState).toHaveBeenCalledWith({ place: mapPoint(point), resolving: true })
    await flush()
    expect(onState.mock.lastCall?.[0]).toMatchObject({
      place: { lat: 30.123457, lng: 104.765432 },
      resolving: false,
    })
  })
  it.each([{ code: "GEO_QUOTA" }, new Error("offline")])(
    "keeps raw map clicks addable after a reverse failure: %s",
    async (error) => {
      const client = createMockGeoClient()
      client.reverse = vi.fn().mockRejectedValue(error)
      const onState = vi.fn()
      resolveMapPick(client, { latLng: point }, onState)
      await flush()
      expect(onState.mock.lastCall?.[0]).toMatchObject({
        place: mapPoint(point),
        resolving: false,
        error: "code" in error ? "quota" : "error",
      })
    },
  )
  it("ignores a late response after dismissal or another click, even if the client ignores abort", async () => {
    let finish: ((place: Place) => void) | undefined
    const client = createMockGeoClient()
    client.reverse = () =>
      new Promise((resolve) => {
        finish = resolve
      })
    const onState = vi.fn()
    const cancel = resolveMapPick(client, { latLng: point }, onState)
    await flush()
    cancel()
    finish?.({ ...mapPoint(point), name: "Old" })
    await flush()
    expect(onState).toHaveBeenCalledTimes(1)
  })
})
