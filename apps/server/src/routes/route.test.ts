import { mkdtempSync, rmdirSync, unlinkSync } from "node:fs"
import { createServer, request, type Server } from "node:http"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { getRequestListener } from "@hono/node-server"
import { LegsResponseSchema, OptimizeResponseSchema, PathResponseSchema } from "@route-atlas/core"
import { estimateLeg } from "@route-atlas/core/geo"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { createApp } from "../app"
import { createDatabase, type ServerDatabase } from "../db/client"
import { apiUsage, geoCache, legCache } from "../db/schema"
import { parseServerEnv } from "../env"
import { A, B, C, routeResponse, transitPlan } from "../geo/fixtures/routes"
import { createMockGeoProvider, mockRoute } from "../geo/mock"
import { RouteScheduler } from "../geo/scheduler"
import { createGeoService } from "../geo/service"

const env = parseServerEnv({
  NODE_ENV: "test",
  SESSION_SECRET: "test-session-secret-at-least-thirty-two-characters",
  GEO_PROVIDER: "mock",
})
const pathBody = { mode: "walking", points: [A, B, C] }
const optimizeBody = {
  mode: "walking",
  points: [A, B, C].map((p, i) => ({ ...p, id: `p${i}` })),
  lockStart: true,
  lockEnd: false,
}
let database: ServerDatabase
let directory: string
let filename: string
let app: ReturnType<typeof createApp>
let now: number
let cookie: string
let server: Server | undefined
beforeEach(async () => {
  directory = mkdtempSync(join(tmpdir(), "route-atlas-route-http-"))
  filename = join(directory, "http.sqlite")
  database = createDatabase(`file:${filename}`)
  now = 1_800_000_000_000
  app = createApp({ env, database, now: () => now })
  cookie = await guest()
  vi.spyOn(console, "warn").mockImplementation(() => {})
})
afterEach(async () => {
  if (server) {
    const closed = new Promise<void>((resolve) => server?.close(() => resolve()))
    server.closeAllConnections()
    await closed
    server = undefined
  }
  await app.collab.destroy()
  database.close()
  unlinkSync(filename)
  rmdirSync(directory)
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
async function guest() {
  const response = await app.request("/api/auth/guest", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ locale: "en" }),
  })
  return response.headers.get("set-cookie")?.split(";")[0] ?? ""
}
function post(path: string, body: unknown, session = cookie) {
  return app.request(`/api/route/${path}`, {
    method: "POST",
    headers: { cookie: session, "content-type": "application/json" },
    body: JSON.stringify(body),
  })
}
async function replaceGeo(geo: ReturnType<typeof createGeoService>) {
  await app.collab.destroy()
  app = createApp({ env, database, now: () => now, geo })
}

