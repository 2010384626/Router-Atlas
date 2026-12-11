import { create } from "zustand"

export interface LayerPreferences {
  walkRing: boolean
  traffic: boolean
  crossDayArcs: boolean
}

export const LAYER_PREFERENCES_KEY = "ra.mapLayers"
export const DEFAULT_LAYER_PREFERENCES: LayerPreferences = {
  walkRing: false,
  traffic: false,
  crossDayArcs: false,
}

function readLayerPreferences(): LayerPreferences {
  try {
    const raw = localStorage.getItem(LAYER_PREFERENCES_KEY)
    const saved: unknown = raw === null ? null : JSON.parse(raw)
    if (saved && typeof saved === "object" && !Array.isArray(saved)) {
      return {
        walkRing: "walkRing" in saved && saved.walkRing === true,
        traffic: "traffic" in saved && saved.traffic === true,
        crossDayArcs: "crossDayArcs" in saved && saved.crossDayArcs === true,
      }
    }
  } catch {
    // Invalid JSON or blocked browser storage: start with the ordinary map.
  }
  return DEFAULT_LAYER_PREFERENCES
}

/** A single browser preference, shared by the map and its controls, never by the trip document. */
export function createLayerPreferences() {
  const useLayerPreferences = create<LayerPreferences>(readLayerPreferences)
  function setLayerPreference(layer: keyof LayerPreferences, checked: boolean) {
    const current = useLayerPreferences.getState()
    if (current[layer] === checked) return
    const next = { ...current, [layer]: checked }
    try {
      localStorage.setItem(LAYER_PREFERENCES_KEY, JSON.stringify(next))
    } catch {
      // Keep all three switches usable in this tab even when persistence fails.
    }
    useLayerPreferences.setState(next, true)
  }
  return { useLayerPreferences, setLayerPreference }
}

export const { useLayerPreferences, setLayerPreference } = createLayerPreferences()
