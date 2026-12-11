import { spawn } from "node:child_process"
import { mkdir, writeFile } from "node:fs/promises"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { gzipSync } from "node:zlib"
import { chromium } from "@playwright/test"
import { launch } from "chrome-launcher"
import lighthouse from "lighthouse"
import { preview } from "vite"

// Audit the actual production SPA against an isolated in-memory backend; never use real geo keys.
process.env.NODE_ENV = "production"
const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..")
const webRoot = resolve(root, "apps/web")
const output = resolve(root, process.env.RA_HOME_AUDIT_OUTPUT ?? ".chrome-tmp/m8-lighthouse")
await mkdir(output, { recursive: true })
const server = spawn(process.execPath, [resolve(root, "apps/server/dist/index.js")], {
  cwd: root,
  env: {
    ...process.env,
    NODE_ENV: "test",
    PORT: "8790",
    DATABASE_URL: "file::memory:",
    SESSION_SECRET: "route-atlas-m8-audit-secret-at-least-32-characters",
    PUBLIC_ORIGIN: "http://localhost:5175",
    GEO_PROVIDER: "mock",
  },
  stdio: "ignore",
})
let site
let chrome
try {
  const deadline = Date.now() + 15_000
  while (true) {
    const ready = await fetch("http://localhost:8790/api/health").then(
      (r) => r.ok,
      () => false,
    )
    if (ready) break
    if (Date.now() >= deadline || server.exitCode !== null)
      throw new Error("Audit backend failed to start")
    await new Promise((resolve) => setTimeout(resolve, 100))
  }
  site = await preview({
    root: webRoot,
    preview: {
      host: "localhost",
      port: 5175,
      strictPort: true,
      proxy: {
        "/api": "http://localhost:8790",
        "/collab": { target: "ws://localhost:8790", ws: true },
      },
    },
  })
  chrome = await launch({
    chromePath: chromium.executablePath(),
    chromeFlags: ["--headless=new", "--no-sandbox", "--disable-dev-shm-usage", "--lang=en-US"],
  })
  const result = await lighthouse("http://localhost:5175/", {
    port: chrome.port,
    output: "json",
    logLevel: "error",
    onlyCategories: ["performance", "accessibility"],
  })
  if (!result?.lhr) throw new Error("Lighthouse did not return a report")
  await writeFile(resolve(output, "home-mobile.json"), JSON.stringify(result.lhr, null, 2))
  const { categories, audits } = result.lhr
  const summary = {
    performance: categories.performance.score * 100,
    accessibility: categories.accessibility.score * 100,
    firstContentfulPaintMs: audits["first-contentful-paint"].numericValue,
    largestContentfulPaintMs: audits["largest-contentful-paint"].numericValue,
    totalBlockingTimeMs: audits["total-blocking-time"].numericValue,
    cumulativeLayoutShift: audits["cumulative-layout-shift"].numericValue,
    failedAudits: Object.values(audits)
      .filter((audit) => audit.score !== null && audit.score < 0.9)
      .map(({ id, title, score }) => ({ id, title, score })),
  }
  console.log(JSON.stringify(summary, null, 2))
  if (summary.performance < 90 || summary.accessibility < 90) process.exitCode = 1
  const browser = await chromium.launch()
  try {
    for (const populated of [false, true]) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        reducedMotion: "reduce",
        locale: "en-US",
      })
      if (populated) {
        await context.request.post("http://localhost:5175/api/auth/guest", {
          data: { locale: "en" },
        })
        await context.request.post("http://localhost:5175/api/trips", {
          data: { title: "Audit trip", region: { name: "Chengdu", lat: 30.657, lng: 104.066 } },
        })
      }
      const page = await context.newPage()
      const scripts = new Map()
      const pending = []
      page.on("response", (response) => {
        if (/\/assets\/[^/]+\.js$/.test(response.url()))
          pending.push(
            response
              .body()
              .then((body) =>
                scripts.set(
                  new URL(response.url()).pathname,
                  gzipSync(body, { level: 6 }).byteLength,
                ),
              ),
          )
      })
      await page.goto("http://localhost:5175/")
      await page.getByTestId(populated ? "trip-card" : "home-intro").waitFor()
      await page.waitForLoadState("networkidle")
      await page.waitForTimeout(1500)
      await Promise.all(pending)
      const bytes = [...scripts.values()].reduce((sum, size) => sum + size, 0)
      console.log(
        JSON.stringify({
          state: populated ? "existing-trips" : "empty",
          actualLoadedGzipBytes: bytes,
          files: [...scripts.keys()],
        }),
      )
      if (bytes > 200_000) process.exitCode = 1
      await page.screenshot({
        path: resolve(output, populated ? "existing-home.png" : "empty-home.png"),
        fullPage: true,
      })
      await context.close()
    }
  } finally {
    await browser.close()
  }
} finally {
  await chrome?.kill()
  await new Promise((resolve) => (site ? site.httpServer.close(resolve) : resolve()))
  if (server.exitCode === null) server.kill()
}
