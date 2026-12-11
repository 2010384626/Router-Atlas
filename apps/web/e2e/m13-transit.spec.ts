import { expect, type Page, test } from "@playwright/test"
import {
  formatLegSummary,
  type LatLng,
  type PathLeg,
  PathResponseSchema,
  type TransitStep,
} from "@route-atlas/core"
import { samplePlaces } from "../src/dev/fixtures/samplePlaces"
import { en } from "../src/locales/en"
import { zhCN } from "../src/locales/zh-CN"
import { openServerTrip } from "./tripSetup"

const day = (page: Page) => page.getByTestId("day-section").first()
const mapState = (page: Page) => page.evaluate(() => window.__raMap)
const mode = (page: Page, value: string) => day(page).getByTestId(`day-mode-${value}`)

test.use({ reducedMotion: "reduce" })
for (const language of ["zh-CN", "en"] as const) {
  for (const theme of ["light", "dark"] as const) {
    test(`M13: sample transit steps, line colors and access walks (${language}/${theme})`, async ({
      page,
    }) => {
      const mobile = (language === "en") === (theme === "dark")
      await page.setViewportSize(
        mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      )
      await page.addInitScript(
        ({ language, theme }) => {
          localStorage.setItem("ra.lang", language)
          localStorage.setItem("ra.theme", theme)
        },
        { language, theme },
      )
      const copy = language === "en" ? en : zhCN
      await openServerTrip(page, "M13 transit", { days: [samplePlaces.slice(0, 3)] })
      if (mobile) await page.getByTestId("drawer-handle").press("End")
      await expect(day(page).getByTestId("route-status")).toHaveAttribute(
        "data-route-state",
        "mock",
      )
      await expect(mode(page, "transit")).toHaveAccessibleName(copy.itinerary.mode.transit)
      const pending = page.waitForResponse(
        (r) => r.url().endsWith("/api/route/path") && r.request().postDataJSON().mode === "transit",
      )
      await mode(page, "transit").click()
      const response = await pending
      expect(response.ok()).toBe(true)
      const { legs } = PathResponseSchema.parse(await response.json())
      expect(legs).toHaveLength(2)
      await expect(day(page).getByTestId("transit-chip")).toHaveCount(2)
      await expect(day(page).getByTestId("route-status")).toContainText(copy.route.mock)
      const { routes } = (await mapState(page)) ?? { routes: [] }
      const rendered = routes.filter((route) => route.transitKind)
      expect(rendered).toHaveLength(6)
      for (const [i, leg] of legs.entries()) {
        expect(leg.geometrySource).toBe("mock")
        expect(leg.source).toBe("estimate")
        const steps = leg.transitSteps ?? []
        expect(steps.map((s) => s.kind)).toEqual(["walk", "ride", "walk"])
        for (const step of steps) {
          const route = rendered.find(
            (r) =>
              r.transitKind === step.kind &&
              JSON.stringify(r.paths) === JSON.stringify([step.path]),
          )
          if (!route) throw new Error("Missing the independently decoded step geometry")
          expect(route.kind).toBe("mock")
          expect(Boolean(route.arrows)).toBe(step.kind === "ride")
          const fill = page
            .getByTestId("mock-map")
            .locator(`g[data-route-id="${route.id}"] path`)
            .nth(1)
          if (step.kind === "ride") {
            expect(step.color).toBeTruthy()
            expect(route.tone.fill.toLowerCase()).toBe(step.color?.toLowerCase())
            await expect(fill).toHaveAttribute("stroke-width", "5")
            await expect(fill).toHaveAttribute("stroke", route.tone.fill)
            const connector = day(page).getByTestId("leg-connector").nth(i)
            await expect(connector.getByTestId("transit-chip")).toContainText(step.title)
            await expect(connector.getByTestId("transit-summary")).toContainText(
              language === "en" ? "0 transfers" : "换乘 0 次",
            )
          } else {
            await expect(fill).toHaveAttribute("stroke-width", "3")
            await expect(fill).toHaveAttribute("stroke-dasharray", /4[ ,]+4/)
          }
        }
      }
      const totals = legs.reduce(
        (t, l) => ({ distanceM: t.distanceM + l.distanceM, durationS: t.durationS + l.durationS }),
        { distanceM: 0, durationS: 0 },
      )
      await expect(day(page).getByTestId("day-route-total")).toHaveText(
        formatLegSummary(language, { ...totals, estimate: true }),
      )
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      ).toBe(true)
      if (language === "zh-CN" && theme === "dark") {
        await page.reload()
        await expect(day(page).getByTestId("transit-chip")).toHaveCount(2)
      }
      await mode(page, "walking").click()
      await expect(day(page).getByTestId("transit-chip")).toHaveCount(0)
      await expect
        .poll(async () => (await mapState(page))?.routes.some((r) => r.transitKind))
        .toBe(false)
      await expect(page.getByTestId("transit-node")).toHaveCount(0)
    })
  }
}

