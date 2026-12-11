import type { Day } from "@route-atlas/core"
import type { QueryClient } from "@tanstack/react-query"
import { type PathCacheEntry, pathKey } from "./model"

export const PATH_CACHE_MAX_ENTRIES = 500
export const PATH_CACHE_MAX_BYTES = 16 * 1024 * 1024
const sizes = new WeakMap<PathCacheEntry, number>()

const encoder = new TextEncoder()

/** Transit line/station names may be non-ASCII. Measure wire bytes once per immutable value. */
function bytes(entry: PathCacheEntry): number {
  let size = sizes.get(entry)
  if (size === undefined) {
    size = encoder.encode(JSON.stringify(entry)).byteLength
    sizes.set(entry, size)
  }
  return size
}

/** Keep current-day pairs first, then recently refreshed pairs; never truncate a road. */
export function prunePathCache(
  client: QueryClient,
  current?: Day,
  limits = { entries: PATH_CACHE_MAX_ENTRIES, bytes: PATH_CACHE_MAX_BYTES },
) {
  const retained = new Set(
    current?.stops
      .slice(1)
      .map((to, index) => JSON.stringify(pathKey(current.mode, current.stops[index] ?? to, to))),
  )
  const queries = client.getQueryCache().findAll({ queryKey: ["route-path"] })
  queries.sort(
    (a, b) =>
      Number(retained.has(JSON.stringify(b.queryKey))) -
        Number(retained.has(JSON.stringify(a.queryKey))) ||
      b.state.dataUpdatedAt - a.state.dataUpdatedAt,
  )
  let used = 0
  let count = 0
  for (const query of queries) {
    const entry = query.state.data as PathCacheEntry | undefined
    if (!entry) continue
    const size = bytes(entry)
    if (count >= limits.entries || used + size > limits.bytes) {
      // Eviction is a cache miss, never a successful empty or shortened geometry.
      client.removeQueries({ queryKey: query.queryKey, exact: true })
    } else {
      used += size
      count++
    }
  }
  return { entries: count, bytes: used }
}
