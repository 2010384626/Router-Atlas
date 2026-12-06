import type { Place, Region, ResolveBatchResponse } from "@route-atlas/core"
import { api } from "@/lib/api"
import { queryClient } from "@/lib/query"
import type { GeoClient } from "./GeoClient"

function cached<T>(
  key: readonly unknown[],
  request: (signal: AbortSignal) => Promise<T>,
  callerSignal?: AbortSignal,
): Promise<T> {
  if (callerSignal?.aborted) return Promise.reject(callerSignal.reason)
  const shared = queryClient.fetchQuery({
    queryKey: ["geo", ...key],
    queryFn: ({ signal }) => request(signal),
    staleTime: 300_000,
  })
  if (!callerSignal) return shared
  // fetchQuery deduplicates identical keys. Cancelling one search must not abort another
  // caller's shared request; only the Query's own signal owns the underlying fetch.
  return new Promise((resolve, reject) => {
    const abort = () => reject(callerSignal.reason)
    if (callerSignal.aborted) abort()
    else callerSignal.addEventListener("abort", abort, { once: true })
    shared.then(
      (value) => {
        callerSignal.removeEventListener("abort", abort)
        if (callerSignal.aborted) reject(callerSignal.reason)
        else resolve(value)
      },
      (error) => {
        callerSignal.removeEventListener("abort", abort)
        reject(error)
      },
    )
  })
}

export const httpGeoClient: GeoClient = {
  suggest(q, { region, near, signal } = {}) {
    const params = new URLSearchParams({ q })
    if (region) params.set("region", region)
    if (near) {
      params.set("lat", String(near.lat))
      params.set("lng", String(near.lng))
    }
    return cached(
      ["suggest", q, region, near],
      (querySignal) => api<Place[]>(`/geo/suggest?${params}`, { signal: querySignal }),
      signal,
    )
  },
  reverse(point, { signal } = {}) {
    const params = new URLSearchParams({ lat: String(point.lat), lng: String(point.lng) })
    return cached(
      ["reverse", point.lat, point.lng],
      (querySignal) => api<Place>(`/geo/reverse?${params}`, { signal: querySignal }),
      signal,
    )
  },
  resolveBatch(lines, region, { signal } = {}) {
    return api<ResolveBatchResponse>("/geo/resolve-batch", {
      method: "POST",
      body: JSON.stringify({ lines, region }),
      signal,
    })
  },
  regions(q, { signal } = {}) {
    return cached(
      ["regions", q],
      (querySignal) =>
        api<Region[]>(`/geo/regions?${new URLSearchParams({ q })}`, { signal: querySignal }),
      signal,
    )
  },
}
