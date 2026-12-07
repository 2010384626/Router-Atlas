import AxeBuilder from "@axe-core/playwright"
import { type BrowserContext, expect, type Locator, type Page, test } from "@playwright/test"
import { type Place, type TripDetail, toSnapshot } from "@route-atlas/core"
import * as Y from "yjs"
import { samplePlaces } from "../src/dev/fixtures/samplePlaces"
import { en } from "../src/locales/en"
import { zhCN } from "../src/locales/zh-CN"
import { openServerTrip } from "./tripSetup"

test.use({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" })

const MAP_WEB =
  /^https:\/\/(uri\.amap\.com\/navigation|api\.map\.baidu\.com\/marker|apis\.map\.qq\.com\/uri\/v1\/routeplan)/
const cards = (page: Page) => page.getByTestId("itinerary-list").getByTestId("stop-card")
const section = (page: Page, id: string) =>
  page.locator(`[data-testid="day-section"][data-day-id="${id}"]`)
const card = (page: Page, id: string) =>
  page.locator(`[data-testid="stop-card"][data-stop-id="${id}"]`)
const goPath = (tripId: string, dayId: string) =>
  `/trip/${tripId}/go?day=${encodeURIComponent(dayId)}`
const progressKey = (tripId: string, dayId: string) => `ra.go.v1.${tripId}.${dayId}`
const progressText = (index: number, total: number, language: "zh-CN" | "en" = "zh-CN") =>
  (language === "en" ? en : zhCN).go.progress
    .replace("{{index}}", String(index))
    .replace("{{total}}", String(total))

async function onlyLocalNetwork(context: BrowserContext) {
  await context.route("**/*", (route) => {
    const url = route.request().url()
    const hostname = new URL(url).hostname
    if (hostname === "localhost" || hostname === "127.0.0.1") return route.continue()
    if (MAP_WEB.test(url))
      return route.fulfill({
        contentType: "text/html",
        body: "<!doctype html><html><head><title>Maps fixture</title></head><body></body></html>",
      })
    // A regression must not load a real map SDK, tile or other external service.
    return route.abort("blockedbyclient")
  })
}

test.beforeEach(async ({ context }) => onlyLocalNetwork(context))

async function sharedState(page: Page, tripId: string) {
  const response = await page.request.get(new URL(`/api/trips/${tripId}`, page.url()).href)
  expect(response.ok()).toBe(true)
  const detail: TripDetail = await response.json()
  const doc = new Y.Doc()
  try {
    Y.applyUpdate(doc, new Uint8Array(Buffer.from(detail.initialState, "base64")))
    return {
      snapshot: toSnapshot(doc),
      // Include all CRDT fields and clocks, not only visible stops. A stray progress
      // field, even one that was subsequently deleted, must not pass this check.
      content: doc.toJSON(),
      vector: Array.from(Y.encodeStateVector(doc)),
    }
  } finally {
    doc.destroy()
  }
}

async function setup(
  page: Page,
  title: string,
  days: readonly (readonly Place[])[] = [samplePlaces.slice(0, 3)],
) {
  const id = await openServerTrip(page, title, { days })
  const count = days.reduce((total, day) => total + day.length, 0)
  await expect(page.getByTestId("day-section")).toHaveCount(days.length)
  await expect(cards(page)).toHaveCount(count)
  await expect(page.getByTestId("sync-status")).toHaveAttribute("data-state", "synced")
  // IndexedDB fixture seeding is a real collaborative write. Wait for its receipt
  // before inviting another context or taking the no-shared-writes baseline.
  await expect.poll(async () => (await sharedState(page, id)).snapshot.stopCount).toBe(count)
  return { id, ...(await sharedState(page, id)) }
}

async function enterGo(page: Page, tripId: string, dayId: string) {
  await section(page, dayId).getByTestId("day-section-more").click()
  await page.getByTestId("day-menu-go").click()
  await expect(page).toHaveURL(new URL(goPath(tripId, dayId), page.url()).href)
  await expect(page.getByTestId("go-page")).toBeVisible()
}

async function current(page: Page, stopId: string) {
  // Wait for the new identity first, then for any outgoing animation to finish.
  await expect(
    page.locator(`[data-testid="go-current-stop"][data-stop-id="${stopId}"]`),
  ).toBeVisible()
  await expect(page.getByTestId("go-current-stop")).toHaveCount(1)
  await expect(page.getByTestId("nav-button-go")).toHaveCount(1)
}

async function invitation(page: Page, tripId: string, role: "edit" | "view") {
  const response = await page.request.get(new URL(`/api/trips/${tripId}`, page.url()).href)
  expect(response.ok()).toBe(true)
  const detail: TripDetail = await response.json()
  const url = role === "edit" ? detail.editUrl : detail.viewUrl
  if (!url) throw new Error("Missing invitation")
  return url
}

async function mapTab(page: Page, action: () => Promise<void>) {
  const opened = page.context().waitForEvent("page")
  await action()
  const popup = await opened
  await popup.waitForURL(MAP_WEB)
  const url = new URL(popup.url())
  await popup.close()
  return url
}

async function deleteStop(page: Page, stopId: string) {
  await card(page, stopId).hover()
  await card(page, stopId).getByTestId("stop-card-more").click()
  await page.getByTestId("stop-menu-delete").click()
  await expect(card(page, stopId)).toHaveCount(0)
}

async function settleSurfaces(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    await Promise.all(
      document
        .getAnimations()
        .filter((animation) => Number.isFinite(animation.effect?.getComputedTiming().endTime))
        .map((animation) => animation.finished.catch(() => {})),
    )
  })
}

