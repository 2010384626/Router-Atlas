import { readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { gzipSync } from "node:zlib"
import { expect, type Page, test } from "@playwright/test"
import { en } from "../src/locales/en"
import { zhCN } from "../src/locales/zh-CN"

const sizes = [
  { width: 1440, height: 900 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 360, height: 640 },
]

async function emptyTrips(page: Page) {
  await page.route("**/api/trips", (route) => route.fulfill({ json: [] }))
}

function networkRequests(page: Page) {
  const requested: string[] = []
  page.on("request", (request) => requested.push(request.url()))
  return requested
}

function expectNoEditorDownloads(requested: string[]) {
  const forbidden = requested.filter((url) =>
    /map\.qq\.com|apis\.map\.qq\.com|\/api\/route\/|features\/map\/adapters\/(mock|tencent)|routes\/trip\.tsx|features\/trip\/TripPage|dev-kit|layout-fetched|drag-measure|HomeMenus|HomeDialogs|localTrips|yjs|y-indexeddb|qrcode|toaster/.test(
      url,
    ),
  )
  expect(forbidden).toEqual([])
}

for (const lang of ["zh-CN", "en"] as const) {
  for (const theme of ["light", "dark"] as const) {
    test(`M8 home: ${lang}/${theme} complete intro, responsive layout and no SDK`, async ({
      page,
    }) => {
      const copy = lang === "en" ? en : zhCN
      const requested = networkRequests(page)
      await page.addInitScript(
        ({ lang, theme }) => {
          localStorage.setItem("ra.lang", lang)
          localStorage.setItem("ra.theme", theme)
        },
        { lang, theme },
      )
      await page.emulateMedia({ reducedMotion: "reduce" })
      await emptyTrips(page)
      await page.goto("/")
      await expect(page.getByTestId("home-intro")).toBeVisible()
      await expect(page.getByTestId("home-title")).toHaveAccessibleName(copy.home.title)
      await expect(page.getByTestId("home-title")).toHaveText(copy.home.title)
      await expect(page.getByTestId("home-subtitle")).toHaveText(copy.home.subtitle)
      await expect(page.getByTestId("home-sample-stop")).toHaveCount(5)
      await expect(page.getByTestId("home-sample-day")).toHaveCount(2)
      await expect(page.getByTestId("home-sample")).toHaveAccessibleName(
        copy.home.sampleDescription,
      )
      await expect(page.getByTestId("home-footer")).toHaveText(copy.home.footer)
      for (const key of ["collab", "days", "nav"] as const) {
        await expect(page.getByTestId(`home-feature-${key}`)).toHaveText(copy.home.features[key])
      }
      await expect(page.getByTestId("new-trip-header")).toHaveCount(0)
      await expect(page.getByTestId("home-continue-on-phone")).toHaveCount(0)
      await expect(page.getByTestId("trip-grid")).toHaveCount(0)
      for (const viewport of sizes) {
        await page.setViewportSize(viewport)
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        )
        const sample = await page.getByTestId("home-sample").boundingBox()
        expect(sample?.height).toBe(280)
        expect(sample?.width).toBeLessThanOrEqual(720)
        const features = await page
          .getByTestId("home-features")
          .evaluate((node) => getComputedStyle(node).flexDirection)
        expect(features).toBe(viewport.width < 768 ? "column" : "row")
      }
      // Reduced motion keeps the final diagram, rather than a mask stuck at its first frame.
      const animations = await page
        .getByTestId("home-sample")
        .evaluate(
          (node) =>
            node
              .getAnimations({ subtree: true })
              .filter((animation) => animation.playState === "running").length,
        )
      expect(animations).toBe(0)
      const unitTransform = await page
        .getByTestId("home-title-unit")
        .first()
        .evaluate((node) => getComputedStyle(node).transform)
      expect(unitTransform).toBe("none")
      await page.getByTestId("home-footer").scrollIntoViewIfNeeded()
      await expect(page.getByTestId("home-header")).toHaveAttribute("data-scrolled", "true")
      expectNoEditorDownloads(requested)
      await page.setViewportSize({ width: 390, height: 844 })
      await page.evaluate(() => window.scrollTo(0, 0))
      await expect(page.getByTestId("home-header")).toHaveAttribute("data-scrolled", "false")
      await expect(page).toHaveScreenshot(`m8-home-${lang}-${theme}.png`, {
        fullPage: true,
        animations: "disabled",
        maxDiffPixelRatio: 0.003,
      })
    })
  }
}

