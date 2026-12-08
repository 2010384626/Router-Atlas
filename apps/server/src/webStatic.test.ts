import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterEach, beforeEach, describe, expect, it } from "vitest"
import { createApp } from "./app"
import { createDatabase, type ServerDatabase } from "./db/client"
import { parseServerEnv } from "./env"

const HTML = '<!doctype html><html><body><div id="root">Fixture shell</div></body></html>'
const SCRIPT = 'console.log("fixture asset")'
let directory: string
let webDirectory: string
let database: ServerDatabase
let app: ReturnType<typeof createApp>

function fixture(path: string, value: string) {
  const target = join(webDirectory, path)
  const parent = join(target, "..")
  mkdirSync(parent, { recursive: true })
  writeFileSync(target, value)
}

function makeApp(mode: "production" | "development" | "test" = "production") {
  return createApp({
    env: parseServerEnv({
      NODE_ENV: mode,
      SESSION_SECRET: "static-hosting-test-secret-at-least-32-characters",
      PUBLIC_ORIGIN: "https://route-atlas.example",
      GEO_PROVIDER: "mock",
    }),
    database,
    webDirectory,
  })
}

beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), "route-atlas-static-"))
  webDirectory = join(directory, "web")
  fixture("index.html", HTML)
  fixture("assets/index-Ab12cd_3.js", SCRIPT)
  fixture("assets/index-Ab12cd_3.css", "body{margin:0}")
  fixture("assets/geist-Ab12cd_3.woff2", "fixture-font")
  fixture("assets/unhashed.js", SCRIPT)
  fixture("assets/page-Ab12cd_3.html", HTML)
  fixture("robots.txt", "User-agent: *")
  fixture(".env", "fixture-only-not-a-real-secret")
  fixture(".vite/manifest.json", '{"fixture":true}')
  fixture("api/missing", "reserved-api-file")
  fixture("collab/missing", "reserved-collab-file")
  database = createDatabase(":memory:")
  app = makeApp()
})

afterEach(async () => {
  await app.collab.destroy()
  database.close()
  rmSync(directory, { recursive: true, force: true })
})

async function expectNotHtml(path: string, method = "GET", cookie?: string) {
  const response = await app.request(path, {
    method,
    headers: cookie ? { cookie } : undefined,
  })
  expect(response.status).toBe(404)
  expect(response.headers.get("content-type")).toContain("application/json")
  expect(response.headers.get("cache-control")).toBe("no-store")
  if (method !== "HEAD") {
    expect(await response.json()).toMatchObject({ error: { code: "NOT_FOUND" } })
  }
}

