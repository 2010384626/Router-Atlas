import { expect, type Locator, type Page, test } from "@playwright/test"
import { samplePlaces } from "../src/dev/fixtures/samplePlaces"
import { openServerTrip } from "./tripSetup"

test.use({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
  reducedMotion: "reduce",
})
const drawer = (page: Page) => page.getByTestId("mobile-drawer")
const handle = (page: Page) => page.getByTestId("drawer-handle")
const cards = (page: Page) => page.getByTestId("itinerary-list").getByTestId("stop-card")
const scroll = (page: Page) => page.getByTestId("panel-scroll")
const order = (page: Page) =>
  cards(page).evaluateAll((nodes) => nodes.map((node) => node.getAttribute("data-stop-id")))

async function center(locator: Locator) {
  const box = await locator.boundingBox()
  if (!box) throw new Error("Missing touch target")
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}
async function touch(page: Page) {
  const cdp = await page.context().newCDPSession(page)
  return {
    start: (x: number, y: number) =>
      cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y, id: 1 }] }),
    move: (x: number, y: number) =>
      cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y, id: 1 }] }),
    end: () => cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }),
    cancel: () => cdp.send("Input.dispatchTouchEvent", { type: "touchCancel", touchPoints: [] }),
    close: () => cdp.detach(),
  }
}
async function snap(page: Page, key: "Home" | "End" | "ArrowDown" | "ArrowUp", expected: string) {
  await handle(page).focus()
  await handle(page).press(key)
  await expect(drawer(page)).toHaveAttribute("data-snap", expected)
  await expect(drawer(page)).not.toHaveAttribute("data-moving", "true")
}
async function ready(page: Page) {
  await expect(page.getByTestId("drawer-summary-day")).toBeVisible()
  await expect
    .poll(() => page.evaluate(() => window.__raMap?.routes.some((route) => route.kind === "mock")))
    .toBe(true)
}

for (const [language, theme] of [
  ["zh-CN", "light"],
  ["en", "dark"],
] as const) {
  test(`M8: three snaps, summary day swipes and keyboard equivalents (${language}/${theme})`, async ({
    page,
  }) => {
    await page.addInitScript(
      ({ language, theme }) => {
        localStorage.setItem("ra.lang", language)
        localStorage.setItem("ra.theme", theme)
      },
      { language, theme },
    )
    await openServerTrip(page, "M8 drawer", {
      days: [samplePlaces.slice(0, 3), samplePlaces.slice(3, 6)],
    })
    await ready(page)
    await expect(drawer(page)).toHaveAttribute("data-snap", "half")
    expect((await drawer(page).boundingBox())?.height).toBeCloseTo(844 * 0.52, 1)
    const days = page.getByTestId("day-section")
    const first = await days.first().getAttribute("data-day-id")
    const second = await days.nth(1).getAttribute("data-day-id")
    await days.first().getByTestId("day-section-focus").click()
    await snap(page, "Home", "collapsed")
    expect((await drawer(page).boundingBox())?.height).toBe(120)
    await expect(scroll(page)).toBeHidden()
    await handle(page).press("ArrowRight")
    await expect(page.getByTestId("drawer-summary-day")).toHaveAttribute(
      "data-day-id",
      second ?? "",
    )
    await expect(days.nth(1)).toHaveAttribute("data-focused", "true")
    await handle(page).press("ArrowLeft")
    await expect(page.getByTestId("drawer-summary-day")).toHaveAttribute("data-day-id", first ?? "")
    const summary = await page.getByTestId("drawer-summary").boundingBox()
    if (!summary) throw new Error("Missing summary")
    const finger = await touch(page)
    await finger.start(270, summary.y + 20)
    await finger.move(240, summary.y + 20)
    await finger.move(150, summary.y + 20)
    await finger.end()
    await expect(page.getByTestId("drawer-summary-day")).toHaveAttribute(
      "data-day-id",
      second ?? "",
    )
    await expect(days.nth(1)).toHaveAttribute("data-focused", "true")
    await snap(page, "End", "full")
    expect((await drawer(page).boundingBox())?.height).toBe(788)
    await expect(page.getByTestId("drawer-view-map")).toBeVisible()
    await page.getByTestId("drawer-view-map").click()
    await expect(drawer(page)).toHaveAttribute("data-snap", "half")
    await expect.poll(() => page.evaluate(() => window.__raMap?.padding.bottom)).toBe(439)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await finger.close()
  })
}

