import { expect, type Page, test } from "@playwright/test"
import { samplePlaces } from "../src/dev/fixtures/samplePlaces"
import { openServerTrip } from "./tripSetup"

test.use({ reducedMotion: "reduce" })

async function ready(page: Page) {
  await expect(page.getByTestId("itinerary-list")).toBeVisible()
  await expect(page.getByTestId("day-section").first().getByTestId("route-status")).toHaveAttribute(
    "data-route-state",
    "mock",
  )
}

test("M8: settings menu has no nested controls and supports keyboard language/theme changes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openServerTrip(page, "Keyboard settings", { days: [samplePlaces.slice(0, 3)] })
  await ready(page)
  const trigger = page.getByTestId("mobile-more-menu")
  await trigger.focus()
  await page.keyboard.press("Enter")
  const menu = page.getByRole("menu")
  await expect(menu).toBeVisible()
  await expect(
    menu.locator('[role="menuitem"] button, [role="menuitem"] [role="radiogroup"]'),
  ).toHaveCount(0)
  const english = menu.getByTestId("lang-option-en")
  await english.focus()
  await page.keyboard.press("Enter")
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
  await expect(english).toHaveAttribute("aria-checked", "true")
  const night = menu.getByTestId("theme-option-dark")
  await night.focus()
  await page.keyboard.press("Space")
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
})

for (const language of ["zh-CN", "en"] as const) {
  for (const theme of ["light", "dark"] as const) {
    test(`M8: all viewport sizes and mobile editor baseline (${language}/${theme}) @visual`, async ({
      page,
    }) => {
      await page.addInitScript(
        ({ language, theme }) => {
          localStorage.setItem("ra.lang", language)
          localStorage.setItem("ra.theme", theme)
        },
        { language, theme },
      )
      await page.setViewportSize({ width: 390, height: 844 })
      await openServerTrip(page, "M8", {
        days: [samplePlaces.slice(0, 3), samplePlaces.slice(3, 5)],
      })
      await ready(page)
      for (const viewport of [
        { width: 1440, height: 900 },
        { width: 1024, height: 768 },
        { width: 768, height: 1024 },
        { width: 360, height: 640 },
        { width: 390, height: 844 },
      ]) {
        await page.setViewportSize(viewport)
        await expect(page.getByTestId("editor-shell")).toHaveAttribute(
          "data-layout",
          viewport.width < 768 ? "mobile" : viewport.width < 1024 ? "tablet" : "desktop",
        )
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        ).toBe(true)
        const controls = page.getByTestId("map-fit-all").filter({ visible: true })
        await expect(controls).toBeVisible()
        await controls.click({ trial: true })
        await expect(page.getByTestId("route-legend")).toBeVisible()
      }
      await expect(page.getByTestId("sync-status")).toHaveAttribute("data-state", "synced")
      await expect(page).toHaveScreenshot(`m8-editor-${language}-${theme}.png`, {
        animations: "disabled",
        caret: "hide",
        maxDiffPixelRatio: 0.003,
      })
    })
  }
}

test("M8: query failures offer retry; empty itinerary and loading skeletons remain usable", async ({
  page,
}) => {
  let fail = true
  await page.route("**/api/trips", async (route) => {
    if (route.request().method() !== "GET") return route.continue()
    if (fail)
      await route.fulfill({ status: 503, json: { error: { code: "NETWORK", message: "Offline" } } })
    else await route.continue()
  })
  await page.goto("/")
  const error = page.getByRole("alert")
  await expect(error).toBeVisible()
  fail = false
  await error.getByRole("button").click()
  await expect(error).toBeHidden()
  await expect(page.getByTestId("my-trips").getByTestId("new-trip-card")).toBeVisible()
  await openServerTrip(page, "Empty M8")
  await expect(page.getByTestId("itinerary-list")).toBeVisible()
  await expect(page.getByTestId("route-status")).toHaveCount(0)
  await expect(page.getByTestId("stop-card")).toHaveCount(0)
  await page.route("**/api/trips/*", async (route) => {
    if (route.request().url().includes("ws-token")) return route.continue()
    await new Promise((resolve) => setTimeout(resolve, 1000))
    await route.continue().catch(() => {})
  })
  await page.reload()
  await expect(page.getByTestId("trip-loading")).toBeVisible()
  await expect(page.getByTestId("itinerary-list")).toBeVisible()
})
