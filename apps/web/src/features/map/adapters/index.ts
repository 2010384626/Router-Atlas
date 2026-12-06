import { MockMapAdapter } from "./mock"
import type { MapAdapter } from "./types"

let announced = false

export function createMapAdapter(): MapAdapter {
  if (!announced && import.meta.env.DEV) {
    console.info("[Route Atlas] Map adapter: mock")
    announced = true
  }
  return new MockMapAdapter()
}

export type { DayTone, MapAdapter, MapEvents, MapPadding, MarkerSpec, RouteSpec } from "./types"
