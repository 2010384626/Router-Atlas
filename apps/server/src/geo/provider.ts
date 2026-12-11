import type { LatLng, Place, Region, TransitStep, TravelMode } from "@route-atlas/core"
import { ApiError } from "../lib/errors"

export interface Cell {
  distanceM: number
  durationS: number
}

export interface RouteResult extends Cell {
  path: LatLng[]
  /** Transit steps are independent paths; the flat path is for bounds, not drawing. */
  transitSteps?: TransitStep[]
}

export interface RouteOptions {
  signal?: AbortSignal
}

export interface SuggestOptions {
  region?: string
  near?: LatLng
}

export interface GeoProvider {
  readonly kind: "mock" | "tencent"
  suggest(q: string, opts?: SuggestOptions): Promise<Place[]>
  reverse(point: LatLng): Promise<Place>
  matrix(mode: TravelMode, from: LatLng[], to: LatLng[]): Promise<Cell[][]>
  regions(q: string): Promise<Region[]>
  route(mode: TravelMode, from: LatLng, to: LatLng, opts?: RouteOptions): Promise<RouteResult>
}

export class QuotaExceeded extends ApiError {
  constructor() {
    super(503, "GEO_QUOTA", "The daily geographic service quota is exhausted")
  }
}

export class UpstreamError extends ApiError {
  constructor() {
    super(503, "UPSTREAM_ERROR", "The geographic service is unavailable")
  }
}

/** Expected inability to plan this pair, distinct from malformed/upstream responses. */
export class NoRoute extends Error {
  constructor() {
    super("No route available for this pair")
  }
}

export function roundPoint(point: LatLng): LatLng {
  return { lat: Number(point.lat.toFixed(6)), lng: Number(point.lng.toFixed(6)) }
}
