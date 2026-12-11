import {
  API_LIMITS,
  type LatLng,
  type Leg,
  LIMITS,
  type OptimizeBody,
  type OptimizeResponse,
  type PathLeg,
  type Place,
  type Region,
  type ResolveBatchResponse,
  solveOrder,
  type TravelMode,
} from "@route-atlas/core"
import { estimateLeg } from "@route-atlas/core/geo"
import type { ServerDatabase } from "../db/client"
import type { ServerEnv } from "../env"
import {
  coordinateKey,
  GEO_TTL,
  GeoCache,
  legKey,
  pathKey,
  routeTtl,
  suggestKey,
  validCell,
} from "./cache"
import { createMockGeoProvider } from "./mock"
import { PathFlights } from "./pathFlights"
import {
  type Cell,
  type GeoProvider,
  NoRoute,
  QuotaExceeded,
  roundPoint,
  type SuggestOptions,
  UpstreamError,
} from "./provider"
import { GeoQuota, shanghaiDay } from "./quota"
import { abortable, sharedRouteScheduler } from "./scheduler"
import { TencentGeoProvider, type TencentOptions } from "./tencent"

function estimatedLeg(mode: TravelMode, from: LatLng, to: LatLng): Leg {
  const cell = estimateLeg(mode, from, to)
  return {
    distanceM: Math.round(cell.distanceM),
    durationS: Math.round(cell.durationS),
    source: "estimate",
  }
}

export class GeoService {
  private readonly pending = new Map<string, Promise<unknown>>()
  private readonly pathFlights = new PathFlights()
  private readonly exhausted = new Map<TravelMode, string>()
  // Failure metadata is not a road cache: keep it brief and bounded across edited day requests.
  private readonly pathFailures = new Map<
    string,
    { reason: "no_route" | "upstream"; retryAt: number }
  >()

