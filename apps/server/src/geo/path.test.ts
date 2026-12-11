import { mkdtempSync, rmdirSync, unlinkSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { API_LIMITS, type PathLeg, PathResponseSchema, type TravelMode } from "@route-atlas/core"
import { eq } from "drizzle-orm"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { createDatabase, type ServerDatabase } from "../db/client"
import { apiUsage, geoCache, legCache } from "../db/schema"
import { parseServerEnv } from "../env"
import {
  type AvailablePathLeg,
  GeoCache,
  legKey,
  pathKey,
  ROUTE_MEMORY_BYTES,
  routeTtl,
} from "./cache"
import { A, B, C, D, routeResponse, transitPlan } from "./fixtures/routes"
import { createMockGeoProvider, mockRoute } from "./mock"
import type { GeoProvider, RouteResult } from "./provider"
import { RouteScheduler } from "./scheduler"
import { createGeoService, GeoService } from "./service"

let database: ServerDatabase
let directory: string
let filename: string
let now: number
beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), "route-atlas-path-"))
  filename = join(directory, "routes.sqlite")
  database = createDatabase(`file:${filename}`)
  now = Date.parse("2026-12-07T04:00:00Z")
  vi.spyOn(console, "warn").mockImplementation(() => {})
})
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
  database.close()
  unlinkSync(filename)
  rmdirSync(directory)
})
function setup(provider: GeoProvider = createMockGeoProvider(), budgetMs = 60_000) {
  const cache = new GeoCache(database, provider.kind, () => now)
  const route = vi.spyOn(provider, "route")
  const matrix = vi.spyOn(provider, "matrix")
  return { service: new GeoService(provider, cache, () => now, budgetMs), cache, route, matrix }
}
function tencent(limits: Record<string, string> = {}) {
  const env = parseServerEnv({
    SESSION_SECRET: "test-session-secret-at-least-thirty-two-characters",
    GEO_PROVIDER: "tencent",
    TENCENT_WS_KEY: "test-key",
    TENCENT_WS_SK: "test-sk",
    ...limits,
  })
  const fetch = vi
    .fn<typeof globalThis.fetch>()
    .mockImplementation(async () => Response.json(routeResponse))
  const service = createGeoService(database, env, {
    fetch,
    now: () => now,
    routeScheduler: new RouteScheduler(1000, 2),
  })
  return { service, fetch, env }
}
function successes(legs: PathLeg[]) {
  return legs.filter((leg): leg is AvailablePathLeg => leg.geometrySource !== "unavailable")
}
function cachedPath(
  mode: TravelMode = "driving",
  path = mockRoute(mode, A, B).path,
): AvailablePathLeg {
  return {
    ...mockRoute(mode, A, B),
    path,
    source: "estimate",
    geometrySource: "mock",
    fetchedAt: now,
    expiresAt: now + routeTtl(mode),
  }
}

