import { expect, type Page, test } from "@playwright/test"
import { arcPath } from "@route-atlas/core/geo"
import { samplePlaces } from "../src/dev/fixtures/samplePlaces"
import { openServerTrip } from "./tripSetup"

const [a, b, c, d] = samplePlaces
const layers = (page: Page) => page.getByTestId("map-layers-trigger")
const toggle = (page: Page, name: "walk-ring" | "traffic" | "cross-day-arcs") =>
  page.getByTestId(`map-layer-${name}`)
const model = (page: Page) => page.evaluate(() => window.__raMap?.overlays)
const cards = (page: Page) => page.getByTestId("itinerary-list").getByTestId("stop-card")
const position = ({ lat, lng }: { lat: number; lng: number }) => ({ lat, lng })
const token = (page: Page, name: string) =>
  page.evaluate(
    (key) => getComputedStyle(document.documentElement).getPropertyValue(key).trim(),
    name,
  )

test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })

test("M14: independent view layers preserve routes, scale in metres and repaint with the theme", async ({
  page,
}) => {
  await openServerTrip(page, "M14 layers", { days: [[a, b], [c], [d]] })
  await expect(page.getByTestId("route-status").first()).toHaveAttribute("data-route-state", "mock")
  await expect
    .poll(() => model(page))
    .toMatchObject({ walkRingCenter: null, showTraffic: false, crossDayArcs: [] })
  const requests: string[] = []
  page.on("request", (r) => {
    if (/\/api\/(route|geo)\//.test(r.url())) requests.push(new URL(r.url()).pathname)
  })
  const before = await page.evaluate(() => ({
    routes: window.__raMap?.routes,
    center: window.__raMap?.center,
  }))
  const total = await page.getByTestId("day-route-total").first().textContent()
  await layers(page).press("Enter")
  for (const option of ["walk-ring", "traffic", "cross-day-arcs"] as const) {
    await expect(toggle(page, option)).not.toBeChecked()
    await toggle(page, option).press("Space")
    await expect(toggle(page, option)).toBeChecked()
  }
  await expect(page.getByTestId("map-layer-traffic-hint")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(layers(page)).toBeFocused()
  await expect
    .poll(() => model(page))
    .toMatchObject({
      walkRingCenter: null,
      showTraffic: true,
      crossDayArcs: [arcPath(b, c), arcPath(c, d)],
    })
  const arcs = page.getByTestId("cross-day-arcs")
  const ring = page.getByTestId("walk-ring")
  await expect(ring).toHaveCount(0)
  await expect(arcs).toHaveCSS("stroke-dasharray", "6px, 6px")
  await expect(arcs).toHaveCSS("stroke-width", "2px")
  await expect(arcs).toHaveCSS("stroke-opacity", "0.35")
  await expect(arcs).toHaveCSS("pointer-events", "none")
  expect((await arcs.getAttribute("d"))?.match(/M/g)).toHaveLength(2)
  expect(
    await page.evaluate(() => ({ routes: window.__raMap?.routes, center: window.__raMap?.center })),
  ).toEqual(before)

  await cards(page).first().getByTestId("stop-card-body").click()
  await expect
    .poll(async () => (await model(page))?.walkRingCenter)
    .toEqual({
      position: position(a),
      radiusM: 500,
      color: await token(page, "--day-0"),
    })
  await expect(ring).toHaveCSS("fill-opacity", "0.1")
  await expect(ring).toHaveCSS("stroke-width", "1.5px")
  await expect(ring).toHaveCSS("stroke-opacity", "0.45")
  const radius = Number(await ring.getAttribute("r"))
  expect(radius).toBeGreaterThan(0)
  await page.getByTestId("map-zoom-in").click()
  await expect.poll(async () => Number(await ring.getAttribute("r"))).toBeCloseTo(radius * 2, 5)
  const light = await arcs.getAttribute("stroke")
  await page.getByTestId("theme-toggle").first().click()
  await expect(arcs).not.toHaveAttribute("stroke", light ?? "")
  await expect(arcs).toHaveAttribute("stroke", await token(page, "--ink-3"))
  await expect(page.getByTestId("day-route-total").first()).toHaveText(total ?? "")
  await expect(page.getByTestId("undo")).toBeDisabled()
  expect(requests).toEqual([])

  await page.reload()
  await expect
    .poll(() => model(page))
    .toMatchObject({
      walkRingCenter: null,
      showTraffic: true,
      crossDayArcs: [arcPath(b, c), arcPath(c, d)],
    })
  await layers(page).click()
  for (const option of ["walk-ring", "traffic", "cross-day-arcs"] as const)
    await expect(toggle(page, option)).toBeChecked()
  await toggle(page, "cross-day-arcs").click()
  await expect(arcs).toHaveCount(0)
  await expect(toggle(page, "traffic")).toBeChecked()
  await expect(toggle(page, "walk-ring")).toBeChecked()
})

test("M14: deleting a selected day endpoint removes its ring and does not bridge an empty day", async ({
  page,
}) => {
  await openServerTrip(page, "M14 changes", { days: [[a], [b], [c]], poolCount: 1 })
  await expect(cards(page)).toHaveCount(4)
  await layers(page).click()
  await toggle(page, "cross-day-arcs").click()
  await toggle(page, "walk-ring").click()
  await page.keyboard.press("Escape")
  const middle = page.getByTestId("day-section").nth(1).getByTestId("stop-card")
  await middle.getByTestId("stop-card-body").click()
  await expect
    .poll(async () => (await model(page))?.walkRingCenter)
    .toEqual({
      position: position(b),
      radiusM: 500,
      color: await token(page, "--day-1"),
    })
  await middle.getByTestId("stop-card-more").click()
  await page.getByTestId("stop-menu-delete").click()
  await expect.poll(() => model(page)).toMatchObject({ walkRingCenter: null, crossDayArcs: [] })
  await expect(page.getByTestId("walk-ring")).toHaveCount(0)
  await expect(page.getByTestId("cross-day-arcs")).toHaveCount(0)
  await page.getByTestId("undo").click()
  await expect
    .poll(async () => (await model(page))?.crossDayArcs)
    .toEqual([arcPath(a, b), arcPath(b, c)])
  await cards(page).last().getByTestId("stop-card-body").click()
  await expect(page.getByTestId("walk-ring")).toHaveAttribute("fill", await token(page, "--brand"))
})

test("M14: mobile read-only members control their own layers without editing or changing the owner", async ({
  page,
  browser,
}) => {
  const id = await openServerTrip(page, "M14 shared layers", { days: [[a], [c]] })
  await expect(cards(page)).toHaveCount(2)
  await layers(page).click()
  await toggle(page, "cross-day-arcs").click()
  await page.keyboard.press("Escape")
  const { viewUrl } = await (await page.request.get(`/api/trips/${id}`)).json()
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
    locale: "en-US",
    colorScheme: "dark",
  })
  try {
    const viewer = await ctx.newPage()
    await viewer.goto(viewUrl)
    await expect(viewer.getByTestId("read-only-banner")).toBeAttached()
    await expect(cards(viewer)).toHaveCount(2)
    await layers(viewer).tap()
    await expect(toggle(viewer, "cross-day-arcs")).not.toBeChecked()
    await toggle(viewer, "traffic").tap()
    await toggle(viewer, "walk-ring").tap()
    await expect(viewer.getByTestId("map-layer-traffic-hint")).toBeVisible()
    await viewer.keyboard.press("Escape")
    await cards(viewer).first().getByTestId("stop-card-body").tap()
    await expect
      .poll(() => model(viewer))
      .toMatchObject({
        showTraffic: true,
        walkRingCenter: { position: position(a) },
        crossDayArcs: [],
      })
    await expect
      .poll(() => model(page))
      .toMatchObject({ showTraffic: false, walkRingCenter: null, crossDayArcs: [arcPath(a, c)] })
    await viewer.goto(`/trip/${id}/go`)
    await expect(viewer.getByTestId("go-back")).toBeVisible()
    await expect(layers(viewer)).toHaveCount(0)
    expect(await model(viewer)).toBeUndefined()
  } finally {
    await ctx.close()
  }
})

for (const [locale, theme, mobile] of [
  ["zh-CN", "light", false],
  ["en", "dark", true],
] as const) {
  test(`M14: layers menu visual baseline (${locale}/${theme})`, { tag: "@visual" }, async ({
    page,
  }) => {
    await page.setViewportSize(mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 })
    await page.addInitScript(
      ({ locale, theme }) => {
        localStorage.setItem("ra.lang", locale)
        localStorage.setItem("ra.theme", theme)
      },
      { locale, theme },
    )
    await openServerTrip(page, "M14 menu", { days: [[a], [b]] })
    await layers(page).click()
    await toggle(page, "traffic").click()
    await toggle(page, "cross-day-arcs").click()
    await expect(page.getByTestId("map-layer-traffic-hint")).toBeVisible()
    const panel = page.getByRole("dialog").filter({ has: toggle(page, "traffic") })
    await expect(panel).toBeInViewport({ ratio: 1 })
    await page.mouse.move(0, 0)
    await expect(panel).toHaveScreenshot(
      `layers-${mobile ? "mobile" : "desktop"}-${theme}-${locale}.png`,
      { animations: "disabled" },
    )
  })
}
