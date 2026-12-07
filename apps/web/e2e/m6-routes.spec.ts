import { expect, type Page, type Route, test } from "@playwright/test"
import { formatLegSummary, type LatLng, type PathLeg, type TravelMode } from "@route-atlas/core"
import * as Y from "yjs"
import { samplePlaces } from "../src/dev/fixtures/samplePlaces"
import { en } from "../src/locales/en"
import { zhCN } from "../src/locales/zh-CN"
import { openServerTrip } from "./tripSetup"

test.use({ viewport: { width: 1440, height: 1400 }, reducedMotion: "reduce" })
const sections = (page: Page) => page.getByTestId("day-section")
const cards = (page: Page) => page.getByTestId("itinerary-list").getByTestId("stop-card")
const status = (page: Page, index = 0) => sections(page).nth(index).getByTestId("route-status")
const order = (page: Page) =>
  cards(page).evaluateAll((nodes) => nodes.map((n) => n.getAttribute("data-stop-id")))
const mapState = (page: Page) => page.evaluate(() => window.__raMap)
const wait = (page: Page, ms = 650) => page.waitForTimeout(ms)

interface PathInput {
  mode: TravelMode
  points: LatLng[]
}
function pathResponse(input: PathInput, options: { snapped?: boolean; expiresIn?: number } = {}) {
  const now = Date.now()
  return {
    legs: input.points.slice(1).map((to, i): PathLeg => {
      const from = input.points[i]
      const offset = options.snapped ? 0.0005 : 0
      const n = input.mode === "driving" ? 1 : input.mode === "walking" ? 2 : 3
      return {
        geometrySource: "road",
        source: "road",
        fetchedAt: now - 100,
        expiresAt: now + (options.expiresIn ?? 900000),
        distanceM: 1234 * n + i,
        durationS: 321 * n + i,
        path: [
          { lat: Number((from.lat + offset).toFixed(6)), lng: from.lng },
          { lat: Number((from.lat + 0.001 * n).toFixed(6)), lng: to.lng },
          { lat: Number((to.lat + offset).toFixed(6)), lng: to.lng },
        ],
      }
    }),
  }
}
async function fulfill(route: Route, body: unknown) {
  await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(body) })
}
async function ready(page: Page, index = 0) {
  await expect(status(page, index)).toHaveAttribute("data-route-state", /mock|road/)
}
async function changeMode(page: Page, mode: TravelMode, index = 0) {
  await sections(page).nth(index).getByTestId(`day-mode-${mode}`).click()
}
async function share(page: Page) {
  await page.getByTestId("share-button").click()
  const link = await page.getByTestId("share-link").inputValue()
  await page.getByTestId("dialog-close").click()
  return link
}

for (const [language, theme] of [
  ["zh-CN", "light"],
  ["en", "dark"],
] as const) {
  test(`M6: bent mock geometry, same-result totals and mode change (${language}/${theme})`, async ({
    page,
  }) => {
    await page.addInitScript(
      ({ language, theme }) => {
        localStorage.setItem("ra.lang", language)
        localStorage.setItem("ra.theme", theme)
      },
      { language, theme },
    )
    const requests: PathInput[] = []
    let response: { legs: PathLeg[] } | undefined
    page.on("request", (r) => {
      if (r.url().endsWith("/api/route/path")) requests.push(r.postDataJSON())
    })
    page.on("response", async (r) => {
      if (r.url().endsWith("/api/route/path") && r.ok()) response = await r.json()
    })
    await openServerTrip(page, "M6 sample geometry", { days: [samplePlaces.slice(0, 3)] })
    await ready(page)
    await expect.poll(() => response?.legs.length).toBe(2)
    const state = await mapState(page)
    const paths = state?.routes.filter((r) => r.kind === "mock").flatMap((r) => r.paths)
    expect(paths).toEqual(response?.legs.map((leg) => leg.path))
    expect(paths?.every((path) => path.length >= 3)).toBe(true)
    expect(state?.routes.filter((r) => r.kind === "mock").every((r) => r.arrows)).toBe(true)
    expect(state?.markers.filter((m) => m.kind === "stop").map((m) => m.label)).toEqual([
      "1",
      "2",
      "3",
    ])
    const copy = language === "en" ? en : zhCN
    await expect(status(page)).toContainText(copy.route.mock)
    const total = response?.legs.reduce(
      (sum, leg) => ({
        distanceM: sum.distanceM + leg.distanceM,
        durationS: sum.durationS + leg.durationS,
        estimate: true,
      }),
      { distanceM: 0, durationS: 0, estimate: true },
    )
    if (!total) throw new Error("Missing path totals")
    await expect(sections(page).first().getByTestId("day-route-total")).toHaveText(
      formatLegSummary(language, total),
    )
    const firstPaths = JSON.stringify(paths)
    await changeMode(page, "walking")
    await ready(page)
    await expect
      .poll(async () =>
        JSON.stringify(
          (await mapState(page))?.routes.filter((r) => r.kind === "mock").flatMap((r) => r.paths),
        ),
      )
      .not.toBe(firstPaths)
    expect(requests.at(-1)?.mode).toBe("walking")
    await expect(page.getByTestId("route-legend")).toBeVisible()
  })
}