test("M8: dragging follows controls and toast but commits map padding once after the spring", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.addInitScript(() => {
    Object.defineProperty(navigator.geolocation, "getCurrentPosition", {
      value: (_success: PositionCallback, error: PositionErrorCallback) =>
        error({ code: 1 } as GeolocationPositionError),
    })
  })
  await openServerTrip(page, "M8 settled padding", { days: [samplePlaces.slice(0, 3)] })
  await ready(page)
  await page.getByTestId("map-locate").click()
  await expect(page.getByTestId("toast")).toBeVisible()
  await page.waitForTimeout(240)
  await page.evaluate(() => {
    const changes: number[] = []
    Object.assign(window, { m8PaddingChanges: changes })
    document.addEventListener("ra:drawer-padding", (event) =>
      changes.push((event as CustomEvent).detail.bottom),
    )
  })
  const finger = await touch(page)
  const point = await center(handle(page))
  await finger.start(point.x, point.y)
  await finger.move(point.x, point.y + 80)
  await page.waitForTimeout(40)
  await finger.move(point.x, point.y + 160)
  await page.waitForTimeout(40)
  const moving = await drawer(page).boundingBox()
  const controls = await page.getByTestId("drawer-controls").boundingBox()
  const toast = await page.getByTestId("toast").boundingBox()
  expect(moving && controls ? moving.y - controls.y - controls.height : 0).toBeCloseTo(12, 0)
  expect(moving && toast ? moving.y - toast.y - toast.height : 0).toBeCloseTo(16, 0)
  expect(await page.evaluate(() => window.__raMap?.padding.bottom)).toBe(439)
  await finger.move(point.x, point.y + 250)
  await finger.end()
  await expect(drawer(page)).toHaveAttribute("data-snap", "collapsed")
  await expect(drawer(page)).not.toHaveAttribute("data-moving", "true")
  await expect.poll(() => page.evaluate(() => window.__raMap?.padding.bottom)).toBe(120)
  expect(
    await page.evaluate(
      () => (window as unknown as Window & { m8PaddingChanges: number[] }).m8PaddingChanges,
    ),
  ).toEqual([120])
  await finger.close()
})

test("M8: quick list scrolling opens the drawer first, full-height scrolling wins until the top", async ({
  page,
}) => {
  await openServerTrip(page, "M8 scrolling", {
    days: [Array.from({ length: 20 }, (_, index) => samplePlaces[index % samplePlaces.length])],
  })
  await ready(page)
  const finger = await touch(page)
  const point = await center(cards(page).first().getByTestId("stop-card-body"))
  await finger.start(point.x, point.y)
  await finger.move(point.x, point.y - 60)
  await finger.move(point.x, point.y - 200)
  await finger.move(point.x, point.y - 390)
  await finger.end()
  await expect(drawer(page)).toHaveAttribute("data-snap", "full")
  await expect(page.getByTestId("itinerary-list")).not.toHaveAttribute("data-dragging")
  await expect.poll(() => scroll(page).evaluate((node) => node.scrollTop)).toBeGreaterThan(0)
  // Away from the top, a downward swipe scrolls content and must not shrink the drawer.
  await scroll(page).evaluate((node) => {
    node.scrollTop = 400
  })
  await finger.start(120, 500)
  await finger.move(120, 530)
  await finger.move(120, 580)
  await finger.end()
  await expect(drawer(page)).toHaveAttribute("data-snap", "full")
  // A new pull from the top shrinks the drawer, not a card drag.
  await scroll(page).evaluate((node) => {
    node.scrollTop = 0
  })
  await finger.start(120, 300)
  await finger.move(120, 340)
  await finger.move(120, 600)
  await finger.end()
  await expect(drawer(page)).toHaveAttribute("data-snap", "half")
  await expect(page.getByTestId("itinerary-list")).not.toHaveAttribute("data-dragging")
  await finger.close()
})