describe("M6 paths with temporary SQLite", () => {
  it("returns deterministic bent mock geometry and same-result numbers without networking", async () => {
    const { service, route, matrix } = setup()
    const legs = await service.path("driving", [A, B, C])
    expect(PathResponseSchema.parse({ legs }).legs).toHaveLength(2)
    expect(legs[0]).toEqual({ ...cachedPath(), ...mockRoute("driving", A, B) })
    expect(legs[1]).toMatchObject(mockRoute("driving", B, C))
    expect(successes(legs).every((leg) => leg.path.length === 4)).toBe(true)
    expect(route).toHaveBeenCalledTimes(2)
    expect(matrix).not.toHaveBeenCalled()
    expect(database.db.select().from(apiUsage).all()).toEqual([])
  })

  it("coalesces repeated directed segments and concurrent collaborators, fetching only missing pairs", async () => {
    const { service, route } = setup(createMockGeoProvider({ delayMs: 10 }))
    const [first, second] = await Promise.all([
      service.path("driving", [A, B, A, B]),
      service.path("driving", [A, B, C]),
    ])
    expect(first[0]).toEqual(first[2])
    expect(first[0]).toEqual(second[0])
    expect(route).toHaveBeenCalledTimes(3)
    await service.path("driving", [A, B, C, D])
    expect(route).toHaveBeenCalledTimes(4)
    expect(route.mock.calls[3].slice(0, 3)).toEqual(["driving", C, D])
  })

  it("isolates mode, direction, provider and nearby six-decimal entrances", async () => {
    const { service, route } = setup()
    const first = await service.path("driving", [A, B])
    expect(await service.path("driving", [B, A])).not.toEqual(first)
    expect(await service.path("walking", [A, B])).not.toEqual(first)
    expect(await service.path("bicycling", [A, B])).not.toEqual(first)
    const near = { ...A, lat: A.lat + 0.000001 }
    expect(legKey("driving", A, B)).toBe(legKey("driving", near, B))
    expect(pathKey("driving", A, B)).not.toBe(pathKey("driving", near, B))
    await service.path("driving", [near, B])
    await service.path("driving", [{ ...A, lat: A.lat + 0.00000001 }, B])
    expect(route).toHaveBeenCalledTimes(5)
    expect(
      new GeoCache(database, "tencent", () => now).getPath(pathKey("driving", A, B)),
    ).toBeUndefined()
  })

  it.each(["driving", "walking", "bicycling", "transit"] as const)(
    "expires %s geometry and numbers atomically at TTL, including after recreation",
    async (mode) => {
      const { service, route } = setup()
      const first = await service.path(mode, [A, B])
      now += routeTtl(mode) - 1
      expect(await service.path(mode, [A, B])).toEqual(first)
      const restarted = setup()
      expect(await restarted.service.path(mode, [A, B])).toEqual(first)
      expect(restarted.route).not.toHaveBeenCalled()
      now++
      const refreshed = await service.path(mode, [A, B])
      expect(route).toHaveBeenCalledTimes(2)
      expect(successes(refreshed)[0].fetchedAt).toBe(now)
      expect(successes(refreshed)[0].expiresAt).toBe(now + routeTtl(mode))
    },
  )

  it("never calls upstream for coincident rounded points and returns zero no_route", async () => {
    const { service, route, matrix } = setup()
    expect(await service.path("driving", [A, { ...A, lat: A.lat + 0.00000001 }])).toEqual([
      {
        geometrySource: "unavailable",
        path: null,
        distanceM: 0,
        durationS: 0,
        source: "estimate",
        reason: "no_route",
      },
    ])
    expect(route).not.toHaveBeenCalled()
    expect(matrix).not.toHaveBeenCalled()
  })

  it.each(["no_route", "upstream", "quota"] as const)(
    "preserves the failed %s position, successful neighboring segments and no fallback cache",
    async (reason) => {
      const { service, matrix } = setup(
        createMockGeoProvider({
          fault: (_mode, from) =>
            from === undefined ? undefined : from.lat === B.lat ? reason : undefined,
        }),
      )
      const legs = await service.path("walking", [A, B, C, D])
      expect(legs.map((leg) => leg.geometrySource)).toEqual(["mock", "unavailable", "mock"])
      expect(legs[1]).toMatchObject({ path: null, reason, source: "estimate" })
      expect(database.db.select().from(geoCache).all()).toHaveLength(2)
      expect(matrix).not.toHaveBeenCalled()
    },
  )

  it.each(["no_route", "upstream"] as const)(
    "backs off a failed %s pair when an edit adds another missing pair",
    async (reason) => {
      const { service, route } = setup(
        createMockGeoProvider({
          fault: (_mode, from, to) => (from.lat === A.lat && to.lat === B.lat ? reason : undefined),
        }),
      )
      await service.path("walking", [A, B])
      now += 1000
      const expanded = await service.path("walking", [A, B, C])
      expect(expanded.map((leg) => leg.geometrySource)).toEqual(["unavailable", "mock"])
      expect(route).toHaveBeenCalledTimes(2)
      expect(database.db.select().from(geoCache).all()).toHaveLength(1)
      now += 59_000
      await service.path("walking", [A, B, C])
      expect(route).toHaveBeenCalledTimes(3)
    },
  )

  it("rejects invalid geometry/totals per segment instead of caching fake roads", async () => {
    const { service, route } = setup()
    route
      .mockResolvedValueOnce({ path: [A], distanceM: 1, durationS: 1 })
      .mockResolvedValueOnce({ path: [B, C], distanceM: -1, durationS: 1 })
    expect((await service.path("walking", [A, B, C])).map((leg) => leg.geometrySource)).toEqual([
      "unavailable",
      "unavailable",
    ])
    expect(database.db.select().from(geoCache).all()).toEqual([])
    now += 60_000
    expect(successes(await service.path("walking", [A, B, C]))).toHaveLength(2)
  })

  it("uses valid matrix cache only for fallback and never spends matrix quota to recover a path", async () => {
    const { service, fetch } = tencent({ GEO_DAILY_LIMIT_ROUTE_WALKING: "0" })
    const cache = new GeoCache(database, "tencent", () => now)
    cache.setLeg(legKey("walking", A, B), { distanceM: 789, durationS: 456 })
    expect(await service.path("walking", [A, B, C])).toMatchObject([
      {
        geometrySource: "unavailable",
        reason: "quota",
        source: "road",
        distanceM: 789,
        durationS: 456,
      },
      { geometrySource: "unavailable", reason: "quota", source: "estimate" },
    ])
    expect(fetch).not.toHaveBeenCalled()
    expect(database.db.select().from(apiUsage).all()).toEqual([])
    now += routeTtl("walking")
    expect((await service.path("walking", [A, B]))[0].source).toBe("estimate")
  })

  it("prefers same-result path numbers over matrix cache, without overwriting either store", async () => {
    const { service, fetch } = tencent()
    const cache = new GeoCache(database, "tencent", () => now)
    cache.setLeg(legKey("driving", A, B), { distanceM: 999, durationS: 888 })
    const [path] = await service.path("driving", [A, B])
    expect(await service.legs("driving", [A, B])).toEqual([
      { distanceM: path.distanceM, durationS: path.durationS, source: "road" },
    ])
    expect(cache.getLeg(legKey("driving", A, B))).toEqual({ distanceM: 999, durationS: 888 })
    expect(fetch).toHaveBeenCalledOnce()
    expect(database.db.select().from(apiUsage).get()).toMatchObject({
      service: "route:driving",
      count: 1,
    })
  })

  it("cache hits and concurrent same-key requests consume only one upstream reservation", async () => {
    const { service, fetch, env } = tencent()
    const result = await Promise.all([
      service.path("walking", [A, B]),
      service.path("walking", [A, B]),
    ])
    expect(result[0]).toEqual(result[1])
    await createGeoService(database, env, { fetch, now: () => now }).path("walking", [A, B])
    expect(fetch).toHaveBeenCalledOnce()
    expect(database.db.select().from(apiUsage).get()).toMatchObject({
      service: "route:walking",
      count: 1,
    })
  })

  it("concurrent misses cannot exceed a daily budget and later modes retain separate budgets", async () => {
    vi.useFakeTimers()
    const { service, fetch } = tencent({ GEO_DAILY_LIMIT_ROUTE_DRIVING: "2" })
    const first = service.path("driving", [A, B, C, D, A])
    const second = service.path("driving", [B, D, C, A])
    await vi.runAllTimersAsync()
    const result = [...(await first), ...(await second)]
    expect(successes(result)).toHaveLength(2)
    expect(
      result
        .filter((leg) => leg.geometrySource === "unavailable")
        .every((leg) => leg.reason === "quota"),
    ).toBe(true)
    expect(fetch).toHaveBeenCalledTimes(2)
    expect(database.db.select().from(apiUsage).get()?.count).toBe(2)
    const walking = service.path("walking", [A, B])
    await vi.runAllTimersAsync()
    expect(successes(await walking)).toHaveLength(1)
    expect(fetch).toHaveBeenCalledTimes(3)
  })

  it("a transit 121 counts only the actual attempt, persists the block, and leaves other modes usable", async () => {
    const { service, fetch, env } = tencent()
    fetch.mockImplementationOnce(async () => Response.json({ status: 121 }))
    expect(await service.path("transit", [A, B])).toMatchObject([
      { reason: "quota", source: "estimate" },
    ])
    const restarted = createGeoService(database, env, {
      fetch,
      now: () => now,
      routeScheduler: new RouteScheduler(1000, 1),
    })
    expect(await restarted.path("transit", [C, A])).toMatchObject([{ reason: "quota" }])
    expect(fetch).toHaveBeenCalledOnce()
    expect(
      database.db.select().from(apiUsage).where(eq(apiUsage.service, "route:transit")).get()?.count,
    ).toBe(1)
    expect(await restarted.path("walking", [A, B])).toMatchObject([{ geometrySource: "road" }])
    now += 24 * 60 * 60 * 1000
    fetch.mockImplementationOnce(async () =>
      Response.json({ status: 0, result: { routes: [transitPlan] } }),
    )
    expect(await restarted.path("transit", [C, A])).toMatchObject([{ geometrySource: "road" }])
    expect(fetch).toHaveBeenCalledTimes(3)
  })

  it("121 halts queued requests of that mode, persists the circuit breaker, and resets next Shanghai day", async () => {
    vi.useFakeTimers()
    const { service, fetch, env } = tencent()
    fetch.mockImplementation(async () => Response.json({ status: 121 }))
    const pending = service.path("driving", [A, B, C, D])
    await vi.runAllTimersAsync()
    expect(
      (await pending).every(
        (leg) => leg.geometrySource === "unavailable" && leg.reason === "quota",
      ),
    ).toBe(true)
    expect(fetch).toHaveBeenCalledOnce()
    const restarted = createGeoService(database, env, {
      fetch,
      now: () => now,
      routeScheduler: new RouteScheduler(1000, 2),
    })
    await restarted.path("driving", [B, A])
    expect(fetch).toHaveBeenCalledOnce()
    now += 24 * 60 * 60 * 1000
    fetch.mockImplementation(async () => Response.json(routeResponse))
    const next = service.path("driving", [A, B])
    await vi.runAllTimersAsync()
    expect(successes(await next)).toHaveLength(1)
    expect(fetch).toHaveBeenCalledTimes(2)
  })

  it("one caller cancellation preserves another caller's shared request and successful cache", async () => {
    vi.useFakeTimers()
    const { service, route, cache } = setup(createMockGeoProvider({ delayMs: 100 }))
    const controller = new AbortController()
    const first = service.path("walking", [A, B], controller.signal)
    const second = service.path("walking", [A, B])
    await vi.advanceTimersByTimeAsync(1)
    controller.abort()
    expect((await first)[0]).toMatchObject({ geometrySource: "unavailable", reason: "upstream" })
    expect(route.mock.calls[0][3]?.signal?.aborted).toBe(false)
    await vi.advanceTimersByTimeAsync(99)
    expect(successes(await second)).toHaveLength(1)
    expect(route).toHaveBeenCalledOnce()
    expect(cache.getPath(pathKey("walking", A, B))).toBeDefined()
  })

  it("last cancellation removes queued jobs, stops accounting and rejects late geometry", async () => {
    vi.useFakeTimers()
    const { service, fetch } = tencent()
    let resolve!: (response: Response) => void
    fetch.mockImplementation(
      () =>
        new Promise<Response>((done) => {
          resolve = done
        }),
    )
    const controller = new AbortController()
    const pending = service.path("driving", [A, B, C, D], controller.signal)
    await vi.advanceTimersByTimeAsync(0)
    expect(fetch).toHaveBeenCalledOnce()
    controller.abort()
    expect(await pending).toHaveLength(3)
    expect(fetch.mock.calls[0][1]?.signal?.aborted).toBe(true)
    resolve(Response.json(routeResponse))
    await vi.runAllTimersAsync()
    expect(fetch).toHaveBeenCalledOnce()
    expect(database.db.select().from(apiUsage).get()?.count).toBe(1)
    expect(database.db.select().from(geoCache).all()).toEqual([])
  })

  it("the sixty-second day deadline includes queued work and keeps successful segments", async () => {
    vi.useFakeTimers()
    const provider = createMockGeoProvider({ scheduler: new RouteScheduler(1 / 40, 1) })
    const { service, route } = setup(provider)
    const pending = service.path("walking", [A, B, C, D])
    await vi.advanceTimersByTimeAsync(59_999)
    expect(route).toHaveBeenCalledTimes(3)
    await vi.advanceTimersByTimeAsync(1)
    const result = await pending
    expect(result.map((leg) => leg.geometrySource)).toEqual(["mock", "mock", "unavailable"])
    expect(result[2]).toMatchObject({ reason: "upstream" })
    await vi.runAllTimersAsync()
    expect(database.db.select().from(geoCache).all()).toHaveLength(2)
  })

  it("a provider ignoring abort cannot make a whole day exceed its deadline or cache late results", async () => {
    vi.useFakeTimers()
    const { service, route } = setup()
    let resolve!: (result: RouteResult) => void
    route.mockImplementation(
      () =>
        new Promise<RouteResult>((done) => {
          resolve = done
        }),
    )
    const pending = service.path("walking", [A, B])
    await vi.advanceTimersByTimeAsync(60_000)
    expect(await pending).toMatchObject([{ geometrySource: "unavailable", reason: "upstream" }])
    resolve(mockRoute("walking", A, B))
    await vi.runAllTimersAsync()
    expect(database.db.select().from(geoCache).all()).toEqual([])
  })

  it("supports forty path segments regardless of the twenty-five-point optimize limit", async () => {
    const { service, route, matrix } = setup()
    const points = Array.from({ length: 41 }, (_, i) => ({ lat: 30 + i / 1000, lng: 104 }))
    expect(successes(await service.path("walking", points))).toHaveLength(40)
    expect(route).toHaveBeenCalledTimes(40)
    expect(matrix).not.toHaveBeenCalled()
  })

  it.each(["walking", "transit"] as const)(
    "keeps the complete %s response below four MiB without dropping/truncating segments",
    async (mode) => {
      const { service, route } = setup()
      const large = Array.from({ length: 50_000 }, (_, i) => ({
        lat: Number((30 + i / 1e6).toFixed(6)),
        lng: 104.123456,
      }))
      const geometry = { path: large, distanceM: 1234, durationS: 300 }
      route.mockResolvedValue({
        ...geometry,
        ...(mode === "transit" && { transitSteps: [{ kind: "walk", ...geometry }] }),
      })
      const legs = await service.path(mode, [A, B, C, D])
      expect(legs).toHaveLength(3)
      expect(successes(legs).length).toBeGreaterThan(0)
      expect(successes(legs).length).toBeLessThan(3)
      expect(successes(legs).every((leg) => leg.path.length === 50_000)).toBe(true)
      expect(Buffer.byteLength(JSON.stringify({ legs }))).toBeLessThanOrEqual(
        API_LIMITS.pathResponseBytesMax,
      )
      expect(
        legs
          .filter((leg) => leg.geometrySource === "unavailable")
          .every((leg) => leg.reason === "upstream"),
      ).toBe(true)
    },
  )
})

