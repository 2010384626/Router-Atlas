import { readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { gzipSync } from "node:zlib"
import { expect, type Page, test } from "@playwright/test"
import { en } from "../src/locales/en"
import { zhCN } from "../src/locales/zh-CN"

import {
  expectOneLine,
  expectOnlyThemeDownloads,
  expectPortalLayout,
  expectThemeArt,
} from "./portalLayout"

const viewports = [
  { width: 1440, height: 900, extra: { width: 1024, height: 768 } },
  { width: 768, height: 1024, extra: null },
  { width: 390, height: 844, extra: { width: 360, height: 640 } },
] as const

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
    for (const { width, height, extra } of viewports) {
      test(`M11 Portal: ${width}×${height} ${lang}/${theme} @visual`, async ({ page }, info) => {
        const copy = (lang === "en" ? en : zhCN).home
        const requested = networkRequests(page)
        await page.setViewportSize({ width, height })
        // An OS-only <picture> or eager preload must not override the user's saved theme.
        await page.emulateMedia({
          colorScheme: theme === "light" ? "dark" : "light",
          reducedMotion: "reduce",
        })
        await page.addInitScript(
          ({ lang, theme }) => {
            localStorage.setItem("ra.lang", lang)
            localStorage.setItem("ra.theme", theme)
          },
          { lang, theme },
        )
        await emptyTrips(page)
        await page.goto("/")
        const hero = page.getByTestId("home-intro")
        const title = hero.getByRole("heading", { level: 1 })
        await expect(title).toHaveAttribute("data-testid", "home-title")
        await expect(title.getByTestId("home-title-line")).toHaveText([
          copy.titleLine1,
          copy.titleLine2,
        ])
        await expect(title).toHaveAccessibleName(
          lang === "en"
            ? "Every route deserves a calmer plan."
            : /^每一次路线规划\s*都值得更加从容$/,
        )
        await expect(hero.getByTestId("new-trip-empty")).toHaveAccessibleName(copy.startRoute)
        for (const removed of ["home-subtitle", "home-sample", "home-features"]) {
          await expect(page.getByTestId(removed)).toHaveCount(0)
        }
        await expect(page.getByTestId("my-trips").getByTestId("new-trip-card")).toBeVisible()
        await expect(page.getByTestId("home-continue-on-phone")).toHaveCount(0)
        await expectPortalLayout(page, theme, { width, height })
        // The HTML preload and the img must share one fetch, before any viewport change.
        expect(
          requested.filter((url) => /\/portal\/hero-portal-/.test(new URL(url).pathname)),
        ).toHaveLength(1)
        await expectOneLine(page.getByTestId("app-name"))
        await expectOneLine(page.getByTestId("home-sign-in"))
        const toggle = page.getByTestId("home-menu-toggle")
        if (width < 640) {
          await expect(toggle).toBeInViewport()
          await expect(page.getByTestId("home-workspace")).toBeHidden()
          await expect(page.getByTestId("home-my-trips")).toBeHidden()
          await expect(page).toHaveScreenshot(`m8-home-${lang}-${theme}.png`, {
            fullPage: true,
            animations: "disabled",
            maxDiffPixelRatio: 0.003,
          })
        } else {
          await expect(toggle).toBeHidden()
          await expectOneLine(page.getByTestId("home-workspace"))
          await expectOneLine(page.getByTestId("home-my-trips"))
          const name = `portal-${width}x${height}-${lang}-${theme}.png`
          await info.attach(name, {
            contentType: "image/png",
            body: await page.screenshot({ path: info.outputPath(name), animations: "disabled" }),
          })
        }
        // Also retain the two smaller M8 breakpoints without adding new reference PNGs.
        if (extra) {
          await page.setViewportSize(extra)
          await expectPortalLayout(page, theme, extra)
        }
        expectOnlyThemeDownloads(requested, theme)
        expectNoEditorDownloads(requested)
      })
    }
  }
}

test("M11 Portal: keyboard radios, theme artwork and reduced-motion switching", async ({
  page,
}) => {
  const requested = networkRequests(page)
  await emptyTrips(page)
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/")
  await expect(page.getByTestId("home-title")).toBeVisible()
  await expectThemeArt(page, "light")
  expectOnlyThemeDownloads(requested, "light")
  const cta = page.getByTestId("new-trip-empty")
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  const restY = await cta.evaluate((node) => node.getBoundingClientRect().top)
  await cta.hover()
  await expect
    .poll(() => cta.evaluate((node) => node.getBoundingClientRect().top))
    .toBeCloseTo(restY - 2, 1)
  await page.mouse.move(0, 0)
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
  await expectThemeArt(page, "dark")
  // Reduced motion must not move the CTA on hover; opacity/color changes are fine.
  const before = await cta.boundingBox()
  await cta.hover()
  await cta.evaluate(async (node) => {
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    await Promise.all(
      node
        .getAnimations()
        .filter((animation) => Number.isFinite(animation.effect?.getComputedTiming().endTime))
        .map((animation) => animation.finished.catch(() => {})),
    )
  })
  expect(await cta.boundingBox()).toEqual(before)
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
  const list = page.getByTestId("my-trips")
  await expect(list.getByTestId("trips-loading")).toBeVisible()
  await expect(list.getByTestId("new-trip-card")).toHaveCount(0)
  await expect(page.getByTestId("home-intro")).toBeInViewport()
  release?.()
  await expect(list.getByTestId("trips-error")).toContainText(zhCN.errors.NETWORK)
  await expect(list.getByTestId("trips-error")).not.toContainText("private diagnostic")
  await expect(list.getByTestId("new-trip-card")).toHaveCount(0)
  await expect(page.getByTestId("home-intro")).toBeInViewport()
  await list.getByTestId("trips-retry").click()
  await expect(list.getByTestId("trips-error")).toBeHidden()
  await expect(list.getByTestId("new-trip-card")).toBeVisible()
  await expect(list.getByTestId("trip-card")).toHaveCount(0)
})

test("M8 home: route and dialog chunks load only after intent, with deep-link loading/error recovery", async ({
  page,
}) => {
  const requested = networkRequests(page)
  await page.goto("/")
  await expect(page.getByTestId("home-title")).toBeVisible()
  await expect(page.getByTestId("new-trip-card")).toBeVisible()
  expectNoEditorDownloads(requested)
  await page.getByTestId("new-trip-empty").click()
  await page.getByTestId("new-trip-city").fill("成都")
  await page.getByTestId("city-result").first().click()
  await page.getByTestId("new-trip-submit").click()
  await expect(page).toHaveURL(/\/trip\/[\w-]{12}(?:\?new=1)?$/)
  await expect(page.getByTestId("itinerary-list")).toBeVisible()
  await page.getByTestId("panel-back").click()
  await expect(page.getByTestId("my-trips").getByTestId("trip-card")).toHaveCount(1)
  await expect(page.getByTestId("home-intro")).toBeVisible()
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
  // Measure the actual three cards (new + two previews), not a Tailwind class or an empty grid.
  for (const { width, height } of viewports.toReversed()) {
    await page.setViewportSize({ width, height })
    const columns = await page.getByTestId("trip-grid").evaluate((grid) => {
      const tops = Array.from(grid.children, (card) => Math.round(card.getBoundingClientRect().top))
      return tops.filter((top) => top === tops[0]).length
    })
    expect(columns).toBe(width < 640 ? 1 : width < 1024 ? 2 : 3)
  }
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
