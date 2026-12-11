import { expect, type Page, test } from "@playwright/test"
import { mockRegions } from "@route-atlas/core/fixtures/places"
import { expectOneLine, expectThemeArt } from "./portalLayout"

test.use({ reducedMotion: "reduce" })

async function openNavigation(page: Page, compact: boolean) {
  if (compact) await page.getByTestId("home-menu-toggle").press("Enter")
  await expect(page.getByTestId("home-workspace")).toBeVisible()
}

for (const compact of [false, true]) {
  test(`M11 Portal: guest workspace, My Trips and most recently opened trip (${compact ? "phone" : "desktop"})`, async ({
    page,
  }) => {
    await page.setViewportSize(compact ? { width: 390, height: 844 } : { width: 1440, height: 900 })
    await page.goto("/")
    const list = page.getByTestId("my-trips")
    const newCard = list.getByTestId("new-trip-card")
    const city = page.getByTestId("new-trip-city")
    const workspace = page.getByTestId("home-workspace")
    await expect(newCard).toBeVisible()
    await expect(list).not.toBeInViewport()
    await expect(page.getByTestId("home-sign-in")).toBeDisabled()
    await openNavigation(page, compact)
    await workspace.press("Enter")
    await expect(city).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(city).toBeHidden()

    await openNavigation(page, compact)
    await page.getByTestId("home-my-trips").press("Enter")
    await expect(page).toHaveURL(/\/#my-trips$/)
    await expect(list).toHaveAttribute("id", "my-trips")
    await expect(newCard).toBeInViewport()
    if (compact) await expect(workspace).toBeHidden()
    await newCard.press("Enter")
    await expect(city).toBeVisible()
    await city.fill("成都")
    await page.getByTestId("city-result").first().press("Enter")
    await page.getByTestId("new-trip-submit").press("Enter")
    await expect(page).toHaveURL(/\/trip\/[\w-]{12}(?:\?new=1)?$/)
    const firstTrip = new URL(page.url()).pathname
    const firstId = firstTrip.split("/")[2]
    await expect(page.getByTestId("itinerary-list")).toBeVisible()

    // Create a newer trip, then re-open the older one. Workspace follows last-opened,
    // not most recently created or most recently modified (the server's list order).
    const second = await page.request.post("/api/trips", {
      data: { title: "Second trip", region: mockRegions[0] },
    })
    expect(second.status()).toBe(201)
    expect((await page.request.get(`/api/trips/${firstId}`)).ok()).toBe(true)
    await page.goto("/")
    await expect(list.getByTestId("trip-card")).toHaveCount(2)
    await expect(page.getByTestId("home-intro")).toBeInViewport()
    await expect(list).not.toBeInViewport()
    await openNavigation(page, compact)
    await page.getByTestId("home-my-trips").click()
    await expect(list.getByTestId("home-continue-on-phone")).toBeInViewport()
    await expect(list.getByTestId("trip-card-open").first()).toHaveAttribute("href", firstTrip)
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }))
    await openNavigation(page, compact)
    await workspace.click()
    await expect(page).toHaveURL((url) => url.pathname === firstTrip)
    await expect(page.getByTestId("itinerary-list")).toBeVisible()
  })
}

test("M11 Portal: compact drawer shares one set of controls, closes and restores keyboard focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/")
  const toggle = page.getByTestId("home-menu-toggle")
  const controls = [
    "home-workspace",
    "home-my-trips",
    "lang-option-zh-CN",
    "lang-option-en",
    "theme-toggle",
  ]
  await expect(toggle).toHaveAttribute("aria-expanded", "false")
  for (const id of controls) await expect(page.getByTestId(id)).toBeHidden()
  await toggle.press("Enter")
  const drawer = page.getByRole("dialog")
  await expect(drawer).toBeVisible()
  await expect(drawer).toHaveCSS("backdrop-filter", /blur\([1-9]/)
  await expect(toggle).toHaveAttribute("aria-expanded", "true")
  await expect.poll(() => drawer.evaluate((el) => el.contains(document.activeElement))).toBe(true)
  for (const id of controls) {
    await expect(page.getByTestId(id)).toHaveCount(1)
    await expect(drawer.getByTestId(id)).toBeInViewport()
  }
  await drawer.getByTestId("lang-option-zh-CN").press("ArrowRight")
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
  await expect(drawer.getByTestId("lang-option-en")).toBeFocused()
  await expectOneLine(drawer.getByTestId("home-workspace"))
  await expectOneLine(drawer.getByTestId("home-my-trips"))
  await drawer.getByTestId("theme-toggle").press("Space")
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  await expectThemeArt(page, "dark")
  await page.keyboard.press("Escape")
  await expect(drawer).toBeHidden()
  await expect(toggle).toBeFocused()
  await expect(toggle).toHaveAttribute("aria-expanded", "false")
  await toggle.click()
  await drawer.getByTestId("home-menu-close").click()
  await expect(toggle).toBeFocused()

  // Portal's cutover is 640px, not the editor's 768px breakpoint.
  await page.setViewportSize({ width: 639, height: 844 })
  await expect(toggle).toBeVisible()
  await toggle.click()
  await expect(drawer).toBeVisible()
  await page.setViewportSize({ width: 640, height: 844 })
  await expect(drawer).toBeHidden()
  await expect(toggle).toBeHidden()
  for (const id of controls) {
    await expect(page.getByTestId(id)).toHaveCount(1)
    await expect(page.getByTestId(id)).toBeInViewport()
  }
  await expect(page.getByTestId("lang-option-en")).toBeChecked()
  await expect(page.getByTestId("theme-toggle")).toHaveAttribute("data-theme-state", "dark")
})