describe("route cache bounds and version migration", () => {
  it("reuses validated immutable geometry on memory hits and revalidates persisted entries", () => {
    const cache = new GeoCache(database, "mock", () => now)
    const key = pathKey("walking", A, B)
    const input = cachedPath("walking")
    cache.setPath(key, input)
    const first = cache.getPath(key)
    expect(cache.getPath(key)).toBe(first)
    expect(Object.isFrozen(first)).toBe(true)
    expect(Object.isFrozen(first?.path)).toBe(true)
    expect(Object.isFrozen(first?.path[0])).toBe(true)
    expect(first?.path).not.toBe(input.path)
    const restarted = new GeoCache(database, "mock", () => now)
    const persisted = restarted.getPath(key)
    expect(persisted).toEqual(first)
    expect(restarted.getPath(key)).toBe(persisted)
    now += routeTtl("walking")
    expect(cache.getPath(key)).toBeUndefined()
    expect(restarted.getPath(key)).toBeUndefined()
  })

  it("keeps transit steps and camera geometry immutable for concurrent callers, memory and SQLite", async () => {
    const { service, route, cache } = setup(createMockGeoProvider({ delayMs: 5 }))
    const key = pathKey("transit", A, B)
    const [a, b] = await Promise.all([
      service.path("transit", [A, B]),
      service.path("transit", [A, B]),
    ])
    const fresh = successes(a)[0]
    expect(route).toHaveBeenCalledOnce()
    expect(b[0]).toBe(fresh)
    expect(cache.getPath(key)).toBe(fresh)
    expect(fresh.expiresAt - fresh.fetchedAt).toBe(15 * 60_000)
    const cold = new GeoCache(database, "mock", () => now)
    const persisted = cold.getPath(key)
    expect(persisted).toEqual(fresh)
    expect(cold.getPath(key)).toBe(persisted)
    for (const leg of [fresh, persisted]) {
      expect(leg?.transitSteps?.map((s) => s.kind)).toEqual(["walk", "ride", "walk"])
      expect(leg?.path).toEqual(leg?.transitSteps?.flatMap((step) => step.path))
      expect(Object.isFrozen(leg?.transitSteps)).toBe(true)
      expect(
        leg?.transitSteps?.every(
          (step) =>
            Object.isFrozen(step) && Object.isFrozen(step.path) && step.path.every(Object.isFrozen),
        ),
      ).toBe(true)
    }
    // A corrupt/legacy flat-only row must not turn into a solid transit line after restart.
    for (const invalid of [
      { ...fresh, transitSteps: undefined },
      { ...fresh, path: [A, B] },
      { ...fresh, transitSteps: [{ kind: "walk", path: [], distanceM: 0, durationS: 10 }] },
    ]) {
      cache.set(key, invalid, 15 * 60_000)
      expect(new GeoCache(database, "mock", () => now).getPath(key)).toBeUndefined()
      expect(database.db.select().from(geoCache).all()).toEqual([])
    }
  })

  it.each(["driving", "walking", "bicycling"] as const)(
    "invalidates matrix v1 values and expires %s v2 values at their mode TTL",
    (mode) => {
      const key = legKey(mode, A, B)
      database.db
        .insert(legCache)
        .values({
          key: `mock:${mode}:30.66352,104.05363:30.64174,104.04926`,
          distanceM: 1,
          durationS: 2,
          expiresAt: now + 30 * 86400000,
        })
        .run()
      const cache = new GeoCache(database, "mock", () => now)
      expect(cache.getLeg(key)).toBeUndefined()
      cache.setLeg(key, { distanceM: 123, durationS: 321 })
      now += routeTtl(mode) - 1
      expect(cache.getLeg(key)).toBeDefined()
      now++
      expect(cache.getLeg(key)).toBeUndefined()
    },
  )

  it("does not reuse or retain malformed, wrong-provider or unavailable path entries", () => {
    const cache = new GeoCache(database, "mock", () => now)
    const key = pathKey("walking", A, B)
    for (const invalid of [
      { ...cachedPath("walking"), source: "road" },
      { ...cachedPath("walking"), geometrySource: "road", source: "road" },
      {
        geometrySource: "unavailable",
        path: null,
        source: "estimate",
        reason: "quota",
        distanceM: 1,
        durationS: 1,
      },
      { ...cachedPath("walking"), expiresAt: now },
    ]) {
      cache.set(key, invalid, 1000)
      expect(cache.getPath(key)).toBeUndefined()
      expect(database.db.select().from(geoCache).all()).toEqual([])
    }
  })

  it("periodically cleans expired path rows, not just keys requested again", () => {
    const cache = new GeoCache(database, "mock", () => now)
    cache.setPath(pathKey("driving", A, B), cachedPath())
    cache.set("suggest:keep", [1], 30 * 86400000)
    now += routeTtl("driving")
    cache.get("unrelated")
    expect(
      database.db
        .select()
        .from(geoCache)
        .all()
        .map((row) => row.key),
    ).toEqual(["mock:suggest:keep"])
  })

  it("enforces the sixteen-MiB serialized LRU budget as well as the entry count", () => {
    const cache = new GeoCache(database, "mock", () => now)
    const large = cachedPath(
      "walking",
      Array.from({ length: 50_000 }, (_, i) => ({
        lat: Number((30 + i / 1e6).toFixed(6)),
        lng: 104.123456,
      })),
    )
    const bytes = Buffer.byteLength(JSON.stringify(large))
    const count = Math.floor(ROUTE_MEMORY_BYTES / bytes) + 1
    for (let i = 0; i < count; i++) cache.setPath(`route-path:large:${i}`, large)
    database.db.delete(geoCache).run()
    expect(cache.getPath("route-path:large:0")).toBeUndefined()
    expect(cache.getPath(`route-path:large:${count - 1}`)).toEqual(large)
  })

  it("does not retain a single oversized object in memory", () => {
    const cache = new GeoCache(database, "mock", () => now, 500, 10)
    cache.set("large", "larger-than-ten-bytes", 1000)
    database.db.delete(geoCache).where(eq(geoCache.key, "mock:large")).run()
    expect(cache.get("large")).toBeUndefined()
  })
})