async function audit(page: Page) {
  await settleSurfaces(page)
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze()
  expect(
    result.violations.map(({ id, nodes }) => ({
      id,
      nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
    })),
  ).toEqual([])
}

test("M9: a single-place day can start from the collapsed summary", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const { snapshot } = await setup(page, "Single place", [samplePlaces.slice(0, 1)])
  await page.getByTestId("drawer-handle").press("Home")
  await expect(page.getByTestId("mobile-drawer")).toHaveAttribute("data-snap", "collapsed")
  const total = page.getByTestId("drawer-route-total")
  await expect(total).toHaveRole("button")
  await total.press("Enter")
  await current(page, snapshot.days[0].stops[0].id)
})

test("M9: three arrivals, refresh, previous place and completed refresh preserve local progress", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  const trip = await setup(page, "M9 progression", [samplePlaces.slice(0, 4)])
  const day = trip.snapshot.days[0]
  const note = "Booking reference for arrival\nUse the west entrance; keep this whole note visible."
  await cards(page).first().getByTestId("stop-card-body").click()
  await cards(page).first().getByTestId("stop-card-note").fill(note)
  await cards(page).first().getByTestId("stop-card-note").blur()
  await expect
    .poll(async () => (await sharedState(page, trip.id)).snapshot.days[0].stops[0].note)
    .toBe(note)
  const before = await sharedState(page, trip.id)

  await enterGo(page, trip.id, day.id)
  await current(page, day.stops[0].id)
  await expect(page.getByTestId("go-current-stop")).toContainText(note)
  await expect(page.getByTestId("go-next-stop")).toHaveAttribute("data-stop-id", day.stops[1].id)
  await expect(page.getByTestId("go-progress")).toHaveText(progressText(1, 4))
  await expect(page.getByTestId("go-progressbar")).toHaveAttribute("aria-valuemin", "0")
  await expect(page.getByTestId("go-progressbar")).toHaveAttribute("aria-valuemax", "4")
  await expect(page.getByTestId("go-progressbar")).toHaveAttribute("aria-valuenow", "0")
  await expect(page.getByTestId("go-previous")).toBeDisabled()
  await expect(page.getByTestId("editor-shell")).toHaveCount(0)
  await expect(page.getByTestId("map-marker")).toHaveCount(0)

  for (let index = 1; index <= 3; index++) {
    await page.getByTestId("go-arrived").click()
    await current(page, day.stops[index].id)
    await expect(page.getByTestId("go-progress")).toHaveText(progressText(index + 1, 4))
    await expect(page.getByTestId("go-progressbar")).toHaveAttribute("aria-valuenow", String(index))
    if (index < 3)
      await expect(page.getByTestId("go-next-stop")).toHaveAttribute(
        "data-stop-id",
        day.stops[index + 1].id,
      )
  }
  await expect(page.getByTestId("go-next-stop")).toHaveCount(0)
  await page.reload()
  await current(page, day.stops[3].id)
  await page.getByTestId("go-previous").click()
  await current(page, day.stops[2].id)
  await page.reload()
  await current(page, day.stops[2].id)
  await page.getByTestId("go-arrived").click()
  await current(page, day.stops[3].id)
  await page.getByTestId("go-arrived").click()
  await expect(page.getByTestId("go-complete")).toContainText(zhCN.go.complete)
  await expect(page.getByTestId("go-current-stop")).toHaveCount(0)
  await expect(page.getByTestId("nav-button-go")).toHaveCount(0)
  await page.reload()
  await expect(page.getByTestId("go-complete")).toBeVisible()
  await expect(page.getByTestId("go-progressbar")).toHaveAttribute("aria-valuenow", "4")
  expect(await sharedState(page, trip.id)).toEqual(before)
  await page.getByTestId("go-back").click()
  await expect(page).toHaveURL(new RegExp(`/trip/${trip.id}(?:\\?.*)?$`))
  await expect(cards(page)).toHaveCount(4)
})