test("M6: only current day loads; show-all, theme and camera do not plan all days", async ({
  page,
}) => {
  const requests: PathInput[] = []
  page.on("request", (r) => {
    if (r.url().endsWith("/api/route/path")) requests.push(r.postDataJSON())
  })
  await openServerTrip(page, "M6 on demand", {
    days: [samplePlaces.slice(0, 3), samplePlaces.slice(3)],
  })
  await ready(page)
  expect(requests).toHaveLength(1)
  const dayIds = await sections(page).evaluateAll((nodes) =>
    nodes.map((n) => n.getAttribute("data-day-id")),
  )
  expect(
    (await mapState(page))?.routes
      .filter((r) => r.dayId === dayIds[1])
      .every((r) => r.kind === "schematic" && r.dimmed && !r.arrows),
  ).toBe(true)
  await page.getByTestId("map-fit-all").click()
  await page.getByTestId("theme-toggle").first().click()
  await wait(page)
  expect(requests).toHaveLength(1)
  await sections(page).nth(1).getByTestId("day-section-focus").click()
  await ready(page, 1)
  expect(requests).toHaveLength(2)
  await page.getByTestId("map-fit-all").click()
  await wait(page)
  expect(requests).toHaveLength(2)
  await sections(page).first().getByTestId("day-section-focus").click()
  await ready(page)
  await wait(page)
  expect(requests).toHaveLength(2)
})

test("M6: dragging is schematic and issues zero path/legs requests; cancel restores cache", async ({
  page,
}) => {
  let requests = 0
  page.on("request", (r) => {
    if (/\/api\/route\/(path|legs)$/.test(r.url())) requests++
  })
  await openServerTrip(page, "M6 drag", { days: [samplePlaces.slice(0, 4)] })
  await ready(page)
  const initialOrder = await order(page)
  const initialPaths = (await mapState(page))?.routes
  const baseline = requests
  const handle = cards(page).first().getByTestId("stop-card-handle")
  await handle.focus()
  await page.keyboard.press("Space")
  await page.keyboard.press("ArrowDown")
  await expect(status(page)).toHaveAttribute("data-route-state", "preview")
  expect((await mapState(page))?.routes.every((r) => r.kind === "schematic" && !r.arrows)).toBe(
    true,
  )
  await wait(page)
  expect(requests).toBe(baseline)
  await page.keyboard.press("Escape")
  await ready(page)
  await wait(page)
  expect(await order(page)).toEqual(initialOrder)
  expect((await mapState(page))?.routes).toEqual(initialPaths)
  expect(requests).toBe(baseline)
  await handle.focus()
  await page.keyboard.press("Space")
  await page.keyboard.press("ArrowDown")
  await wait(page)
  expect(requests).toBe(baseline)
  await page.keyboard.press("Space")
  await ready(page)
  expect(requests).toBe(baseline + 1)
  expect(await order(page)).not.toEqual(initialOrder)
})