describe("M10 production static hosting", () => {
  it.each([
    "/",
    "/index.html",
    "/trip/test-trip",
    "/trip/test-trip/go?day=test-day",
    "/join/test-invite",
    "/transfer/test-transfer",
    "/unknown-client-route",
    "/apiary",
    "/collaboration",
  ])("serves the SPA shell without an API session at %s", async (path) => {
    const response = await app.request(path)
    expect(response.status).toBe(200)
    expect(response.headers.get("content-type")).toContain("text/html")
    expect(response.headers.get("cache-control")).toBe("no-cache")
    expect(response.headers.get("x-content-type-options")).toBe("nosniff")
    expect(response.headers.has("set-cookie")).toBe(false)
    expect(await response.text()).toBe(HTML)
  })

  it.each([
    ["/assets/index-Ab12cd_3.js?v=1", "javascript", SCRIPT],
    ["/assets/index-Ab12cd_3.css", "text/css", "body{margin:0}"],
    ["/assets/geist-Ab12cd_3.woff2", "font/woff2", "fixture-font"],
  ])("serves fingerprinted assets with immutable caching at %s", async (path, type, content) => {
    const response = await app.request(path)
    expect(response.status).toBe(200)
    expect(response.headers.get("content-type")).toContain(type)
    expect(response.headers.get("cache-control")).toBe("public, max-age=31536000, immutable")
    expect(response.headers.get("x-content-type-options")).toBe("nosniff")
    expect(await response.text()).toBe(content)
  })

  it.each(["/robots.txt", "/assets/unhashed.js", "/assets/page-Ab12cd_3.html"])(
    "revalidates mutable resources and all HTML at %s",
    async (path) => {
      const response = await app.request(path)
      expect(response.status).toBe(200)
      expect(response.headers.get("cache-control")).toBe("no-cache")
      await response.arrayBuffer()
    },
  )

  it.each(["/", "/trip/test-trip/go", "/assets/index-Ab12cd_3.js"])(
    "supports HEAD without returning a body at %s",
    async (path) => {
      const response = await app.request(path, { method: "HEAD" })
      expect(response.status).toBe(200)
      expect(Number(response.headers.get("content-length"))).toBe(
        Buffer.byteLength(path.startsWith("/assets") ? SCRIPT : HTML),
      )
      expect(await response.text()).toBe("")
    },
  )

  it("retains the Node adapter's byte-range support", async () => {
    const response = await app.request("/assets/index-Ab12cd_3.js", {
      headers: { range: "bytes=0-6" },
    })
    expect(response.status).toBe(206)
    expect(response.headers.get("content-range")).toBe(`bytes 0-6/${Buffer.byteLength(SCRIPT)}`)
    expect(await response.text()).toBe(SCRIPT.slice(0, 7))
  })

  it("keeps health and unknown APIs JSON and never serves reserved files", async () => {
    const health = await app.request("/api/health")
    expect(health.status).toBe(200)
    expect(health.headers.get("cache-control")).toBe("no-store")
    expect(await health.json()).toMatchObject({ ok: true })
    // Hono decodes the route before matching; encoded API names retain API auth semantics.
    for (const path of ["/api/missing", "/%61pi/missing"]) {
      const unauthorized = await app.request(path)
      expect(unauthorized.status).toBe(401)
      expect(await unauthorized.json()).toMatchObject({ error: { code: "UNAUTHORIZED" } })
    }
    const guest = await app.request("/api/auth/guest", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ locale: "en" }),
    })
    const cookie = guest.headers.get("set-cookie")?.split(";")[0]
    expect(cookie).toBeTruthy()
    for (const path of ["/api", "/api/", "/api/missing", "/api/assets/index-Ab12cd_3.js"]) {
      await expectNotHtml(path, "GET", cookie)
    }
  })

  it.each([
    "/collab",
    "/collab/",
    "/collab/missing",
    "/%63ollab/missing",
    "/assets",
    "/assets/",
    "/assets/missing",
    "/assets/missing.js",
    "/favicon.ico",
    "/missing.json",
  ])("never falls back to HTML for a reserved path or missing asset at %s", async (path) => {
    await expectNotHtml(path)
  })

  it.each(["POST", "PUT", "PATCH", "DELETE", "OPTIONS"])(
    "does not serve static content for %s requests",
    async (method) => {
      await expectNotHtml("/trip/test-trip", method)
      await expectNotHtml("/assets/index-Ab12cd_3.js", method)
    },
  )

  it.each([
    "/.env",
    "/%2eenv",
    "/.vite/manifest.json",
    "/assets/..%2f.env",
    "/assets/%2e%2e%2f.env",
    "/assets/%252e%252e%252f.env",
    "/assets/%2e%2e%5c.env",
    "/%2fetc/passwd",
    "/assets/index-Ab12cd_3.js%00",
    "/assets/index-Ab12cd_3.js::$DATA",
    "/assets/%ZZ",
  ])("rejects hidden files, malformed paths and traversal at %s", async (path) => {
    await expectNotHtml(path)
  })

  it("rejects directory symlinks outside the static root, including sibling-prefix paths", async () => {
    const outside = join(directory, "web-private")
    mkdirSync(outside)
    writeFileSync(join(outside, "fixture.txt"), "not-public-fixture")
    writeFileSync(join(outside, "index.html"), "not-public-index")
    symlinkSync(
      outside,
      join(webDirectory, "escape"),
      process.platform === "win32" ? "junction" : "dir",
    )
    await expectNotHtml("/escape/fixture.txt")
    await expectNotHtml("/escape")
  })

  it.each(["development", "test"] as const)(
    "does not host the production build in %s",
    async (mode) => {
      await app.collab.destroy()
      app = makeApp(mode)
      await expectNotHtml("/")
      await expectNotHtml("/trip/test-trip")
      await expectNotHtml("/assets/index-Ab12cd_3.js")
    },
  )

  it("does not return HTML when the build is absent", async () => {
    await app.collab.destroy()
    webDirectory = join(directory, "absent-build")
    app = makeApp()
    await expectNotHtml("/")
    await expectNotHtml("/trip/test-trip")
  })
})