test("M9: progress is isolated by day and by trip even when a duplicate retains the same IDs", async ({
  page,
}) => {
  const trip = await setup(page, "M9 isolated progress", [
    samplePlaces.slice(0, 3),
    samplePlaces.slice(3, 6),
  ])
  const [first, second] = trip.snapshot.days
  await enterGo(page, trip.id, first.id)
  await page.getByTestId("go-arrived").click()
  await current(page, first.stops[1].id)
  await page.getByTestId("go-back").click()
  await enterGo(page, trip.id, second.id)
  await current(page, second.stops[0].id)
  await page.getByTestId("go-arrived").click()
  await current(page, second.stops[1].id)

  // The actual copy operation preserves day/stop IDs. Using a newly generated
  // trip alone would not catch an implementation that forgot tripId in its key.
  const response = await page.request.post(`/api/trips/${trip.id}/duplicate`)
  expect(response.status()).toBe(201)
  const copy: { id: string } = await response.json()
  const duplicated = await sharedState(page, copy.id)
  expect(duplicated.snapshot.days.map((day) => day.id)).toEqual([first.id, second.id])
  await page.goto(goPath(copy.id, first.id))
  await current(page, first.stops[0].id)
  await page.getByTestId("go-arrived").click()
  await current(page, first.stops[1].id)
  await page.getByTestId("go-arrived").click()
  await current(page, first.stops[2].id)
  await page.goto(goPath(copy.id, second.id))
  await current(page, second.stops[0].id)
  await page.goto(goPath(trip.id, first.id))
  await current(page, first.stops[1].id)
  await page.goto(goPath(trip.id, second.id))
  await current(page, second.stops[1].id)
  const savedKeys = await page.evaluate(() =>
    Object.keys(localStorage).filter((key) => key.startsWith("ra.go.v1.")),
  )
  expect(savedKeys).toEqual(
    expect.arrayContaining([
      progressKey(trip.id, first.id),
      progressKey(trip.id, second.id),
      progressKey(copy.id, first.id),
    ]),
  )
})

test("M9: a viewer can advance independently without editing the shared document", async ({
  page,
  browser,
}) => {
  const trip = await setup(page, "M9 viewer")
  const day = trip.snapshot.days[0]
  const url = await invitation(page, trip.id, "view")
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    locale: "zh-CN",
    reducedMotion: "reduce",
  })
  try {
    await onlyLocalNetwork(context)
    const viewer = await context.newPage()
    await viewer.goto(url)
    await expect(viewer.getByTestId("sync-status")).toHaveAttribute("data-state", "synced")
    await expect(cards(viewer)).toHaveCount(3)
    await expect(viewer.getByTestId("itinerary-list")).toHaveAttribute("data-readonly", "true")
    await section(viewer, day.id).getByTestId("day-section-more").click()
    await expect(viewer.getByRole("menu").getByRole("menuitem")).toHaveCount(1)
    await expect(viewer.getByTestId("day-menu-go")).toBeVisible()
    await expect(viewer.getByTestId("day-menu-delete")).toHaveCount(0)
    await viewer.getByTestId("day-menu-go").click()
    await current(viewer, day.stops[0].id)

    const before = await sharedState(page, trip.id)
    await enterGo(page, trip.id, day.id)
    await page.getByTestId("go-arrived").click()
    await current(page, day.stops[1].id)
    await page.getByTestId("go-arrived").click()
    await current(page, day.stops[2].id)
    await current(viewer, day.stops[0].id)
    await viewer.getByTestId("go-arrived").click()
    await current(viewer, day.stops[1].id)
    await viewer.reload()
    await current(viewer, day.stops[1].id)
    await current(page, day.stops[2].id)
    await expect(viewer.getByTestId("go-arrived")).toBeEnabled()
    await expect(viewer.getByTestId("stop-card-note")).toHaveCount(0)
    expect(await sharedState(page, trip.id)).toEqual(before)
    await viewer.getByTestId("go-back").click()
    await expect(viewer.getByTestId("itinerary-list")).toHaveAttribute("data-readonly", "true")
    await expect(viewer.getByTestId("undo")).toHaveCount(0)
    await expect(viewer.getByTestId("stop-card-handle")).toHaveCount(0)
  } finally {
    await context.close()
  }
})

