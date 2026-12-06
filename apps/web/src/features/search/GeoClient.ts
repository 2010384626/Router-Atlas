import type { LatLng, Place } from "@route-atlas/core"

/** Frontend boundary. The editor uses HTTP; tests and the kit can inject the core mock. */
export interface GeoClient {
  suggest(
    q: string,
    opts?: { region?: string; near?: LatLng; signal?: AbortSignal },
  ): Promise<Place[]>
  reverse(point: LatLng, opts?: { signal?: AbortSignal }): Promise<Place>
  resolveBatch(
    lines: string[],
    region?: string,
    opts?: { signal?: AbortSignal },
  ): Promise<{ line: string; candidates: Place[] }[]>
  regions(
    q: string,
    opts?: { signal?: AbortSignal },
  ): Promise<{ name: string; lat: number; lng: number }[]>
}

export interface SearchTarget {
  id: string
  n: number
  color: number
  title?: string
}

export interface SearchBinding {
  client: GeoClient
  region: string
  /** All days plus the target whose id is "pool". */
  targets: SearchTarget[]
  targetId: string
  onTargetChange: (id: string) => void
  /** false means the action was rejected (for example, a day is full). */
  // biome-ignore lint/suspicious/noConfusingVoidType: Callers may implement a void action or explicitly reject with false.
  onAdd: (place: Place, dayId: string) => boolean | void
  onPreview: (place: Place | null) => void
  onBatchPaste: (lines: string[]) => void
}