test("M6: cross-day drag keeps original marker color until drop and loads only the new active day", async ({
  page,
}) => {
  const requests: PathInput[] = []
  page.on("request", (request) => {
    if (request.url().endsWith("/api/route/path")) requests.push(request.postDataJSON())
  })
  await openServerTrip(page, "M6 cross-day", {
    days: [samplePlaces.slice(0, 4), samplePlaces.slice(4)],
  })
  await ready(page)
  await sections(page).nth(1).getByTestId("day-section-collapse").click()
  const first = cards(page).first()
  const id = await first.getAttribute("data-stop-id")
  const marker = (await mapState(page))?.markers.find((item) => item.id === id)
  const day2 = await sections(page).nth(1).getAttribute("data-day-id")
  const baseline = requests.length
  await first.hover()
  const handle = await first.getByTestId("stop-card-handle").boundingBox()
  const header = await sections(page).nth(1).getByTestId("day-section-header").boundingBox()
  if (!handle || !header) throw new Error("Missing cross-day drop target")
  await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2)
  await page.mouse.down()
  await page.mouse.move(handle.x + handle.width / 2, handle.y + 12, { steps: 3 })
  await page.mouse.move(header.x + header.width / 2, header.y + header.height / 2, { steps: 12 })
  await expect(status(page)).toHaveAttribute("data-route-state", "preview")
  await wait(page)
  expect(requests).toHaveLength(baseline)
  expect((await mapState(page))?.markers.find((item) => item.id === id)?.tone).toEqual(marker?.tone)
  await page.mouse.up()
  await expect(page.locator(`[data-testid="stop-card"][data-stop-id="${id}"]`)).toHaveAttribute(
    "data-day-id",
    day2 ?? "",
  )
  await ready(page, 1)
  expect(requests).toHaveLength(baseline + 1)
  expect(requests.at(-1)?.points).toHaveLength(3)
  expect((await mapState(page))?.markers.find((item) => item.id === id)?.tone).not.toEqual(
    marker?.tone,
  )
})

test("M6: late mode results cannot overwrite latest routes; delete/unmount cancels subscriptions", async ({
  page,
}) => {
  let release!: () => void
  let delayedInput: PathInput | undefined
  await page.route("**/api/route/path", async (route) => {
    const input = route.request().postDataJSON() as PathInput
    if (input.mode === "walking") {
      delayedInput = input
      await new Promise<void>((resolve) => {
        release = resolve
      })
    }
    await fulfill(route, pathResponse(input)).catch(() => {})
  })
  await openServerTrip(page, "M6 latest generation", { days: [samplePlaces.slice(0, 3)] })
  await ready(page)
  await changeMode(page, "walking")
  await expect.poll(() => Boolean(delayedInput)).toBe(true)
  await changeMode(page, "bicycling")
  await ready(page)
  const bicycle = (await mapState(page))?.routes
  release()
  await wait(page)
  expect((await mapState(page))?.routes).toEqual(bicycle)
  if (!delayedInput) throw new Error("Missing delayed input")
  expect(bicycle?.filter((r) => r.kind === "road").flatMap((r) => r.paths)).toEqual(
    pathResponse({ ...delayedInput, mode: "bicycling" }).legs.map((l) => l.path),
  )
  await cards(page).last().getByTestId("stop-card-more").click()
  await page.getByTestId("stop-menu-delete").click()
  await expect(cards(page)).toHaveCount(2)
  await ready(page)
  expect(
    (await mapState(page))?.routes.filter((r) => r.kind === "road").flatMap((r) => r.paths),
  ).toHaveLength(1)
  await page.goto("/")
  expect(await page.evaluate(() => window.__raMap)).toBeUndefined()
})