test("M8: 250ms body hold drags without path requests; navigation, edits and card selection stay separate", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const vibrations: number[] = []
    Object.assign(window, { m8Vibrations: vibrations })
    Object.defineProperty(navigator, "vibrate", {
      value: (ms: number) => {
        vibrations.push(ms)
        return true
      },
    })
  })
  const routeRequests: string[] = []
  page.on("request", (request) => {
    if (/\/api\/route\/(path|legs)$/.test(request.url())) routeRequests.push(request.url())
  })
  await openServerTrip(page, "M8 touch drag", { days: [samplePlaces] })
  await ready(page)
  await snap(page, "End", "full")
  const before = await order(page)
  const baseline = routeRequests.length
  const finger = await touch(page)
  const source = await center(cards(page).first().getByTestId("stop-card-body"))
  const target = await center(cards(page).nth(2).getByTestId("stop-card-body"))
  await finger.start(source.x, source.y)
  await page.waitForTimeout(150)
  await expect(page.getByTestId("itinerary-list")).not.toHaveAttribute("data-dragging")
  await expect(page.getByTestId("itinerary-list")).toHaveAttribute("data-dragging", "")
  await finger.move(target.x, target.y)
  await page.waitForTimeout(500)
  expect(routeRequests).toHaveLength(baseline)
  await expect(drawer(page)).toHaveAttribute("data-snap", "full")
  expect(
    await page.evaluate(
      () => (window as unknown as Window & { m8Vibrations: number[] }).m8Vibrations,
    ),
  ).toEqual([10])
  await finger.end()
  await expect.poll(() => order(page)).not.toEqual(before)
  await expect(page.getByTestId("itinerary-list")).not.toHaveAttribute("data-dragging")
  // Let dnd-kit's short synthetic-click guard finish before starting a new gesture.
  await page.waitForTimeout(80)
  // The card's navigation button must not select, expand, drag, or resize the sheet.
  await cards(page).first().getByTestId("nav-button-go").tap()
  await expect(page.getByTestId("nav-chooser")).toBeVisible()
  await expect(drawer(page)).toHaveAttribute("data-snap", "full")
  await page.getByTestId("dialog-close").click()
  await cards(page).first().getByTestId("stop-card-body").tap()
  await expect(drawer(page)).toHaveAttribute("data-snap", "half")
  const selectedId = await cards(page).first().getAttribute("data-stop-id")
  await expect
    .poll(async () => {
      const marker = await page
        .locator(`[data-testid="map-marker"][data-marker-id="${selectedId}"]`)
        .getByTestId("map-marker-button")
        .boundingBox()
      const sheet = await drawer(page).boundingBox()
      return Boolean(marker && sheet && marker.y >= 56 && marker.y + marker.height <= sheet.y)
    })
    .toBe(true)
  const note = cards(page).first().getByTestId("stop-card-note")
  await note.fill("M8 editable note")
  await expect(note).toHaveValue("M8 editable note")
  await expect(page.getByTestId("itinerary-list")).not.toHaveAttribute("data-dragging")
  await finger.close()
})

test("M8: readonly mobile cards never activate touch dragging", async ({ page, browser }) => {
  const id = await openServerTrip(page, "M8 readonly", { days: [samplePlaces.slice(0, 3)] })
  await ready(page)
  // Wait for the actual collaborative seed to reach the server before inviting a viewer.
  await expect
    .poll(async () => {
      const response = await page.request.get("/api/trips")
      const trips = await response.json()
      return (trips as { id: string; stopCount: number }[]).find((trip) => trip.id === id)
        ?.stopCount
    })
    .toBe(3)
  const detail = await (await page.request.get(`/api/trips/${id}`)).json()
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  })
  try {
    const viewer = await context.newPage()
    await viewer.goto(detail.viewUrl)
    await expect(viewer.getByTestId("itinerary-list")).toHaveAttribute("data-readonly", "true")
    await snap(viewer, "End", "full")
    const before = await order(viewer)
    const point = await center(cards(viewer).first().getByTestId("stop-card-body"))
    const finger = await touch(viewer)
    await finger.start(point.x, point.y)
    await viewer.waitForTimeout(400)
    await expect(viewer.getByTestId("itinerary-list")).not.toHaveAttribute("data-dragging")
    await finger.cancel()
    expect(await order(viewer)).toEqual(before)
    await expect(viewer.getByTestId("stop-card-handle")).toHaveCount(0)
    await finger.close()
  } finally {
    await context.close()
  }
})