describe("M13 transit HTTP contract", () => {
  it("returns deterministic walk/subway/walk geometry and leaves a failed adjacent pair in place", async () => {
    const provider = createMockGeoProvider({
      fault: (_mode, from) => (from.lat === B.lat ? "no_route" : undefined),
    })
    const matrix = vi.spyOn(provider, "matrix")
    await replaceGeo(createGeoService(database, env, { provider, now: () => now }))
    const body = { mode: "transit", points: [A, B, C] }
    const response = await post("path", body)
    expect(response.status).toBe(200)
    const { legs } = PathResponseSchema.parse(await response.json())
    expect(legs).toMatchObject([
      {
        ...mockRoute("transit", A, B),
        geometrySource: "mock",
        source: "estimate",
        transitSteps: [
          { kind: "walk" },
          { kind: "ride", vehicle: "SUBWAY", color: "#00847F" },
          { kind: "walk" },
        ],
      },
      { geometrySource: "unavailable", path: null, reason: "no_route", source: "estimate" },
    ])
    expect(legs[1]).not.toHaveProperty("transitSteps")
    const again = PathResponseSchema.parse(await (await post("path", body)).json())
    expect(again.legs).toEqual(legs)
    expect(mockRoute("transit", B, A)).not.toEqual(mockRoute("transit", A, B))
    expect(database.db.select().from(geoCache).all()).toHaveLength(1)
    expect(matrix).not.toHaveBeenCalled()
  })

  it("bills a shared transit miss and its retry, serves cached legs, and optimizes wholly by estimate", async () => {
    const tencentEnv = {
      ...env,
      GEO_PROVIDER: "tencent" as const,
      TENCENT_WS_KEY: "test-key",
      TENCENT_WS_SK: "test-sk",
      GEO_DAILY_LIMIT_ROUTE_TRANSIT: 2,
    }
    const fetch = vi
      .fn<typeof globalThis.fetch>()
      .mockResolvedValueOnce(Response.json({ status: 120 }))
      .mockImplementation(async (url) =>
        Response.json(
          new URL(String(url)).pathname === "/ws/direction/v1/transit/"
            ? { status: 0, result: { routes: [transitPlan] } }
            : routeResponse,
        ),
      )
    const sleep = vi.fn().mockResolvedValue(undefined)
    await replaceGeo(
      createGeoService(database, tencentEnv, {
        now: () => now,
        fetch,
        sleep,
        routeScheduler: new RouteScheduler(1000, 1),
      }),
    )
    const body = { mode: "transit", points: [A, B, C] }
    const summaries = async () =>
      LegsResponseSchema.parse(await (await post("legs", body)).json()).legs
    const before = await summaries()
    expect(before).toEqual(
      body.points.slice(1).map((to, i) => {
        const { distanceM, durationS } = estimateLeg("transit", body.points[i], to)
        return {
          distanceM: Math.round(distanceM),
          durationS: Math.round(durationS),
          source: "estimate",
        }
      }),
    )
    expect(fetch).not.toHaveBeenCalled()

    const [first, duplicate] = await Promise.all([
      post("path", { ...body, points: [A, B] }),
      post("path", { ...body, points: [A, B] }),
    ])
    const result = PathResponseSchema.parse(await first.json())
    expect(PathResponseSchema.parse(await duplicate.json())).toEqual(result)
    expect(result.legs[0]).toMatchObject({
      geometrySource: "road",
      distanceM: 2250,
      durationS: 1110,
      expiresAt: now + 15 * 60_000,
    })
    const mixed = await post("path", body)
    expect(mixed.status).toBe(200)
    expect(PathResponseSchema.parse(await mixed.json()).legs).toMatchObject([
      result.legs[0],
      { geometrySource: "unavailable", source: "estimate", reason: "quota" },
    ])
    expect(await summaries()).toEqual([
      { distanceM: 2250, durationS: 1110, source: "road" },
      before[1],
    ])
    const optimization = await post("optimize", { ...optimizeBody, mode: "transit" })
    expect(optimization.status).toBe(200)
    const optimized = OptimizeResponseSchema.parse(await optimization.json())
    expect(optimized.source).toBe("estimate")
    const byId = new Map(optimizeBody.points.map((point) => [point.id, point]))
    for (const [ids, totals] of [
      [optimizeBody.points.map((point) => point.id), optimized.before],
      [optimized.order, optimized.after],
    ] as const) {
      const points = ids.map((id) => {
        const point = byId.get(id)
        if (!point) throw new Error("Unknown stop in optimized order")
        return point
      })
      const estimates = points.slice(1).map((to, i) => estimateLeg("transit", points[i], to))
      expect(totals.distanceM).toBeCloseTo(estimates.reduce((sum, cell) => sum + cell.distanceM, 0))
      expect(totals.durationS).toBeCloseTo(estimates.reduce((sum, cell) => sum + cell.durationS, 0))
    }
    expect(fetch.mock.calls.map(([url]) => new URL(String(url)).pathname)).toEqual([
      "/ws/direction/v1/transit/",
      "/ws/direction/v1/transit/",
    ])
    expect(sleep).toHaveBeenCalledExactlyOnceWith(1000)
    expect(database.db.select().from(apiUsage).all()).toMatchObject([
      { service: "route:transit", count: 2 },
    ])
    expect(database.db.select().from(legCache).all()).toEqual([])
    expect(
      PathResponseSchema.parse(
        await (await post("path", { points: [A, B], mode: "walking" })).json(),
      ).legs[0],
    ).toMatchObject({ geometrySource: "road" })
    now += 15 * 60_000
    expect(await summaries()).toEqual(before)
    expect(fetch).toHaveBeenCalledTimes(3)
  })
})

