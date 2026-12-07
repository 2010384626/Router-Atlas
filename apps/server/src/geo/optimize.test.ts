import { mkdtempSync, rmdirSync, unlinkSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { type OptimizeBody, OptimizeResponseSchema } from "@route-atlas/core"
import { estimateLeg } from "@route-atlas/core/geo"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { createDatabase, type ServerDatabase } from "../db/client"
import { apiUsage, legCache } from "../db/schema"
import { parseServerEnv } from "../env"
import { GeoCache, legKey, routeTtl } from "./cache"
import { A, B, C } from "./fixtures/routes"
import { createMockGeoProvider } from "./mock"
import { type Cell, type GeoProvider, QuotaExceeded, UpstreamError } from "./provider"
import { createGeoService, GeoService } from "./service"

let database: ServerDatabase
let filename: string
let directory: string
let now: number
beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), "route-atlas-optimize-"))
  filename = join(directory, "routes.sqlite")
  database = createDatabase(`file:${filename}`)
  now = 1_800_000_000_000
  vi.spyOn(console, "warn").mockImplementation(() => {})
})
afterEach(() => {
  database.close()
  unlinkSync(filename)
  rmdirSync(directory)
  vi.restoreAllMocks()
})
const input: OptimizeBody = {
  mode: "driving",
  points: [A, B, C].map((point, i) => ({ ...point, id: `p${i}` })),
  lockStart: true,
  lockEnd: false,
}
// Fastest is p0 -> p2 -> p1, but longer in metres. Preserve the asymmetric costs.
const matrix: Cell[][] = [
  [
    { distanceM: 0, durationS: 0 },
    { distanceM: 100, durationS: 100 },
    { distanceM: 300, durationS: 10 },
  ],
  [
    { distanceM: 500, durationS: 110 },
    { distanceM: 0, durationS: 0 },
    { distanceM: 100, durationS: 100 },
  ],
  [
    { distanceM: 600, durationS: 120 },
    { distanceM: 300, durationS: 20 },
    { distanceM: 0, durationS: 0 },
  ],
]
function setup() {
  const provider: GeoProvider = { ...createMockGeoProvider(), kind: "tencent" }
  const load = vi.spyOn(provider, "matrix").mockResolvedValue(matrix)
  const route = vi.spyOn(provider, "route")
  const cache = new GeoCache(database, "tencent", () => now)
  return { load, route, cache, service: new GeoService(provider, cache, () => now) }
}

describe("optimization uses one coherent directed matrix", () => {
  it("uses asymmetric time costs but reports both totals from the same matrix", async () => {
    const { service, load, route } = setup()
    expect(OptimizeResponseSchema.parse(await service.optimize(input))).toEqual({
      order: ["p0", "p2", "p1"],
      before: { distanceM: 200, durationS: 200 },
      after: { distanceM: 600, durationS: 30 },
      improved: true,
      source: "road",
    })
    expect(load).toHaveBeenCalledExactlyOnceWith("driving", [A, B, C], [A, B, C])
    expect(route).not.toHaveBeenCalled()
  })

  it("loads a complete matrix on any miss, caches all cells and reuses all-valid matrices", async () => {
    const { service, load, cache } = setup()
    cache.setLeg(legKey("driving", A, B), { distanceM: 99999, durationS: 99999 })
    const first = await service.optimize(input)
    expect(first.before).toEqual({ distanceM: 200, durationS: 200 })
    expect(database.db.select().from(legCache).all()).toHaveLength(9)
    expect(await service.optimize(input)).toEqual(first)
    expect(load).toHaveBeenCalledOnce()
    now += routeTtl("driving")
    await service.optimize(input)
    expect(load).toHaveBeenCalledTimes(2)
  })

  it("coalesces multiple clients' identical missing matrices", async () => {
    const { service, load } = setup()
    const [a, b] = await Promise.all([service.optimize(input), service.optimize(input)])
    expect(a).toEqual(b)
    expect(load).toHaveBeenCalledOnce()
  })

  it.each([26, 40])("uses estimates for %i points without any route/matrix call", async (count) => {
    const { service, route, load } = setup()
    const points = Array.from({ length: count }, (_, i) => ({
      id: `p${i}`,
      lat: 30 + i / 1000,
      lng: 104,
    }))
    const result = await service.optimize({ ...input, points, lockEnd: true })
    expect(result.source).toBe("estimate")
    expect(result.order).toHaveLength(count)
    expect(result.order[0]).toBe("p0")
    expect(result.order[count - 1]).toBe(`p${count - 1}`)
    expect(route).not.toHaveBeenCalled()
    expect(load).not.toHaveBeenCalled()
  })

  it.each(["shape", "missing", "negative", "infinite", "sentinel", "quota", "upstream"])(
    "replaces the entire invalid/unavailable %s matrix with estimates",
    async (failure) => {
      const { service, cache, load } = setup()
      cache.setLeg(legKey("driving", A, B), { distanceM: 1, durationS: 1 })
      const bad = structuredClone(matrix)
      if (failure === "shape") bad.pop()
      if (failure === "missing") bad[1].pop()
      if (failure === "negative") bad[1][2].durationS = -1
      if (failure === "infinite") bad[1][2].durationS = Number.POSITIVE_INFINITY
      if (failure === "sentinel") bad[1][2].durationS = 2_147_483_647
      if (failure === "quota") load.mockRejectedValue(new QuotaExceeded())
      else if (failure === "upstream") load.mockRejectedValue(new UpstreamError())
      else load.mockResolvedValue(bad)
      const result = await service.optimize(input)
      const first = estimateLeg("driving", A, B)
      const second = estimateLeg("driving", B, C)
      expect(result.source).toBe("estimate")
      expect(result.before.distanceM).toBeCloseTo(first.distanceM + second.distanceM)
      expect(result.before.durationS).toBeCloseTo(first.durationS + second.durationS)
      expect(database.db.select().from(legCache).all()).toHaveLength(1)
      expect(result.after.durationS).toBeLessThanOrEqual(result.before.durationS)
    },
  )

  it("bills n squared pairs, not route attempts, including on subsequent cache reuse", async () => {
    const env = parseServerEnv({
      SESSION_SECRET: "test-session-secret-at-least-thirty-two-characters",
      GEO_PROVIDER: "tencent",
      TENCENT_WS_KEY: "test-key",
      TENCENT_WS_SK: "test-sk",
    })
    const fetch = vi.fn<typeof globalThis.fetch>().mockImplementation(async () =>
      Response.json({
        status: 0,
        result: {
          rows: matrix.map((row) => ({
            elements: row.map((cell) => ({ distance: cell.distanceM, duration: cell.durationS })),
          })),
        },
      }),
    )
    const service = createGeoService(database, env, { fetch, now: () => now })
    await service.optimize(input)
    await service.optimize(input)
    expect(fetch).toHaveBeenCalledOnce()
    expect(new URL(String(fetch.mock.calls[0][0])).pathname).toBe("/ws/distance/v1/matrix")
    expect(database.db.select().from(apiUsage).all()).toMatchObject([
      { service: "matrix", count: 9 },
    ])
  })
})
