import { mkdtempSync, rmdirSync, unlinkSync } from "node:fs"
import { createServer, request, type Server } from "node:http"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { getRequestListener } from "@hono/node-server"
import { OptimizeResponseSchema, PathResponseSchema } from "@route-atlas/core"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { createApp } from "../app"
import { createDatabase, type ServerDatabase } from "../db/client"
import { apiUsage, geoCache } from "../db/schema"
import { parseServerEnv } from "../env"
import { A, B, C } from "../geo/fixtures/routes"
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
    expect((await post("path", { ...pathBody, mode: "transit" })).status).toBe(400)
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