test("M9: collaborative reorder retains identity and remote deletions never leave a stale destination", async ({
  page,
  browser,
}) => {
  const errors: string[] = []
  const trip = await setup(page, "M9 collaborative changes", [samplePlaces.slice(0, 4)])
  const day = trip.snapshot.days[0]
  const [first, second, third, fourth] = day.stops
  const url = await invitation(page, trip.id, "edit")
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    locale: "zh-CN",
    reducedMotion: "reduce",
  })
  try {
    await onlyLocalNetwork(context)
    const peer = await context.newPage()
    peer.on("pageerror", (error) => errors.push(error.message))
    await peer.goto(url)
    await expect(peer.getByTestId("sync-status")).toHaveAttribute("data-state", "synced")
    await enterGo(peer, trip.id, day.id)
    await peer.getByTestId("go-arrived").click()
    await current(peer, second.id)
    const handle = card(page, first.id).getByTestId("stop-card-handle")
    await handle.focus()
    await page.keyboard.press("Space")
    await expect(handle).toHaveAttribute("aria-pressed", "true")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Space")
    await expect(cards(page).first()).toHaveAttribute("data-stop-id", second.id)
    await current(peer, second.id)
    await expect(peer.getByTestId("go-next-stop")).toHaveAttribute("data-stop-id", first.id)
    await expect(peer.getByTestId("go-progress")).toHaveText(progressText(1, 4))

    await deleteStop(page, first.id)
    await current(peer, second.id)
    await expect(peer.getByTestId("go-next-stop")).toHaveAttribute("data-stop-id", third.id)
    await deleteStop(page, second.id)
    await expect(peer.getByTestId("go-current-stop")).not.toHaveAttribute("data-stop-id", second.id)
    const remainingId = await peer.getByTestId("go-current-stop").getAttribute("data-stop-id")
    expect([third.id, fourth.id]).toContain(remainingId)
    await expect(peer.getByTestId("go-arrived")).toBeEnabled()
    await peer.reload()
    await current(peer, remainingId ?? "")

    await section(page, day.id).getByTestId("day-section-more").click()
    await page.getByTestId("day-menu-delete").click()
    await page.getByTestId("confirm-dialog-confirm").click()
    await expect(peer.getByTestId("go-day-missing")).toBeVisible()
    await expect(peer.getByTestId("go-current-stop")).toHaveCount(0)
    await expect(peer.getByTestId("nav-button-go")).toHaveCount(0)
    await expect(peer.getByTestId("go-arrived")).toHaveCount(0)
    await peer.reload()
    await expect(peer.getByTestId("go-day-missing")).toBeVisible()
    expect(errors).toEqual([])
  } finally {
    await context.close()
  }
})