test("M6: mixed road/schematic, snapped endpoints, quota and deduplicated retry", async ({
  page,
}) => {
  let requests = 0
  await page.route("**/api/route/path", async (route) => {
    requests++
    const response = pathResponse(route.request().postDataJSON(), { snapped: true })
    response.legs[1] = {
      geometrySource: "unavailable",
      source: "road",
      path: null,
      distanceM: 777,
      durationS: 222,
      reason: requests === 1 ? "no_route" : "quota",
    }
    await fulfill(route, response)
  })
  await page.clock.install()
  await openServerTrip(page, "M6 partial", { days: [samplePlaces.slice(0, 3)] })
  await expect(status(page)).toHaveAttribute("data-route-state", "partial")
  const state = await mapState(page)
  expect(state?.routes.map((r) => r.kind)).toEqual(
    expect.arrayContaining(["road", "schematic", "connector"]),
  )
  expect(state?.routes.filter((r) => r.kind !== "road").every((r) => !r.arrows)).toBe(true)
  const road = state?.routes.find((r) => r.kind === "road")?.paths[0]
  expect(road?.[0]).not.toEqual(state?.markers[0].position)
  await expect(status(page)).toContainText(zhCN.route.noRoute)
  await expect(status(page)).toContainText(zhCN.route.connectorHint)
  await expect(sections(page).first().getByTestId("day-route-total")).toHaveText(
    formatLegSummary("zh-CN", { distanceM: 1234 + 777, durationS: 321 + 222 }),
  )
  await expect(page.getByTestId("route-retry")).toBeDisabled()
  await page.clock.fastForward(61000)
  await expect(page.getByTestId("route-retry")).toBeEnabled()
  await page.getByTestId("route-retry").dblclick({ force: true })
  await expect.poll(() => requests).toBe(2)
  await expect(status(page)).toContainText(zhCN.route.quota)
  await page.clock.fastForward(120000)
  expect(requests).toBe(2)
})

test("M6: expired geometry stays dimmed offline; changed inputs never reuse old geometry", async ({
  page,
}) => {
  let calls = 0
  await page.clock.install()
  await page.route("**/api/route/path", async (route) => {
    calls++
    if (calls > 1) return route.abort("internetdisconnected")
    await fulfill(route, pathResponse(route.request().postDataJSON(), { expiresIn: 2000 }))
  })
  await openServerTrip(page, "M6 stale", { days: [samplePlaces.slice(0, 3), []] })
  await ready(page)
  const oldPaths = (await mapState(page))?.routes
    .filter((r) => r.kind === "road")
    .flatMap((r) => r.paths)
  expect(oldPaths).toHaveLength(2)
  await page.clock.fastForward(3000)
  await page.context().setOffline(true)
  await sections(page).nth(1).getByTestId("day-section-focus").click()
  await sections(page).first().getByTestId("day-section-focus").click()
  await expect(status(page)).toHaveAttribute("data-route-state", "stale")
  const stale = (await mapState(page))?.routes.filter((r) => r.kind === "road")
  expect(stale?.flatMap((r) => r.paths)).toEqual(oldPaths)
  expect(stale?.every((r) => r.dimmed && !r.arrows)).toBe(true)
  await expect(sections(page).first().getByTestId("day-route-total")).toContainText("≈")
  await expect(status(page)).toContainText(zhCN.route.offline)
  await changeMode(page, "walking")
  await expect(status(page)).toHaveAttribute("data-route-state", "schematic")
  expect((await mapState(page))?.routes.every((r) => r.kind === "schematic")).toBe(true)
  await page.context().setOffline(false)
})

test("M6: optimize deterministic six-place order, one-step undo, endpoint lock and no-improvement", async ({
  page,
}) => {
  const id = await openServerTrip(page, "M6 optimize", { days: [samplePlaces] })
  await ready(page)
  const before = await order(page)
  const points = before.map((id, i) => ({ id, lat: samplePlaces[i].lat, lng: samplePlaces[i].lng }))
  const expected = await (
    await page.request.post("/api/route/optimize", {
      data: { mode: "driving", points, lockStart: false, lockEnd: false },
    })
  ).json()
  expect(expected.improved).toBe(true)
  await sections(page).first().getByTestId("optimize-button").click()
  await expect.poll(() => order(page)).toEqual(expected.order)
  await ready(page)
  await expect(page.getByTestId("optimize-result")).toContainText(
    zhCN.optimize.successEstimate.split("{{")[0],
  )
  await page.getByTestId("toast-undo").click()
  await expect.poll(() => order(page)).toEqual(before)
  await ready(page)
  await cards(page).first().getByTestId("stop-card-body").click()
  await cards(page).first().getByTestId("stop-card-lock-start").click()
  await sections(page).first().getByTestId("optimize-button").click()
  await expect(sections(page).first().getByTestId("optimize-button")).toHaveAttribute(
    "data-state",
    "idle",
  )
  expect((await order(page))[0]).toBe(before[0])
  await ready(page)
  await sections(page).first().getByTestId("optimize-button").click()
  await expect(page.getByTestId("toast")).toContainText([zhCN.optimize.noImprovement])
  // Read authoritative collaborative state, not a test-only application global.
  await expect(page.getByTestId("sync-status")).toHaveAttribute("data-state", "synced")
  const detail = await (await page.request.get(`/api/trips/${id}`)).json()
  const doc = new Y.Doc()
  Y.applyUpdate(doc, new Uint8Array(Buffer.from(detail.initialState, "base64")))
  expect(JSON.stringify(doc.toJSON())).not.toMatch(
    /geometrySource|distanceM|durationS|polyline|fetchedAt/,
  )
  doc.destroy()
})

