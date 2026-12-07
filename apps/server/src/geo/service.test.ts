import { mkdtempSync, rmdirSync, unlinkSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { eq } from "drizzle-orm"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { createDatabase, type ServerDatabase } from "../db/client"
import { apiUsage, geoCache, legCache } from "../db/schema"
import { parseServerEnv } from "../env"
import { coordinateKey, GEO_TTL, GeoCache, legKey, routeTtl, suggestKey } from "./cache"
import { suggestionResponse } from "./fixtures/tencent"
import { QuotaExceeded } from "./provider"
import { GeoQuota, shanghaiDay } from "./quota"
import { createGeoService } from "./service"

const A = { lat: 30.663519, lng: 104.053628 }
const B = { lat: 30.641741, lng: 104.049256 }
const C = { lat: 30.657315, lng: 104.065846 }
let database: ServerDatabase
let directory: string
let filename: string

beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), "route-atlas-geo-"))
  filename = join(directory, "geo.sqlite")
  database = createDatabase(`file:${filename}`)
})

afterEach(() => {
  database?.close()
  // Closing SQLite removes its WAL/SHM companions. No recursive filesystem deletion is needed.
  unlinkSync(filename)
  rmdirSync(directory)
  vi.restoreAllMocks()
})

function env(limits: Record<string, string> = {}) {
  return parseServerEnv({
    SESSION_SECRET: "test-session-secret-at-least-thirty-two-characters",
    GEO_PROVIDER: "tencent",
    TENCENT_WS_KEY: "test-key",
    TENCENT_WS_SK: "test-sk",
    ...limits,
  })
}

function fakeFetch(payload: unknown) {
  return vi.fn<typeof globalThis.fetch>().mockImplementation(async () => Response.json(payload))
}