test("M9: empty and invalid days are distinct, corrupt progress recovers, and nonmembers cannot open go", async ({
  page,
  browser,
}) => {
  const trip = await setup(page, "M9 empty and invalid", [samplePlaces.slice(0, 3), []])
  const [first, empty] = trip.snapshot.days
  await page.goto(goPath(trip.id, empty.id))
  await expect(page.getByTestId("go-empty")).toBeVisible()
  await expect(page.getByTestId("go-complete")).toHaveCount(0)
  await expect(page.getByTestId("go-arrived")).toHaveCount(0)
  await page.goto(goPath(trip.id, "missing-day"))
  await expect(page.getByTestId("go-day-missing")).toBeVisible()
  await expect(page.getByTestId("go-empty")).toHaveCount(0)
  await expect(page.getByTestId("go-current-stop")).toHaveCount(0)
  await expect(page.getByTestId("nav-button-go")).toHaveCount(0)
  await page.getByTestId("go-back").click()
  await expect(cards(page)).toHaveCount(3)
  await page.evaluate(
    (key) => localStorage.setItem(key, "{not-json"),
    progressKey(trip.id, first.id),
  )
  await enterGo(page, trip.id, first.id)
  await current(page, first.stops[0].id)
  await page.getByTestId("go-arrived").click()
  await current(page, first.stops[1].id)
  await page.reload()
  await current(page, first.stops[1].id)

  const outsiderContext = await browser.newContext({ reducedMotion: "reduce" })
  try {
    await onlyLocalNetwork(outsiderContext)
    const outsider = await outsiderContext.newPage()
    await outsider.goto(new URL(goPath(trip.id, first.id), page.url()).href)
    await expect(outsider.getByTestId("trip-not-found")).toBeVisible()
    await expect(outsider.getByTestId("go-current-stop")).toHaveCount(0)
    await expect(outsider.getByTestId("go-arrived")).toHaveCount(0)
  } finally {
    await outsiderContext.close()
  }
})

test("M9: denied localStorage falls back to usable in-memory progress", async ({ page }) => {
  const errors: string[] = []
  const trip = await setup(page, "M9 denied storage")
  const day = trip.snapshot.days[0]
  page.on("pageerror", (error) => errors.push(error.message))
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      get() {
        throw new DOMException("Storage denied", "SecurityError")
      },
    })
  })
  await page.goto(goPath(trip.id, day.id))
  await current(page, day.stops[0].id)
  await page.getByTestId("go-arrived").click()
  await current(page, day.stops[1].id)
  await page.getByTestId("go-previous").click()
  await current(page, day.stops[0].id)
  await page.getByTestId("go-arrived").click()
  await current(page, day.stops[1].id)
  await page.reload()
  // Storage denial cannot promise persistence, but it must not break the page.
  await current(page, day.stops[0].id)
  for (const stop of day.stops) {
    await current(page, stop.id)
    await page.getByTestId("go-arrived").click()
  }
  await expect(page.getByTestId("go-complete")).toBeVisible()
  expect(errors).toEqual([])
})

test("M9: primary navigation uses the current destination and day mode without marking arrival", async ({
  page,
}) => {
  const trip = await setup(page, "M9 navigation")
  const day = trip.snapshot.days[0]
  await section(page, day.id).getByTestId("day-mode-walking").click()
  await expect
    .poll(async () => (await sharedState(page, trip.id)).snapshot.days[0].mode)
    .toBe("walking")
  const before = await sharedState(page, trip.id)
  await enterGo(page, trip.id, day.id)
  await current(page, day.stops[0].id)
  const progressBefore = await page.evaluate(
    (key) => localStorage.getItem(key),
    progressKey(trip.id, day.id),
  )
  await page.getByTestId("nav-button-go").press("Enter")
  await expect(page.getByTestId("nav-chooser")).toBeVisible()
  const first = await mapTab(page, () => page.getByTestId("nav-app-amap").press("Enter"))
  expect(first.searchParams.get("to")).toBe(
    `${day.stops[0].lng},${day.stops[0].lat},${day.stops[0].name}`,
  )
  expect(first.searchParams.get("mode")).toBe("walk")
  await page.keyboard.press("Escape")
  await current(page, day.stops[0].id)
  await expect(page.getByTestId("go-progress")).toHaveText(progressText(1, 3))
  expect(
    await page.evaluate((key) => localStorage.getItem(key), progressKey(trip.id, day.id)),
  ).toBe(progressBefore)
  expect(await sharedState(page, trip.id)).toEqual(before)

  await page.getByTestId("go-arrived").click()
  await current(page, day.stops[1].id)
  const next = await mapTab(page, () => page.getByTestId("nav-button-go").click())
  expect(next.searchParams.get("to")).toBe(
    `${day.stops[1].lng},${day.stops[1].lat},${day.stops[1].name}`,
  )
  expect(next.searchParams.get("mode")).toBe("walk")
  await expect(page.getByTestId("nav-chooser")).toHaveCount(0)
  await page.keyboard.press("Escape")
  await current(page, day.stops[1].id)
  await page.getByTestId("go-back").click()
  await section(page, day.id).getByTestId("day-mode-bicycling").click()
  await expect
    .poll(async () => (await sharedState(page, trip.id)).snapshot.days[0].mode)
    .toBe("bicycling")
  await enterGo(page, trip.id, day.id)
  await current(page, day.stops[1].id)
  const bike = await mapTab(page, () => page.getByTestId("nav-button-go").click())
  expect(bike.searchParams.get("mode")).toBe("ride")
  expect(bike.searchParams.get("to")).toBe(next.searchParams.get("to"))
  await page.keyboard.press("Escape")
  await current(page, day.stops[1].id)
})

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

