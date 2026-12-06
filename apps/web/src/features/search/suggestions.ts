import type { Place } from "@route-atlas/core"
import type { GeoClient } from "./GeoClient"
import { isGeoQuota } from "./searchUtils"

export const SUGGEST_DEBOUNCE_MS = 250
export type SuggestionStatus = "idle" | "loading" | "ready" | "error" | "quota"

export interface SuggestionState {
  query: string
  region: string
  status: SuggestionStatus
  results: Place[]
}

/** Each query owns one timer and request. Cleanup also guards clients that ignore AbortSignal. */
export function scheduleSuggestions(
  client: GeoClient,
  query: string,
  region: string,
  onState: (state: SuggestionState) => void,
): () => void {
  const controller = new AbortController()
  const publish = (status: SuggestionStatus, results: Place[] = []) => {
    if (!controller.signal.aborted) onState({ query, region, status, results })
  }
  if (!query.trim()) {
    publish("idle")
    return () => controller.abort()
  }
  publish("loading")
  const timer = setTimeout(async () => {
    try {
      const places = await client.suggest(query, { region, signal: controller.signal })
      publish("ready", places.slice(0, 10))
    } catch (error) {
      publish(isGeoQuota(error) ? "quota" : "error")
    }
  }, SUGGEST_DEBOUNCE_MS)
  return () => {
    clearTimeout(timer)
    controller.abort()
  }
}
