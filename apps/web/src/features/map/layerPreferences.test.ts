import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { createLayerPreferences, LAYER_PREFERENCES_KEY } from "./layerPreferences"

const off = { walkRing: false, traffic: false, crossDayArcs: false }
let values: Map<string, string>
beforeEach(() => {
  values = new Map()
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  })
})
afterEach(() => vi.unstubAllGlobals())

describe("workspace map layer preferences", () => {
  it("starts with all layers off and does not write anything just by opening a trip", () => {
    expect(createLayerPreferences().useLayerPreferences.getState()).toEqual(off)
    expect(values.size).toBe(0)
  })

  it("persists each switch independently and notifies the map only when something changes", () => {
    const { useLayerPreferences, setLayerPreference } = createLayerPreferences()
    const changed = vi.fn()
    const unsubscribe = useLayerPreferences.subscribe(changed)
    for (const layer of ["walkRing", "traffic", "crossDayArcs"] as const) {
      const previous = useLayerPreferences.getState()
      setLayerPreference(layer, true)
      expect(useLayerPreferences.getState()).toEqual({ ...previous, [layer]: true })
      expect(createLayerPreferences().useLayerPreferences.getState()).toEqual(
        useLayerPreferences.getState(),
      )
    }
    const before = useLayerPreferences.getState()
    setLayerPreference("traffic", true)
    expect(useLayerPreferences.getState()).toBe(before)
    expect(changed).toHaveBeenCalledTimes(3)
    setLayerPreference("traffic", false)
    expect(useLayerPreferences.getState()).toEqual({
      walkRing: true,
      traffic: false,
      crossDayArcs: true,
    })
    expect(JSON.parse(values.get(LAYER_PREFERENCES_KEY) ?? "null")).toEqual(
      useLayerPreferences.getState(),
    )
    unsubscribe()
    setLayerPreference("walkRing", false)
    expect(changed).toHaveBeenCalledTimes(4)
  })

  it.each(["{", "", "null", "true", '"true"', "42", "[]"])(
    "falls back after invalid storage %j and can save again",
    (raw) => {
      values.set(LAYER_PREFERENCES_KEY, raw)
      const { useLayerPreferences, setLayerPreference } = createLayerPreferences()
      expect(useLayerPreferences.getState()).toEqual(off)
      setLayerPreference("walkRing", true)
      expect(createLayerPreferences().useLayerPreferences.getState()).toEqual({
        ...off,
        walkRing: true,
      })
    },
  )

  it("restores valid fields in a partial record without treating strings as booleans or carrying unknown fields forward", () => {
    values.set(LAYER_PREFERENCES_KEY, '{"traffic":"true","crossDayArcs":true,"extra":true}')
    const { useLayerPreferences, setLayerPreference } = createLayerPreferences()
    expect(useLayerPreferences.getState()).toEqual({ ...off, crossDayArcs: true })
    setLayerPreference("traffic", true)
    expect(JSON.parse(values.get(LAYER_PREFERENCES_KEY) ?? "null")).toEqual({
      walkRing: false,
      traffic: true,
      crossDayArcs: true,
    })
  })

  it("works in memory when access is denied", () => {
    const blocked = () => {
      throw new DOMException("Blocked", "SecurityError")
    }
    vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked })
    const { useLayerPreferences, setLayerPreference } = createLayerPreferences()
    expect(useLayerPreferences.getState()).toEqual(off)
    setLayerPreference("traffic", true)
    setLayerPreference("walkRing", true)
    setLayerPreference("walkRing", false)
    expect(useLayerPreferences.getState()).toEqual({ ...off, traffic: true })
  })
})
