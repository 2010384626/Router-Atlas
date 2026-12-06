import { mkdtempSync, rmdirSync, unlinkSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { LegsResponseSchema, ResolveBatchResponseSchema } from "@route-atlas/core"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { createApp } from "../app"
import { createDatabase, type ServerDatabase } from "../db/client"
import { parseServerEnv } from "../env"
import { createGeoService } from "../geo/service"

const A = { lat: 30.663519, lng: 104.053628 }
const B = { lat: 30.641741, lng: 104.049256 }
const env = parseServerEnv({
  NODE_ENV: "test",
  SESSION_SECRET: "test-session-secret-at-least-thirty-two-characters",
  GEO_PROVIDER: "mock",
})
let database: ServerDatabase
let directory: string
let filename: string
let now = 1_800_000_000_000
let app: ReturnType<typeof createApp>
let cookie: string

beforeEach(async () => {
  directory = mkdtempSync(join(tmpdir(), "route-atlas-geo-http-"))
  filename = join(directory, "http.sqlite")
  database = createDatabase(`file:${filename}`)
  app = createApp({ env, database, now: () => now })
  const response = await app.request("/api/auth/guest", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ locale: "en" }),
  })
  cookie = response.headers.get("set-cookie")?.split(";")[0] ?? ""
})

afterEach(() => {
  database.close()
  unlinkSync(filename)
  rmdirSync(directory)
})

function get(path: string) {
  return app.request(`/api${path}`, { headers: { cookie } })
}

function post(path: string, body: unknown) {
  return app.request(`/api${path}`, {
    method: "POST",
    headers: { cookie, "content-type": "application/json" },
    body: JSON.stringify(body),
  })
}

describe("geographic HTTP endpoints", () => {
  it("requires a session for all geographic services", async () => {
    for (const path of ["/geo/suggest?q=a", "/geo/reverse?lat=30&lng=104", "/geo/regions?q=a"]) {
      expect((await app.request(`/api${path}`)).status).toBe(401)
    }
    expect((await app.request("/api/geo/resolve-batch", { method: "POST" })).status).toBe(401)
    expect((await app.request("/api/route/legs", { method: "POST" })).status).toBe(401)
  })

  it("serves mock suggestions, reverse, city search, batch candidates and ordered legs", async () => {
    const suggestion = await get(
      `/geo/suggest?${new URLSearchParams({ q: "宽窄", region: "成都" })}`,
    )
    expect(suggestion.status).toBe(200)
    expect(await suggestion.json()).toMatchObject([{ name: "宽窄巷子", ...A }])
    expect(await (await get(`/geo/reverse?lat=${A.lat}&lng=${A.lng}`)).json()).toMatchObject({
      name: "宽窄巷子",
    })
    expect(
      await (await get(`/geo/regions?${new URLSearchParams({ q: "上海" })}`)).json(),
    ).toMatchObject([{ name: "上海" }])
    const batch = await post("/geo/resolve-batch", {
      lines: [" 宽窄 ", "公园", "", "missing"],
      region: "成都",
    })
    expect(
      ResolveBatchResponseSchema.parse(await batch.json()).map((row) => row.candidates.length),
    ).toEqual([1, 3, 0])
    const response = await post("/route/legs", { mode: "walking", points: [A, B, A] })
    expect(response.status).toBe(200)
    const body = LegsResponseSchema.parse(await response.json())
    expect(body.legs).toHaveLength(2)
    expect(body.legs[0]).toMatchObject({ source: "estimate" })
    expect(body.legs[0].distanceM).toBeGreaterThan(0)
  })

  it.each([
    "/geo/suggest?q=",
    "/geo/suggest?q=a&lat=30",
    "/geo/reverse?lat=&lng=104",
    "/geo/reverse?lat=%20&lng=104",
    "/geo/reverse?lat=NaN&lng=104",
    "/geo/reverse?lat=91&lng=104",
    "/geo/regions",
  ])("rejects invalid geographic query %s", async (path) => {
    const response = await get(path)
    expect(response.status).toBe(400)
    expect(await response.json()).toMatchObject({ error: { code: "INVALID_REQUEST" } })
  })

  it("validates batch and leg bodies using the shared schemas", async () => {
    expect((await post("/geo/resolve-batch", { lines: Array(31).fill("x") })).status).toBe(400)
    expect((await post("/route/legs", { mode: "transit", points: [A, B] })).status).toBe(400)
    expect((await post("/route/legs", { mode: "walking", points: [A] })).status).toBe(400)
    const batch = await post("/geo/resolve-batch", { lines: ["x".repeat(100)] })
    expect(ResolveBatchResponseSchema.parse(await batch.json())[0].line).toHaveLength(60)
  })

  it.each([
    ["suggest", 60],
    ["reverse", 60],
    ["resolve-batch", 6],
    ["legs", 60],
  ] as const)("enforces %s sliding-window rate limits", async (service, maximum) => {
    const request = () => {
      if (service === "suggest") return get("/geo/suggest?q=a")
      if (service === "reverse") return get("/geo/reverse?lat=30&lng=104")
      if (service === "resolve-batch") return post("/geo/resolve-batch", { lines: ["a"] })
      return post("/route/legs", { mode: "walking", points: [A, B] })
    }
    for (let count = 0; count < maximum; count++) expect((await request()).status).toBe(200)
    const denied = await request()
    expect(denied.status).toBe(429)
    expect(await denied.json()).toMatchObject({ error: { code: "RATE_LIMITED" } })
    now += 60_000
    expect((await request()).status).toBe(200)
  })

  it("returns GEO_QUOTA for search while route legs degrade successfully", async () => {
    const tencentEnv = parseServerEnv({
      SESSION_SECRET: env.SESSION_SECRET,
      GEO_PROVIDER: "tencent",
      TENCENT_WS_KEY: "test-key",
      TENCENT_WS_SK: "test-sk",
    })
    const fetch = vi
      .fn<typeof globalThis.fetch>()
      .mockImplementation(async () => Response.json({ status: 121 }))
    const geo = createGeoService(database, tencentEnv, { fetch })
    app = createApp({ env: tencentEnv, database, geo, now: () => now })
    const response = await get("/geo/suggest?q=a")
    expect(response.status).toBe(503)
    expect(await response.json()).toMatchObject({ error: { code: "GEO_QUOTA" } })
    const legs = await post("/route/legs", { mode: "driving", points: [A, B] })
    expect(legs.status).toBe(200)
    expect(await legs.json()).toMatchObject({ legs: [{ source: "estimate" }] })
  })
})