test("M8 home: split title timing, CSS radio keyboard and reduced-motion switching", async ({
  page,
}) => {
  const requested = networkRequests(page)
  await emptyTrips(page)
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/")
  await expect(page.getByTestId("home-title")).toBeVisible()
  const times = await page.getByTestId("home-title-unit").evaluateAll((units) =>
    units.map((unit) => {
      const css = getComputedStyle(unit)
      return Number.parseFloat(css.animationDuration) + Number.parseFloat(css.animationDelay)
    }),
  )
  expect(Math.max(...times)).toBeLessThanOrEqual(0.6)
  await page.getByTestId("lang-option-zh-CN").focus()
  await page.keyboard.press("ArrowRight")
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
  await expect(page.getByTestId("lang-option-en")).toBeFocused()
  await expect(page.getByTestId("lang-option-en")).toHaveAttribute("aria-checked", "true")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.keyboard.press("ArrowLeft")
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN")
  const transition = await page
    .getByTestId("segmented-lightweight-indicator")
    .evaluate((node) => getComputedStyle(node).transitionProperty)
  expect(transition).toBe("none")
  await page.getByTestId("theme-toggle").click()
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  expectNoEditorDownloads(requested)
})

test("M8 home: loading and localized failure are not mistaken for an empty account", async ({
  page,
}) => {
  let release: (() => void) | undefined
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  let first = true
  await page.route("**/api/trips", async (route) => {
    if (first) {
      await gate
      first = false
      await route.fulfill({
        status: 503,
        json: { error: { code: "NETWORK", message: "private diagnostic" } },
      })
    } else await route.fulfill({ json: [] })
  })
  await page.goto("/")
  await expect(page.getByTestId("trips-loading")).toBeVisible()
  await expect(page.getByTestId("home-intro")).toHaveCount(0)
  release?.()
  await expect(page.getByTestId("trips-error")).toBeVisible()
  await expect(page.getByTestId("trips-error")).not.toContainText("private diagnostic")
  await expect(page.getByTestId("home-intro")).toHaveCount(0)
  await page.getByTestId("trips-retry").click()
  await expect(page.getByTestId("home-intro")).toBeVisible()
})

test("M8 home: route and dialog chunks load only after intent, with deep-link loading/error recovery", async ({
  page,
}) => {
  const requested = networkRequests(page)
  await page.goto("/")
  await expect(page.getByTestId("home-title")).toBeVisible()
  expect(requested.some((url) => /HomeDialogs|HomeMenus|localTrips/.test(url))).toBe(false)
  await page.getByTestId("new-trip-empty").click()
  await page.getByTestId("new-trip-city").fill("成都")
  await page.getByTestId("city-result").first().click()
  await page.getByTestId("new-trip-submit").click()
  await expect(page).toHaveURL(/\/trip\/[\w-]{12}(?:\?new=1)?$/)
  await expect(page.getByTestId("itinerary-list")).toBeVisible()
  await page.getByTestId("panel-back").click()
  await expect(page.getByTestId("trip-card")).toHaveCount(1)
  await expect(page.getByTestId("home-intro")).toHaveCount(0)
  await expect(page.getByTestId("trip-card-menu")).toBeAttached()
  await page.getByTestId("trip-card-open").click()
  await expect(page.getByTestId("itinerary-list")).toBeVisible()
  await page.reload()
  await expect(page.getByTestId("itinerary-list")).toBeVisible()
  await page.goto("/trip/does-not-exist")
  await expect(page.getByTestId("trip-not-found")).toBeVisible()
  await page.goto("/missing-route")
  await expect(page.getByTestId("not-found")).toBeVisible()
})