async function center(locator: Locator) {
  const box = await locator.boundingBox()
  if (!box) throw new Error("Missing touch target")
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

async function collapse(page: Page) {
  await page.getByTestId("drawer-handle").press("Home")
  await expect(page.getByTestId("mobile-drawer")).toHaveAttribute("data-snap", "collapsed")
  await expect(page.getByTestId("mobile-drawer")).not.toHaveAttribute("data-moving", "true")
}

test.describe("M9 mobile", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

  test("500ms summary hold enters; a tap, scroll movement or canceled touch never does", async ({
    page,
  }) => {
    // Install before navigation, so no timers are created under a different clock.
    await page.clock.install()
    const trip = await setup(page, "M9 summary hold")
    const day = trip.snapshot.days[0]
    await collapse(page)
    const total = page.getByTestId("drawer-route-total")
    await expect(total).toBeVisible()
    await page.clock.pauseAt(await page.evaluate(() => Date.now() + 100))
    await total.tap()
    await page.clock.runFor(600)
    await expect(page.getByTestId("go-page")).toHaveCount(0)

    const finger = await touch(page)
    try {
      const point = await center(total)
      await finger.start(point.x, point.y)
      await finger.move(point.x, point.y - 35)
      await finger.move(point.x, point.y - 130)
      await page.clock.runFor(600)
      await finger.end()
      await expect(page.getByTestId("go-page")).toHaveCount(0)
      await collapse(page)
      const next = await center(total)
      await finger.start(next.x, next.y)
      await finger.cancel()
      await page.clock.runFor(600)
      await expect(page.getByTestId("go-page")).toHaveCount(0)
      await finger.start(next.x, next.y)
      await page.clock.runFor(499)
      await expect(page.getByTestId("go-page")).toHaveCount(0)
      await page.clock.runFor(1)
      await page.clock.resume()
      await expect(page).toHaveURL(new URL(goPath(trip.id, day.id), page.url()).href)
      await finger.end()
      await current(page, day.stops[0].id)
      await expect(page.getByTestId("go-progress")).toHaveText(progressText(1, 3))
    } finally {
      await page.clock.resume()
      await finger.close()
    }
  })

  test("summary has a keyboard equivalent, and right swipe returns without confusing vertical scrolling", async ({
    page,
  }) => {
    const trip = await setup(page, "M9 keyboard and swipe")
    const day = trip.snapshot.days[0]
    await collapse(page)
    const total = page.getByTestId("drawer-route-total")
    await total.focus()
    await page.keyboard.press("Enter")
    await current(page, day.stops[0].id)
    await page.getByTestId("go-arrived").press("Enter")
    await current(page, day.stops[1].id)
    const finger = await touch(page)
    try {
      const box = await page.getByTestId("go-current-stop").boundingBox()
      if (!box) throw new Error("Missing current place")
      const x = box.x + 32
      const y = box.y + 40
      await finger.start(x, y)
      await finger.move(x + 4, y + 50)
      await finger.move(x + 8, y + 100)
      await finger.end()
      await current(page, day.stops[1].id)
      const updated = await page.getByTestId("go-current-stop").boundingBox()
      if (!updated) throw new Error("Missing current place after scroll")
      const startX = updated.x + 32
      const startY = updated.y + 40
      await finger.start(startX, startY)
      await finger.move(startX + 90, startY + 2)
      await finger.move(startX + 180, startY + 4)
      await finger.end()
      await current(page, day.stops[0].id)
      await expect(page.getByTestId("go-previous")).toBeDisabled()
      await page.reload()
      await current(page, day.stops[0].id)
    } finally {
      await finger.close()
    }
  })
})