describe("M6 route HTTP contract", () => {
  it.each(["path", "optimize"])(
    "requires a valid guest for %s, not a public upstream proxy",
    async (path) => {
      const response = await post(path, path === "path" ? pathBody : optimizeBody, "")
      expect(response.status).toBe(401)
      expect(await response.json()).toMatchObject({ error: { code: "UNAUTHORIZED" } })
      expect((await post(path, { url: "https://example.com", mode: "walking" })).status).toBe(400)
    },
  )

  it("returns one path result per directed adjacent pair and a valid optimize response", async () => {
    const response = await post("path", pathBody)
    expect(response.status).toBe(200)
    const body = PathResponseSchema.parse(await response.json())
    expect(body.legs).toHaveLength(2)
    expect(body.legs[0]).toMatchObject({
      ...mockRoute("walking", A, B),
      geometrySource: "mock",
      source: "estimate",
    })
    const optimized = await post("optimize", optimizeBody)
    expect(optimized.status).toBe(200)
    expect(OptimizeResponseSchema.parse(await optimized.json()).order).toHaveLength(3)
  })

  it.each(["no_route", "quota", "upstream"] as const)(
    "returns HTTP 200 for partial %s, not an all-day error",
    async (fault) => {
      const provider = createMockGeoProvider({
        fault: (_mode, from) => (from.lat === B.lat ? fault : undefined),
      })
      await replaceGeo(createGeoService(database, env, { provider }))
      const response = await post("path", pathBody)
      expect(response.status).toBe(200)
      expect(PathResponseSchema.parse(await response.json()).legs).toMatchObject([
        { geometrySource: "mock" },
        { geometrySource: "unavailable", path: null, reason: fault },
      ])
    },
  )

  it.each(["path", "optimize"])(
    "enforces a twelve-per-minute %s limit per uid, not globally",
    async (path) => {
      const body = path === "path" ? pathBody : optimizeBody
      for (let i = 0; i < 12; i++) expect((await post(path, body)).status).toBe(200)
      const limited = await post(path, body)
      expect(limited.status).toBe(429)
      expect(await limited.json()).toMatchObject({ error: { code: "RATE_LIMITED" } })
      expect((await post(path, body, await guest())).status).toBe(200)
      now += 60_000
      expect((await post(path, body)).status).toBe(200)
    },
  )

  it.each(["path", "optimize"])("keeps the shared 64-KiB request bound for %s", async (path) => {
    const body = path === "path" ? pathBody : optimizeBody
    const response = await post(path, { ...body, padding: "x".repeat(64 * 1024) })
    expect(response.status).toBe(413)
    expect(await response.json()).toMatchObject({ error: { code: "PAYLOAD_TOO_LARGE" } })
  })

  it("validates mode, count, coordinates, unique ids and lock flags", async () => {
    for (const points of [[A], Array(42).fill(A), [A, { lat: 91, lng: 104 }]])
      expect((await post("path", { mode: "walking", points })).status).toBe(400)
    expect((await post("path", { ...pathBody, mode: "flying" })).status).toBe(400)
    expect(
      (await post("optimize", { ...optimizeBody, points: Array(3).fill(optimizeBody.points[0]) }))
        .status,
    ).toBe(400)
    expect((await post("optimize", { ...optimizeBody, lockStart: undefined })).status).toBe(400)
  })

  it.each([false, true])(
    "actual HTTP disconnection cancels upstream and queued work (chunked=%s)",
    async (chunked) => {
      const tencentEnv = parseServerEnv({
        NODE_ENV: "test",
        SESSION_SECRET: env.SESSION_SECRET,
        GEO_PROVIDER: "tencent",
        TENCENT_WS_KEY: "test-key",
        TENCENT_WS_SK: "test-sk",
      })
      let started!: () => void
      const onStart = new Promise<void>((resolve) => {
        started = resolve
      })
      let aborted!: () => void
      const onAbort = new Promise<void>((resolve) => {
        aborted = resolve
      })
      const fetch = vi.fn<typeof globalThis.fetch>().mockImplementation(
        (_url, options) =>
          new Promise((_resolve, reject) => {
            const signal = options?.signal
            signal?.addEventListener(
              "abort",
              () => {
                aborted()
                reject(new Error("cancelled"))
              },
              { once: true },
            )
            started()
          }),
      )
      const geo = createGeoService(database, tencentEnv, {
        fetch,
        routeScheduler: new RouteScheduler(1, 1),
      })
      let completed!: () => void
      const onComplete = new Promise<void>((resolve) => {
        completed = resolve
      })
      const originalPath = geo.path.bind(geo)
      vi.spyOn(geo, "path").mockImplementation(async (...args) => {
        const value = await originalPath(...args)
        completed()
        return value
      })
      await replaceGeo(geo)
      // Match production's Node adapter request/response wrappers, and restore them after the test.
      vi.stubGlobal("Request", globalThis.Request)
      vi.stubGlobal("Response", globalThis.Response)
      server = createServer(getRequestListener(app.fetch))
      await new Promise<void>((resolve) => server?.listen(0, "127.0.0.1", resolve))
      const address = server.address()
      if (!address || typeof address === "string") throw new Error("Missing test listener")
      const body = JSON.stringify(pathBody)
      const outgoing = request({
        hostname: "127.0.0.1",
        port: address.port,
        path: "/api/route/path",
        method: "POST",
        headers: {
          cookie,
          "content-type": "application/json",
          ...(chunked
            ? { "transfer-encoding": "chunked" }
            : { "content-length": Buffer.byteLength(body) }),
        },
      })
      outgoing.on("error", () => {})
      outgoing.end(body)
      await onStart
      outgoing.destroy()
      await onAbort
      await onComplete
      expect(fetch).toHaveBeenCalledOnce()
      expect(fetch.mock.calls[0][1]?.signal?.aborted).toBe(true)
      expect(database.db.select().from(apiUsage).get()).toMatchObject({
        service: "route:walking",
        count: 1,
      })
      expect(database.db.select().from(geoCache).all()).toEqual([])
    },
  )
})
