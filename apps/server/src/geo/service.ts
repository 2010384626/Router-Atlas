import type {
  LatLng,
  Leg,
  Place,
  Region,
  ResolveBatchResponse,
  TravelMode,
} from "@route-atlas/core"
import { estimateLeg } from "@route-atlas/core/geo"
import type { ServerDatabase } from "../db/client"
import type { ServerEnv } from "../env"
import { coordinateKey, GEO_TTL, GeoCache, legKey, suggestKey } from "./cache"
import { createMockGeoProvider } from "./mock"
import { type GeoProvider, QuotaExceeded, type SuggestOptions, UpstreamError } from "./provider"
import { GeoQuota } from "./quota"
import { TencentGeoProvider, type TencentOptions } from "./tencent"

export class GeoService {
  private readonly pending = new Map<string, Promise<unknown>>()

  constructor(
    private readonly provider: GeoProvider,
    private readonly cache: GeoCache,
  ) {}

  suggest(q: string, opts: SuggestOptions = {}): Promise<Place[]> {
    return this.cached(suggestKey(q, opts), GEO_TTL.suggest, () => this.provider.suggest(q, opts))
  }

  reverse(point: LatLng): Promise<Place> {
    return this.cached(`reverse:${coordinateKey(point)}`, GEO_TTL.reverse, () =>
      this.provider.reverse(point),
    )
  }

  regions(q: string): Promise<Region[]> {
    return this.cached(`regions:${q.trim().toLowerCase()}`, GEO_TTL.regions, () =>
      this.provider.regions(q),
    )
  }

  async resolveBatch(lines: string[], region?: string): Promise<ResolveBatchResponse> {
    const result: ResolveBatchResponse = []
    // Sequential calls avoid bursting the upstream per-second quota; repeated lines hit cache.
    for (const line of lines) {
      result.push({ line, candidates: (await this.suggest(line, { region })).slice(0, 3) })
    }
    return result
  }

  async legs(mode: TravelMode, points: LatLng[]): Promise<Leg[]> {
    const legs: Leg[] = []
    let upstreamUnavailable = false
    for (let index = 1; index < points.length; index++) {
      const from = points[index - 1]
      const to = points[index]
      const key = legKey(mode, from, to)
      const cached = this.cache.getLeg(key)
      if (cached) {
        legs.push({ ...cached, source: this.provider.kind === "tencent" ? "road" : "estimate" })
        continue
      }
      if (!upstreamUnavailable) {
        try {
          const cell = await this.singleFlight(`leg:${key}`, async () => {
            // Request only the needed ordered pair. A cartesian matrix would bill unused pairs.
            const matrix = await this.provider.matrix(mode, [from], [to])
            const result = matrix[0]?.[0]
            if (!result) throw new UpstreamError()
            this.cache.setLeg(key, result)
            return result
          })
          legs.push({ ...cell, source: this.provider.kind === "tencent" ? "road" : "estimate" })
          continue
        } catch (error) {
          if (!(error instanceof QuotaExceeded || error instanceof UpstreamError)) throw error
          upstreamUnavailable = true
        }
      }
      const cell = estimateLeg(mode, from, to)
      // Never cache fallback estimates as road distances.
      legs.push({
        distanceM: Math.round(cell.distanceM),
        durationS: Math.round(cell.durationS),
        source: "estimate",
      })
    }
    return legs
  }

  private async cached<T>(key: string, ttl: number, load: () => Promise<T>): Promise<T> {
    const value = this.cache.get<T>(key)
    if (value !== undefined) return value
    return this.singleFlight(key, async () => {
      const result = await load()
      this.cache.set(key, result, ttl)
      return result
    })
  }

  private singleFlight<T>(key: string, load: () => Promise<T>): Promise<T> {
    const running = this.pending.get(key)
    if (running) return running as Promise<T>
    const result = load().finally(() => this.pending.delete(key))
    this.pending.set(key, result)
    return result
  }
}

export function createGeoService(
  database: ServerDatabase,
  env: ServerEnv,
  overrides: { provider?: GeoProvider; now?: () => number } & Pick<
    TencentOptions,
    "fetch" | "sleep"
  > = {},
): GeoService {
  const quota = new GeoQuota(
    database,
    {
      suggest: env.GEO_DAILY_LIMIT_SUGGEST,
      reverse: env.GEO_DAILY_LIMIT_REVERSE,
      matrix: env.GEO_DAILY_LIMIT_MATRIX_PAIRS,
    },
    overrides.now,
  )
  const provider =
    overrides.provider ??
    (env.GEO_PROVIDER === "tencent"
      ? new TencentGeoProvider({
          key: env.TENCENT_WS_KEY,
          sk: env.TENCENT_WS_SK,
          quota,
          fetch: overrides.fetch,
          sleep: overrides.sleep,
        })
      : createMockGeoProvider())
  return new GeoService(provider, new GeoCache(database, provider.kind, overrides.now))
}
