import { expect, test } from "@playwright/test"
import { samplePlaces } from "../src/dev/fixtures/samplePlaces"

test.use({ reducedMotion: "reduce" })

test("M8: keyboard creates a trip, searches, reorders, shares and opens navigation", async ({
  page,
  context,
  isMobile,
}) => {
  let mapsUrl = ""
  await context.route("https://uri.amap.com/**", async (route) => {
    mapsUrl = route.request().url()
    await route.fulfill({
      contentType: "text/html",
      body: "<!doctype html><title>Navigation fixture</title>",
    })
  })
  await page.goto("/")
  await page.getByTestId("new-trip-empty").press("Enter")
  await page.getByTestId("new-trip-city").fill("成都")
  await page.getByTestId("city-result").first().press("Enter")
  await page.getByTestId("new-trip-submit").press("Enter")
  await expect(page).toHaveURL(/\/trip\//)
  for (const place of [samplePlaces[0], samplePlaces[4], samplePlaces[2]]) {
    await page.getByTestId("search-input").fill(place.name)
    await expect(page.getByTestId("search-result").first()).toBeVisible()
    await page.getByTestId("search-input").press("Enter")
  }
  if (isMobile) await page.keyboard.press("Escape")
  const list = page.getByTestId("itinerary-list")
  await expect(list.getByTestId("stop-card")).toHaveCount(3)
  await list.getByTestId("optimize-button").first().press("Enter")
  await expect(list.getByTestId("route-status")).toHaveAttribute("data-route-state", "mock")
  await expect(page.locator("[data-sonner-toast]").first()).toBeVisible()
  if (isMobile) {
    await page.getByTestId("mobile-more-menu").press("Enter")
    await page.getByTestId("menu-share").press("Enter")
  } else await page.getByTestId("share-button").press("Enter")
  await expect(page.getByTestId("share-link")).toBeVisible()
  await page.keyboard.press("Escape")
  await list.getByTestId("stop-card").first().getByTestId("nav-button-go").press("Enter")
  await expect(page.getByTestId("nav-chooser")).toBeVisible()
  await page.getByTestId("nav-app-amap").press("Enter")
  await expect.poll(() => mapsUrl).toMatch(/^https:\/\/uri\.amap\.com\/navigation\?to=/)
  for (const other of context.pages()) if (other !== page) await other.close()
})
