import { expect, type Page, test } from "@playwright/test"
import type {} from "../src/features/map/adapters/types"
import { openServerTrip } from "./tripSetup"

test.use({ viewport: { width: 1440, height: 900 } })

async function search(page: Page, query: string) {
  await page.getByTestId("search-input").fill(query)
  await expect(page.getByTestId("search-result").first()).toBeVisible()
}

async function add(page: Page, query: string) {
  await search(page, query)
  await page.getByTestId("search-input").press("Enter")
  await expect(page.getByTestId("search-input")).toHaveValue("")
}

const drawing = (page: Page) =>
  page.locator(".ra-map-routes > g[data-route-id]").evaluateAll((groups) => {
    // M6 deliberately draws each independent leg in its own group; never join snapped endpoints.
    const paths = groups
      .map((group) => group.querySelector("path"))
      .filter((node): node is SVGPathElement => node instanceof SVGPathElement)
    return {
      length: paths.reduce((total, node) => total + node.getTotalLength(), 0),
      path: paths.map((node) => node.getAttribute("d") ?? "").join(""),
    }
  })

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test.describe(`new segment: ${reducedMotion}`, () => {
    test.use({ reducedMotion })

    test("the first route segment grows when the second place is added", async ({ page }, info) => {
      await page.clock.install()
      await openServerTrip(page, `m3-first-segment-${info.testId}`)
      await expect(page.getByTestId("mock-map")).toBeVisible()
      await add(page, "宽窄")
      await search(page, "杜甫")
      await page.clock.pauseAt(new Date((await page.evaluate(() => Date.now())) + 1000))
      await page.getByTestId("search-input").press("Enter")
      await expect(page.getByTestId("stop-card")).toHaveCount(2)
      await page.clock.runFor(16)
      const start = await drawing(page)
      await page.clock.runFor(112)
      const middle = await drawing(page)
      await page.clock.runFor(224)
      const end = await drawing(page)

      expect(end.length).toBeGreaterThan(0)
      if (reducedMotion === "reduce") {
        expect(start.path).toBe(end.path)
        expect(middle.path).toBe(end.path)
      } else {
        expect(start.length).toBeLessThan(middle.length)
        expect(middle.length).toBeLessThan(end.length)
      }
      await page.clock.resume()
    })

    test("adding a place draws only the final arc and retains it through hover updates", async ({
      page,
    }, info) => {
      await page.clock.install()
      // Isolate the 320ms schematic reveal from M6's later, separately-tested road replacement.
      await page.route("**/api/route/path", (route) => route.abort("failed"))
      await openServerTrip(page, `m3-route-growth-${info.testId}`)
      await expect(page.getByTestId("mock-map")).toBeVisible()
      await add(page, "宽窄")
      await add(page, "杜甫")
      await search(page, "锦里")
      await page.clock.pauseAt(new Date((await page.evaluate(() => Date.now())) + 1000))
      const before = await drawing(page)
      await page.getByTestId("search-input").press("Enter")
      await expect(page.getByTestId("stop-card")).toHaveCount(3)
      await page.clock.runFor(16)
      const start = await drawing(page)
      // A harmless hover causes a fresh declarative setRoutes call during the drawing.
      await page.getByTestId("stop-card").first().dispatchEvent("pointerover", {
        pointerType: "mouse",
      })
      await page.clock.runFor(112)
      const middle = await drawing(page)
      await page.clock.runFor(224)
      const end = await drawing(page)

      expect(end.length).toBeGreaterThan(before.length)
      expect(end.path.startsWith(before.path)).toBe(true)
      if (reducedMotion === "reduce") {
        expect(start.path).toBe(end.path)
        expect(middle.path).toBe(end.path)
      } else {
        expect(start.length).toBeLessThan(middle.length)
        expect(middle.length).toBeLessThan(end.length)
        expect(start.path.startsWith(before.path)).toBe(true)
        expect(middle.path.startsWith(before.path)).toBe(true)
      }
      await page.clock.resume()
    })
  })
}