test("M13: the day menu selects transit and optimization discloses estimates even with no change", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("ra.lang", "en"))
  const ordered = samplePlaces
    .slice(0, 3)
    .map((place, i) => ({ ...place, lat: 30.65 + i * 0.01, lng: 104.06 }))
  await openServerTrip(page, "M13 estimated order", { days: [ordered] })
  await day(page).getByTestId("day-section-more").click()
  await page.getByTestId("day-menu-travel-mode").press("ArrowRight")
  await page.getByTestId("day-menu-mode-transit").click()
  await expect(day(page).getByTestId("transit-chip")).toHaveCount(2)
  const pending = page.waitForResponse((r) => r.url().endsWith("/api/route/optimize"))
  await day(page).getByTestId("optimize-button").click()
  const res = await pending
  expect(res.request().postDataJSON().mode).toBe("transit")
  expect(await res.json()).toMatchObject({ source: "estimate", improved: false })
  await expect(page.getByTestId("toast")).toContainText([en.optimize.noTransitImprovement])
})

function mixedLegs(points: LatLng[]): PathLeg[] {
  const [a, b, c] = points
  const p = (t: number) => ({
    lat: Number((a.lat + (b.lat - a.lat) * t).toFixed(6)),
    lng: Number((a.lng + (b.lng - a.lng) * t).toFixed(6)),
  })
  const ride = (
    title: string,
    vehicle: "SUBWAY" | "BUS",
    color: string,
    path: LatLng[],
  ): TransitStep => ({
    kind: "ride",
    title,
    vehicle,
    color,
    path,
    distanceM: 900,
    durationS: 90,
    stationCount: 2,
    fromStation: "A",
    toStation: "B",
  })
  // Deliberate gap between alighting and walking: no real geometry spans it.
  const steps: TransitStep[] = [
    ride("Metro A", "SUBWAY", "#ffffff", [a, p(0.4)]),
    { kind: "walk", path: [p(0.42), p(0.5)], distanceM: 100, durationS: 60 },
    ride("Bus B", "BUS", "#00847F", [p(0.5), b]),
  ]
  const direct: TransitStep = { kind: "walk", path: [b, c], distanceM: 405, durationS: 300 }
  const leg = (transitSteps: TransitStep[], distanceM: number, durationS: number): PathLeg => ({
    geometrySource: "road",
    source: "road",
    distanceM,
    durationS,
    fetchedAt: Date.now(),
    expiresAt: Date.now() + 900_000,
    path: transitSteps.flatMap((step) => step.path),
    transitSteps,
  })
  return [
    leg(steps, 1900, 420),
    leg([direct], 405, 300),
    {
      geometrySource: "unavailable",
      source: "estimate",
      path: null,
      reason: "quota",
      distanceM: 1200,
      durationS: 240,
    },
  ]
}

test("M13: two lines, a direct walk and a quota failure coexist without false connections", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.addInitScript(() => {
    localStorage.setItem("ra.lang", "en")
    localStorage.setItem("ra.theme", "light")
  })
  let calls = 0
  let result: PathLeg[] = []
  await page.route("**/api/route/path", async (route) => {
    const input = route.request().postDataJSON()
    if (input.mode !== "transit") return route.continue()
    calls++
    result = mixedLegs(input.points)
    return route.fulfill({ json: { legs: result } })
  })
  await openServerTrip(page, "M13 mixed transfers", { days: [samplePlaces.slice(0, 4)] })
  await mode(page, "transit").click()
  const connectors = day(page).getByTestId("leg-connector")
  await expect(day(page).getByTestId("route-status")).toHaveAttribute("data-route-state", "partial")
  await expect(day(page).getByTestId("route-status")).toContainText(en.route.quota)
  await expect(connectors.nth(0).getByTestId("transit-chip")).toHaveText([/Metro A/, /Bus B/])
  await expect(connectors.nth(0).getByTestId("transit-summary")).toContainText(
    "1 transfer · Walk 1 min",
  )
  await expect(connectors.nth(1)).toContainText("Direct walk")
  await expect(connectors.nth(1).getByTestId("transit-chip")).toHaveCount(0)
  await expect(connectors.nth(2)).toHaveAttribute("data-geometry", "unavailable")
  await expect(connectors.nth(2).getByTestId("transit-summary")).toHaveCount(0)
  await expect(day(page).getByTestId("day-route-total")).toHaveText(
    formatLegSummary("en", { distanceM: 3505, durationS: 960, estimate: true }),
  )
  const getRides = async () =>
    (await mapState(page))?.routes.filter((r) => r.transitKind === "ride") ?? []
  const rides = await getRides()
  expect(rides.map((r) => r.paths)).toEqual(
    result[0].transitSteps?.filter((step) => step.kind === "ride").map((step) => [step.path]),
  )
  const dayFill = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue("--day-0").trim().toLowerCase(),
  )
  expect(rides.map((r) => r.tone.fill.toLowerCase())).toEqual([dayFill, "#00847f"])
  expect((await mapState(page))?.routes.filter((r) => r.kind === "schematic")).toHaveLength(1)
  await expect(page.getByTestId("transit-node").first()).toBeAttached()
  await page.getByTestId("theme-toggle").first().click()
  await expect.poll(async () => (await getRides())[0]?.tone.fill.toLowerCase()).toBe("#ffffff")
  expect(calls).toBe(1)
  await mode(page, "driving").click()
  await expect(day(page).getByTestId("route-status")).toHaveAttribute("data-route-state", "mock")
  await mode(page, "transit").click()
  await expect(day(page).getByTestId("route-status")).toContainText(en.route.quota)
  expect(calls).toBe(1)
})