describe("persistent geographic cache and quota", () => {
  it("normalizes text and rounded coordinates, while preserving mode, direction and near bias", () => {
    expect(suggestKey("  ABC ", { region: " City " })).toBe(suggestKey("abc", { region: "city" }))
    expect(suggestKey("x", { near: A })).not.toBe(suggestKey("x", { near: B }))
    expect(coordinateKey(A)).toBe("30.66352,104.05363")
    expect(legKey("walking", A, B)).not.toBe(legKey("walking", B, A))
    expect(legKey("walking", A, B)).not.toBe(legKey("driving", A, B))
  })

  it("hits memory and SQLite after recreation, with no extra usage", async () => {
    const fetch = fakeFetch(suggestionResponse)
    const first = createGeoService(database, env(), { fetch })
    await first.suggest("  ABC ", { region: " City " })
    await first.suggest("abc", { region: "city" })
    const restarted = createGeoService(database, env(), { fetch })
    await restarted.suggest("ABC", { region: "City" })
    expect(fetch).toHaveBeenCalledOnce()
    expect(database.db.select().from(apiUsage).all()).toMatchObject([
      { service: "suggest", count: 1 },
    ])
  })

  it("shares concurrent misses instead of consuming quota twice", async () => {
    const fetch = fakeFetch(suggestionResponse)
    const service = createGeoService(database, env(), { fetch })
    const [first, second] = await Promise.all([service.suggest("A"), service.suggest("A")])
    expect(first).toEqual(second)
    expect(fetch).toHaveBeenCalledOnce()
  })

  it("expires both memory and persisted values at the configured boundary", () => {
    let now = 1000
    const cache = new GeoCache(database, "test", () => now)
    cache.set("one", [1], GEO_TTL.suggest)
    cache.setLeg(legKey("walking", A, B), { distanceM: 100, durationS: 80 })
    now += routeTtl("walking") - 1
    expect(cache.get("one")).toEqual([1])
    expect(cache.getLeg(legKey("walking", A, B))).toEqual({ distanceM: 100, durationS: 80 })
    now = 1000 + GEO_TTL.suggest
    expect(cache.get("one")).toBeUndefined()
    expect(
      new GeoCache(database, "test", () => now).getLeg(legKey("walking", A, B)),
    ).toBeUndefined()
    expect(database.db.select().from(geoCache).all()).toEqual([])
    expect(database.db.select().from(legCache).all()).toEqual([])
  })

  it("evicts the least recently read memory entry and separates mock/real providers", () => {
    const cache = new GeoCache(database, "mock", Date.now, 2)
    cache.set("a", 1, 100_000)
    cache.set("b", 2, 100_000)
    expect(cache.get("a")).toBe(1)
    cache.set("c", 3, 100_000)
    database.db.delete(geoCache).where(eq(geoCache.key, "mock:b")).run()
    expect(cache.get("b")).toBeUndefined()
    expect(cache.get("a")).toBe(1)
    expect(new GeoCache(database, "tencent").get("a")).toBeUndefined()
  })

  it("uses Shanghai calendar days and reserves matrix pairs transactionally", () => {
    let now = Date.parse("2026-12-05T15:59:59Z")
    const quota = new GeoQuota(database, { suggest: 2, reverse: 2, matrix: 4 }, () => now)
    expect(shanghaiDay(now)).toBe("2026-12-05")
    quota.consume("matrix", 4)
    expect(() => quota.consume("matrix", 1)).toThrow(QuotaExceeded)
    expect(database.db.select().from(apiUsage).get()?.count).toBe(4)
    now += 1_000
    expect(shanghaiDay(now)).toBe("2026-12-06")
    quota.consume("matrix", 1)
    expect(database.db.select().from(apiUsage).all()).toHaveLength(2)
  })

  it("atomically reserves one shared budget across SQLite connections without partial reservations", async () => {
    const secondDatabase = createDatabase(`file:${filename}`)
    try {
      const limits = { suggest: 2, reverse: 2, matrix: 9, "route:driving": 3 }
      const first = new GeoQuota(database, limits)
      const second = new GeoQuota(secondDatabase, limits)
      const attempts = await Promise.allSettled(
        Array.from({ length: 20 }, (_, i) =>
          Promise.resolve().then(() => (i % 2 ? first : second).consume("route:driving")),
        ),
      )
      expect(attempts.filter((attempt) => attempt.status === "fulfilled")).toHaveLength(3)
      expect(database.db.select().from(apiUsage).get()).toMatchObject({
        service: "route:driving",
        count: 3,
      })
      first.consume("matrix", 4)
      expect(() => second.consume("matrix", 6)).toThrow(QuotaExceeded)
      expect(
        database.db.select().from(apiUsage).where(eq(apiUsage.service, "matrix")).get()?.count,
      ).toBe(4)
      second.consume("matrix", 5)
      expect(
        database.db.select().from(apiUsage).where(eq(apiUsage.service, "matrix")).get()?.count,
      ).toBe(9)
      for (const units of [0, -1, 0.5, Number.NaN])
        expect(() => first.consume("matrix", units)).toThrow("Invalid quota reservation")
    } finally {
      secondDatabase.close()
    }
  })

  it("rejects search at a local limit but still serves a cached result", async () => {
    const fetch = fakeFetch(suggestionResponse)
    const service = createGeoService(database, env({ GEO_DAILY_LIMIT_SUGGEST: "1" }), { fetch })
    await service.suggest("a")
    await expect(service.suggest("b")).rejects.toMatchObject({ code: "GEO_QUOTA" })
    await expect(service.suggest("a")).resolves.toHaveLength(1)
    expect(fetch).toHaveBeenCalledOnce()
  })

  it("persists 121 across service recreation and permits requests after midnight", async () => {
    let now = Date.parse("2026-12-05T15:59:59Z")
    const fetch = fakeFetch({ status: 121 })
    const service = createGeoService(database, env(), { fetch, now: () => now })
    await expect(service.suggest("a")).rejects.toBeInstanceOf(QuotaExceeded)
    const restarted = createGeoService(database, env(), { fetch, now: () => now })
    await expect(restarted.suggest("b")).rejects.toBeInstanceOf(QuotaExceeded)
    expect(fetch).toHaveBeenCalledOnce()
    now += 1000
    fetch.mockImplementation(async () => Response.json(suggestionResponse))
    await expect(restarted.suggest("b")).resolves.toHaveLength(1)
    expect(fetch).toHaveBeenCalledTimes(2)
  })

  it("returns estimates after 121, stops further upstream pairs, and does not cache estimates", async () => {
    const fetch = fakeFetch({ status: 121 })
    const service = createGeoService(database, env(), { fetch })
    const result = await service.legs("driving", [A, B, C])
    expect(result).toHaveLength(2)
    expect(result.every((leg) => leg.source === "estimate" && leg.durationS > 0)).toBe(true)
    expect(fetch).toHaveBeenCalledOnce()
    expect(database.db.select().from(legCache).all()).toHaveLength(0)
  })

  it("caches road pairs and uses just the needed directed pairs", async () => {
    const fetch = fakeFetch({
      status: 0,
      result: { rows: [{ elements: [{ distance: 2500, duration: 300 }] }] },
    })
    const service = createGeoService(database, env(), { fetch })
    expect(await service.legs("driving", [A, B, C])).toEqual([
      { distanceM: 2500, durationS: 300, source: "road" },
      { distanceM: 2500, durationS: 300, source: "road" },
    ])
    await createGeoService(database, env(), { fetch }).legs("driving", [A, B, C])
    expect(fetch).toHaveBeenCalledTimes(2)
    expect(database.db.select().from(apiUsage).get()).toMatchObject({ service: "matrix", count: 2 })
  })

  it("uses cached road values even when other uncached legs need to fall back", async () => {
    const cache = new GeoCache(database, "tencent")
    cache.setLeg(legKey("walking", B, C), { distanceM: 500, durationS: 600 })
    const service = createGeoService(database, env({ GEO_DAILY_LIMIT_MATRIX_PAIRS: "0" }), {
      fetch: fakeFetch({}),
    })
    expect((await service.legs("walking", [A, B, C])).map((leg) => leg.source)).toEqual([
      "estimate",
      "road",
    ])
  })

  it("falls back on malformed road responses and network failures", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {})
    const fetch = fakeFetch({
      status: 0,
      result: { rows: [{ elements: [{ distance: 10, status: 4 }] }] },
    })
    const service = createGeoService(database, env(), { fetch })
    expect((await service.legs("walking", [A, B]))[0].source).toBe("estimate")
    fetch.mockRejectedValue(new Error("upstream unavailable"))
    expect((await service.legs("walking", [B, A]))[0].source).toBe("estimate")
  })

  it("mock search, reverse, batch and matrices are deterministic and do not consume real quota", async () => {
    const fetch = fakeFetch({})
    const service = createGeoService(database, env({ GEO_PROVIDER: "mock" }), { fetch })
    expect(await service.suggest("宽窄", { region: "成都" })).toHaveLength(1)
    expect(await service.suggest("外滩", { region: "上海" })).toHaveLength(1)
    expect(await service.reverse(A)).toMatchObject({ name: "宽窄巷子", source: "mock" })
    const result = await service.resolveBatch(["公园", "宽窄", "missing"], "成都")
    expect(result.map((row) => row.candidates.length)).toEqual([3, 1, 0])
    expect((await service.legs("bicycling", [A, B]))[0].source).toBe("estimate")
    expect(await service.regions("成都")).toHaveLength(1)
    expect(fetch).not.toHaveBeenCalled()
    expect(database.db.select().from(apiUsage).all()).toEqual([])
  })
})