  constructor(
    private readonly provider: GeoProvider,
    private readonly cache: GeoCache,
    private readonly now: () => number = Date.now,
    private readonly pathBudgetMs = 60_000,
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
      const path = this.cache.getPath(pathKey(mode, from, to))
      if (path) {
        legs.push({ distanceM: path.distanceM, durationS: path.durationS, source: path.source })
        continue
      }
      if (mode === "transit") {
        // No transit matrix: summary requests must not start a direction request either.
        legs.push(estimatedLeg(mode, from, to))
        continue
      }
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
            if (!result || !validCell(result)) throw new UpstreamError()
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
      // Never cache fallback estimates as road distances.
      legs.push(estimatedLeg(mode, from, to))
    }
    return legs
  }

  async path(mode: TravelMode, points: LatLng[], callerSignal?: AbortSignal): Promise<PathLeg[]> {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), this.pathBudgetMs)
    const signal = callerSignal
      ? AbortSignal.any([callerSignal, controller.signal])
      : controller.signal
    const normalized = points.map(roundPoint)
    // Reserve room for every failure item, so reaching the day byte budget never drops a leg.
    let availableBytes = API_LIMITS.pathResponseBytesMax - 32 - (points.length - 1) * 512
    const legs: PathLeg[] = normalized
      .slice(1)
      .map((to, i) => this.fallback(mode, normalized[i], to, "upstream"))
    try {
      // These are subscriptions, not unbounded upstream requests. Tencent schedules EACH
      // actual attempt (including retries) through the one process-wide queue.
      await Promise.all(
        normalized.slice(1).map(async (to, index) => {
          const from = normalized[index]
          const leg = await this.pathLeg(mode, from, to, signal)
          if (leg.geometrySource !== "unavailable") {
            const bytes = Buffer.byteLength(JSON.stringify(leg))
            if (bytes > availableBytes) {
              console.warn("[geo] Day route response exceeded byte budget; segment unavailable")
              return
            }
            availableBytes -= bytes
          }
          legs[index] = leg
        }),
      )
      return legs
    } finally {
      clearTimeout(timer)
    }
  }

  private async pathLeg(
    mode: TravelMode,
    from: LatLng,
    to: LatLng,
    signal: AbortSignal,
  ): Promise<PathLeg> {
    // Identical stored coordinates are not a request to invent a loop around a building.
    if (coordinateKey(from, 6) === coordinateKey(to, 6)) {
      return {
        geometrySource: "unavailable",
        path: null,
        distanceM: 0,
        durationS: 0,
        source: "estimate",
        reason: "no_route",
      }
    }
    const key = pathKey(mode, from, to)
    const cached = this.cache.getPath(key)
    if (cached) return cached
    if (this.exhausted.get(mode) === shanghaiDay(this.now()))
      return this.fallback(mode, from, to, "quota")
    const failure = this.pathFailures.get(key)
    if (failure && failure.retryAt > this.now())
      return this.fallback(mode, from, to, failure.reason)
    this.pathFailures.delete(key)
    try {
      return await this.pathFlights.subscribe(
        key,
        async (sharedSignal) => {
          const result = await abortable(
            this.provider.route(mode, from, to, { signal: sharedSignal }),
            sharedSignal,
          )
          sharedSignal.throwIfAborted()
          const fetchedAt = this.now()
          const leg = this.cache.setPath(key, {
            ...result,
            path: result.path.map(roundPoint),
            ...(this.provider.kind === "tencent"
              ? { geometrySource: "road", source: "road" }
              : { geometrySource: "mock", source: "estimate" }),
            fetchedAt,
            expiresAt: fetchedAt + routeTtl(mode),
          })
          if (!leg) {
            console.warn("[geo] Invalid route result; segment unavailable")
            throw new UpstreamError()
          }
          return leg
        },
        signal,
      )
    } catch (error) {
      if (error instanceof QuotaExceeded) this.exhausted.set(mode, shanghaiDay(this.now()))
      const reason =
        error instanceof QuotaExceeded
          ? "quota"
          : error instanceof NoRoute
            ? "no_route"
            : "upstream"
      if (!signal.aborted && reason !== "quota") {
        const now = this.now()
        for (const [failedKey, entry] of this.pathFailures)
          if (entry.retryAt <= now) this.pathFailures.delete(failedKey)
        this.pathFailures.set(key, { reason, retryAt: now + 60_000 })
        if (this.pathFailures.size > 500) {
          const oldest = this.pathFailures.keys().next().value
          if (oldest !== undefined) this.pathFailures.delete(oldest)
        }
      }
      return this.fallback(mode, from, to, reason)
    }
  }

  private fallback(
    mode: TravelMode,
    from: LatLng,
    to: LatLng,
    reason: "quota" | "no_route" | "upstream",
  ): PathLeg {
    const cached = mode === "transit" ? undefined : this.cache.getLeg(legKey(mode, from, to))
    return {
      geometrySource: "unavailable",
      path: null,
      ...(cached
        ? { ...cached, source: this.provider.kind === "tencent" ? "road" : "estimate" }
        : estimatedLeg(mode, from, to)),
      reason,
    }
  }

  private async fullMatrix(mode: TravelMode, points: LatLng[]): Promise<Cell[][] | undefined> {
    // Transit has no distance matrix; never mix cached direction totals with estimated pairs.
    if (mode === "transit" || points.length > LIMITS.optimizeRoadMax) return undefined
    const cached = points.map((from) =>
      points.map((to) => this.cache.getLeg(legKey(mode, from, to))),
    )
    if (cached.every((row) => row.every((cell) => cell && validCell(cell))))
      return cached as Cell[][]
    const key = `matrix:${mode}:${points.map((point) => coordinateKey(point)).join(";")}`
    try {
      return await this.singleFlight(key, async () => {
        // A partial cache is not a partial matrix request: one complete n*n call.
        const loaded = await this.provider.matrix(mode, points, points)
        if (
          !Array.isArray(loaded) ||
          loaded.length !== points.length ||
          loaded.some(
            (row) =>
              !Array.isArray(row) ||
              row.length !== points.length ||
              row.some((cell) => !validCell(cell)),
          )
        )
          throw new UpstreamError()
        for (let i = 0; i < points.length; i++) {
          for (let j = 0; j < points.length; j++)
            this.cache.setLeg(legKey(mode, points[i], points[j]), loaded[i][j])
        }
        return loaded
      })
    } catch (error) {
      if (!(error instanceof UpstreamError || error instanceof QuotaExceeded)) throw error
      return undefined
    }
  }

  async optimize(input: OptimizeBody): Promise<OptimizeResponse> {
    const { mode, lockStart, lockEnd } = input
    const points = input.points.map(roundPoint)
    const planned = await this.fullMatrix(mode, points)
    const source = planned && this.provider.kind === "tencent" ? "road" : "estimate"
    const matrix = planned ?? points.map((from) => points.map((to) => estimateLeg(mode, from, to)))
    const { order } = solveOrder({
      n: points.length,
      cost: matrix.map((row) => row.map((cell) => cell.durationS)),
      lockStart,
      lockEnd,
    })
    const sum = (indices: number[]) =>
      indices.slice(1).reduce(
        (total, to, i) => ({
          distanceM: total.distanceM + matrix[indices[i]][to].distanceM,
          durationS: total.durationS + matrix[indices[i]][to].durationS,
        }),
        { distanceM: 0, durationS: 0 },
      )
    return {
      order: order.map((index) => input.points[index].id),
      before: sum(points.map((_, i) => i)),
      after: sum(order),
      improved: order.some((value, i) => value !== i),
      source,
    }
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
  overrides: { provider?: GeoProvider; now?: () => number; pathBudgetMs?: number } & Pick<
    TencentOptions,
    "fetch" | "sleep" | "routeScheduler" | "routeTimeoutMs"
  > = {},
): GeoService {
  const quota = new GeoQuota(
    database,
    {
      suggest: env.GEO_DAILY_LIMIT_SUGGEST,
      reverse: env.GEO_DAILY_LIMIT_REVERSE,
      matrix: env.GEO_DAILY_LIMIT_MATRIX_PAIRS,
      "route:driving": env.GEO_DAILY_LIMIT_ROUTE_DRIVING,
      "route:walking": env.GEO_DAILY_LIMIT_ROUTE_WALKING,
      "route:bicycling": env.GEO_DAILY_LIMIT_ROUTE_BICYCLING,
      "route:transit": env.GEO_DAILY_LIMIT_ROUTE_TRANSIT,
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
          routeScheduler:
            overrides.routeScheduler ??
            sharedRouteScheduler(env.GEO_ROUTE_QPS, env.GEO_ROUTE_CONCURRENCY),
          routeTimeoutMs: overrides.routeTimeoutMs,
        })
      : createMockGeoProvider())
  return new GeoService(
    provider,
    new GeoCache(database, provider.kind, overrides.now),
    overrides.now,
    overrides.pathBudgetMs,
  )
}