test("M8 home: a failed deep-link chunk has localized loading, error and reload recovery", async ({
  page,
}) => {
  let release: (() => void) | undefined
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route("**/src/app/routes/trip.tsx*", async (route) => {
    await gate
    await route.abort("failed")
  })
  await page.goto("/trip/does-not-exist", { waitUntil: "domcontentloaded" })
  await expect(page.getByTestId("route-loading")).toBeVisible()
  release?.()
  await expect(page.getByTestId("route-error")).toBeVisible()
  await expect(page.getByTestId("route-error").getByRole("heading")).toHaveText(
    zhCN.errors.INTERNAL,
  )
  await page.unroute("**/src/app/routes/trip.tsx*")
  await page.getByTestId("route-error").getByRole("button").first().click()
  await expect(page.getByTestId("trip-not-found")).toBeVisible()
  await expect(page.getByTestId("route-error")).toHaveCount(0)
})

test("M8 home: existing-trip previews need no CRDT and menus load on keyboard intent", async ({
  page,
}) => {
  const requested = networkRequests(page)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.route("**/api/trips", (route) =>
    route.fulfill({
      json: [
        {
          id: "cached",
          title: "Cached preview",
          regionName: "Chengdu",
          dayCount: 1,
          stopCount: 2,
          role: "owner",
          updatedAt: Date.now(),
        },
        {
          id: "legacy",
          title: "Legacy preview",
          regionName: "Chengdu",
          dayCount: 1,
          stopCount: 2,
          role: "owner",
          updatedAt: Date.now(),
        },
      ],
    }),
  )
  await page.addInitScript(() =>
    localStorage.setItem(
      "ra.trip-preview.v1.cached",
      JSON.stringify({
        days: [
          {
            id: "d",
            color: 1,
            stops: [
              { id: "a", lat: 30.1, lng: 104 },
              { id: "b", lat: 30.2, lng: 104.1 },
            ],
          },
        ],
      }),
    ),
  )
  await page.goto("/")
  await expect(page.getByTestId("trip-card")).toHaveCount(2)
  await expect(page.getByTestId("trip-thumbnail").first()).toHaveAttribute(
    "data-preview-ready",
    "true",
  )
  await expect(page.getByTestId("trip-thumbnail").last()).toHaveAttribute(
    "data-preview-ready",
    "false",
  )
  expectNoEditorDownloads(requested)
  await page.getByTestId("trip-card-menu").first().focus()
  await page.keyboard.press("Enter")
  await expect(page.getByTestId("dropdown-menu-content")).toBeVisible()
  await page.keyboard.press("ArrowDown")
  expect(
    await page
      .getByTestId("dropdown-menu-content")
      .evaluate((node) => node.contains(document.activeElement)),
  ).toBe(true)
  await page.keyboard.press("Escape")
  await expect(page.getByTestId("trip-card-menu").first()).toBeFocused()
  // Closing the first asynchronously loaded menu does not require another download or click.
  await page.keyboard.press("Enter")
  await expect(page.getByTestId("trip-menu-rename")).toBeVisible()
})

// No dev-server sizes: opt in only after a production build. The parent acceptance runs the build.
test("M8 home: production manifest static dependency closure stays within 200KB", async () => {
  test.skip(!process.env.RA_CHECK_BUNDLE, "Build production assets and set RA_CHECK_BUNDLE=1")
  const dist = fileURLToPath(new URL("../dist/", import.meta.url))
  const manifest = JSON.parse(
    await readFile(path.join(dist, ".vite/manifest.json"), "utf8"),
  ) as Record<string, { file: string; imports?: string[]; isDynamicEntry?: boolean }>
  const seen = new Set<string>()
  const files = new Set<string>()
  const visit = (key: string) => {
    if (seen.has(key)) return
    seen.add(key)
    const chunk = manifest[key]
    expect(chunk).toBeDefined()
    if (chunk.file.endsWith(".js")) files.add(chunk.file)
    for (const dependency of chunk.imports ?? []) visit(dependency)
  }
  visit("index.html")
  let gzipBytes = 0
  for (const file of files) gzipBytes += gzipSync(await readFile(path.join(dist, file))).byteLength
  expect(gzipBytes).toBeLessThanOrEqual(200_000)
  for (const key of [
    "src/app/routes/trip.tsx",
    "src/features/map/adapters/tencent.ts",
    "src/features/map/adapters/mock.ts",
  ]) {
    expect(manifest[key].isDynamicEntry).toBe(true)
    expect(files.has(manifest[key].file)).toBe(false)
  }
  expect(Object.keys(manifest).some((key) => key.includes("dev-kit"))).toBe(false)
})