for (const language of ["zh-CN", "en"] as const) {
  for (const theme of ["light", "dark"] as const) {
    test(`M9: narrow-screen keyboard, reduced motion and AA audit (${language}/${theme})`, async ({
      page,
    }) => {
      test.setTimeout(60_000)
      const copy = language === "en" ? en : zhCN
      await page.setViewportSize({ width: 360, height: 640 })
      await page.emulateMedia({ reducedMotion: "reduce", colorScheme: theme })
      await page.addInitScript(
        ({ language, theme }) => {
          localStorage.setItem("ra.lang", language)
          localStorage.setItem("ra.theme", theme)
        },
        { language, theme },
      )
      const trip = await setup(page, "M9 accessibility", [
        [
          {
            ...samplePlaces[0],
            name: "A long riverside destination with courtyard and garden entry",
          },
          samplePlaces[1],
        ],
      ])
      const day = trip.snapshot.days[0]
      await page.goto(goPath(trip.id, day.id))
      await current(page, day.stops[0].id)
      await expect(page.locator("html")).toHaveAttribute("lang", language)
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme)
      await expect(page.getByTestId("go-progress")).toHaveText(progressText(1, 2, language))
      await expect(page.getByTestId("go-arrived")).toHaveText(copy.go.arrived)
      await expect(page.getByTestId("nav-button-go")).toHaveText(copy.go.go)
      await expect(page.getByTestId("nav-button-go")).toHaveAccessibleName(
        copy.a11y.goTo.replace("{{name}}", day.stops[0].name),
      )
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      )
      for (const id of ["go-back", "go-previous", "go-arrived", "nav-button-go"]) {
        const box = await page.getByTestId(id).boundingBox()
        expect(box?.width).toBeGreaterThanOrEqual(44)
        expect(box?.height).toBeGreaterThanOrEqual(44)
      }
      await audit(page)
      await page.screenshot({
        path: test.info().outputPath(`go-${language}-${theme}.png`),
        fullPage: true,
      })
      await page.getByTestId("nav-button-go").press("Enter")
      await expect(page.getByTestId("nav-chooser")).toBeVisible()
      await audit(page)
      await page.keyboard.press("Escape")
      await expect(page.getByTestId("nav-button-go")).toBeFocused()
      await current(page, day.stops[0].id)
      await page.getByTestId("go-arrived").press("Enter")
      await current(page, day.stops[1].id)
      await expect(page.getByTestId("go-progress")).toHaveText(progressText(2, 2, language))
      await expect(page.getByTestId("go-current-stop")).toHaveCSS("transform", "none")
      await expect(page.getByTestId("go-next-stop")).toHaveCount(0)
      await page.getByTestId("go-arrived").press("Enter")
      await expect(page.getByTestId("go-complete")).toContainText(copy.go.complete)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      )
      await audit(page)
    })
  }
}

test.describe("M9 normal motion", () => {
  test.use({ reducedMotion: "no-preference" })

  test("M9: animated advancement keeps only the live destination interactive and restores focus", async ({
    page,
  }) => {
    const trip = await setup(page, "M9 animated progression")
    const day = trip.snapshot.days[0]
    await page.goto(goPath(trip.id, day.id))
    await current(page, day.stops[0].id)
    await page.getByTestId("go-arrived").click()
    await current(page, day.stops[1].id)
    await expect(page.getByTestId("go-current-stop").getByRole("heading")).toBeFocused()
    await expect(page.getByTestId("go-arrived")).toHaveCount(1)
    await expect(page.locator("[inert] button")).toHaveCount(0)
    await page.getByTestId("go-arrived").press("Enter")
    await current(page, day.stops[2].id)
    await page.getByTestId("go-previous").click()
    await current(page, day.stops[1].id)
    await expect(page.getByTestId("go-current-stop").getByRole("heading")).toBeFocused()
    await page.getByTestId("go-arrived").click()
    await current(page, day.stops[2].id)
    await page.getByTestId("go-arrived").click()
    await expect(page.getByTestId("go-complete")).toBeVisible()
    await expect(page.getByTestId("go-complete").getByRole("heading")).toBeFocused()
    await expect(page.getByTestId("nav-button-go")).toHaveCount(0)
  })
})