test("M6: time-only savings do not claim less distance; path failure leaves committed order", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("ra.lang", "en"))
  let failPath = false
  await page.route("**/api/route/path", async (route) => {
    if (failPath) return route.abort("failed")
    await route.continue()
  })
  await page.route("**/api/route/optimize", async (route) => {
    const { points } = route.request().postDataJSON()
    failPath = true
    await fulfill(route, {
      order: points.map((point: { id: string }) => point.id).reverse(),
      before: { distanceM: 1000, durationS: 600 },
      after: { distanceM: 1500, durationS: 300 },
      improved: true,
      source: "road",
    })
  })
  await openServerTrip(page, "M6 time savings", { days: [samplePlaces.slice(0, 3)] })
  await ready(page)
  const original = await order(page)
  await sections(page).first().getByTestId("optimize-button").click()
  await expect.poll(() => order(page)).toEqual([...original].reverse())
  await expect(page.getByTestId("optimize-result")).toContainText(
    en.optimize.successTime.split("{{")[0],
  )
  await expect(page.getByTestId("optimize-result")).not.toContainText("km")
  await expect(status(page)).toHaveAttribute("data-route-state", "schematic")
  expect(await order(page)).toEqual([...original].reverse())
  await expect(status(page)).toContainText(en.route.unavailable)
})

test("M6: collaborator invalidates animation; next shared reorder yields matching local paths", async ({
  page,
  browser,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await openServerTrip(page, "M6 collaboration", { days: [samplePlaces] })
  await ready(page)
  const link = await share(page)
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1400 },
    reducedMotion: "reduce",
  })
  try {
    const peer = await context.newPage()
    await peer.goto(link)
    await ready(peer)
    const original = await order(page)
    await sections(page).first().getByTestId("optimize-button").click()
    await expect(status(page)).toHaveAttribute("data-route-state", "preview")
    await expect(sections(page).first().getByTestId("day-mode-walking")).toBeDisabled()
    await changeMode(peer, "walking")
    await expect(page.getByTestId("toast")).toContainText([zhCN.optimize.changed])
    await ready(page)
    expect(await order(page)).toEqual(original)
    await expect
      .poll(
        async () =>
          JSON.stringify((await mapState(page))?.routes) ===
          JSON.stringify((await mapState(peer))?.routes),
      )
      .toBe(true)
    await sections(peer).first().getByTestId("optimize-button").click()
    await expect
      .poll(async () => JSON.stringify(await order(page)) !== JSON.stringify(original))
      .toBe(true)
    await ready(peer)
    await ready(page)
    expect(await order(page)).toEqual(await order(peer))
    expect((await mapState(page))?.routes.map((r) => r.paths)).toEqual(
      (await mapState(peer))?.routes.map((r) => r.paths),
    )
    await context.close()
  } finally {
    await context.close()
  }
})

test("M6: cut-over, removal and navigation discard deliberately late responses", async ({
  page,
}) => {
  const pending: { input: PathInput; release: () => void }[] = []
  await page.route("**/api/route/path", async (route) => {
    const input = route.request().postDataJSON() as PathInput
    if (input.points.length === 3 || input.mode === "walking") {
      await new Promise<void>((release) => pending.push({ input, release }))
    }
    await fulfill(route, pathResponse(input)).catch(() => {})
  })
  await openServerTrip(page, "M6 obsolete subscriptions", {
    days: [samplePlaces.slice(0, 3), samplePlaces.slice(3, 5)],
  })
  await expect.poll(() => pending.length).toBe(1)
  await sections(page).nth(1).getByTestId("day-section-focus").click()
  await ready(page, 1)
  const secondDay = (await mapState(page))?.routes
  pending[0].release()
  await wait(page)
  expect((await mapState(page))?.routes).toEqual(secondDay)
  await sections(page).first().getByTestId("day-section-focus").click()
  await expect.poll(() => pending.length).toBe(2)
  const deletedId = await sections(page)
    .first()
    .getByTestId("stop-card")
    .last()
    .getAttribute("data-stop-id")
  await sections(page).first().getByTestId("stop-card").last().getByTestId("stop-card-more").click()
  await page.getByTestId("stop-menu-delete").click()
  await ready(page)
  const afterRemoval = (await mapState(page))?.routes
  pending[1].release()
  await wait(page)
  expect((await mapState(page))?.routes).toEqual(afterRemoval)
  expect((await mapState(page))?.markers.some((marker) => marker.id === deletedId)).toBe(false)
  await changeMode(page, "walking")
  await expect.poll(() => pending.length).toBe(3)
  await page.goto("/")
  pending[2].release()
  await wait(page)
  expect(await page.evaluate(() => window.__raMap)).toBeUndefined()
  await expect(page.getByTestId("editor-shell")).toHaveCount(0)
})

test("M6: preview keeps the document unchanged until 700ms and allows note editing", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.clock.install()
  const id = await openServerTrip(page, "M6 preview timing", { days: [samplePlaces.slice(0, 3)] })
  await ready(page)
  const original = await order(page)
  await cards(page).first().getByTestId("stop-card-body").click()
  await page.route("**/api/route/optimize", async (route) =>
    fulfill(route, {
      order: [...original].reverse(),
      improved: true,
      source: "road",
      before: { distanceM: 3000, durationS: 600 },
      after: { distanceM: 2000, durationS: 400 },
    }),
  )
  await page.clock.pauseAt(new Date((await page.evaluate(() => Date.now())) + 1000))
  await sections(page).first().getByTestId("optimize-button").click()
  await expect(status(page)).toHaveAttribute("data-route-state", "preview")
  expect(
    (await mapState(page))?.routes.every((route) => route.kind === "schematic" && !route.arrows),
  ).toBe(true)
  await expect(cards(page).first().getByTestId("stop-card-note")).toBeEditable()
  await expect(sections(page).first().getByTestId("day-mode-walking")).toBeDisabled()
  const before = await (await page.request.get(`/api/trips/${id}`)).json()
  await page.clock.runFor(699)
  const during = await (await page.request.get(`/api/trips/${id}`)).json()
  expect(during.initialState).toBe(before.initialState)
  await page.clock.runFor(2)
  await expect.poll(() => order(page)).toEqual([...original].reverse())
  await page.clock.runFor(700)
  await expect(page.getByTestId("optimize-result")).toBeVisible()
  await page.clock.resume()
  await ready(page)
})

test("M6: mobile English night summary shares total and concise path state", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(() => {
    localStorage.setItem("ra.lang", "en")
    localStorage.setItem("ra.theme", "dark")
  })
  await openServerTrip(page, "M6 mobile", { days: [samplePlaces.slice(0, 3)] })
  await ready(page)
  await expect(page.getByTestId("route-status-compact")).toHaveText(en.route.mock)
  expect(await page.getByTestId("drawer-route-total").textContent()).toBe(
    await sections(page).first().getByTestId("day-route-total").textContent(),
  )
  const legend = await page.getByTestId("route-legend").boundingBox()
  const drawer = await page.getByTestId("mobile-drawer").boundingBox()
  expect(legend && drawer && legend.y + legend.height <= drawer.y).toBe(true)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})
