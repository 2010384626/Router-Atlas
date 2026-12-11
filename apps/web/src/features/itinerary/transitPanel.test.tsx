import type { Locale, PathLeg, TransitStep } from "@route-atlas/core"
import { QueryClient } from "@tanstack/react-query"
import { createInstance } from "i18next"
import type { ReactElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { I18nextProvider } from "react-i18next"
import { describe, expect, it, vi } from "vitest"
import { TooltipProvider } from "@/components/ui/tooltip"
import { deriveDayRoute, pathKey } from "@/features/route/model"
import { RouteStatus } from "@/features/route/RouteStatus"
import { day, pointA, pointB } from "@/features/route/testFixtures"
import { en } from "@/locales/en"
import { zhCN } from "@/locales/zh-CN"
import { DaySection } from "./DaySection"
import { LegConnector } from "./LegConnector"

vi.mock("@/components/ui/toaster", () => ({ notify: { message: vi.fn() } }))

const path = [pointA, pointB]
const walk = (durationS: number): TransitStep => ({ kind: "walk", path, distanceM: 100, durationS })
const ride = {
  kind: "ride",
  vehicle: "SUBWAY",
  title: "Line 2",
  color: "#001337",
  path,
  distanceM: 800,
  durationS: 240,
} satisfies TransitStep

function planned(transitSteps?: TransitStep[]): Extract<PathLeg, { geometrySource: "road" }> {
  // The provider's leg total can include waiting. It must not be rebuilt from step numbers.
  return {
    geometrySource: "road",
    source: "road",
    path,
    fetchedAt: 1,
    expiresAt: 900_000,
    transitSteps,
    distanceM: 2300,
    durationS: 1620,
  }
}

function routeFor(leg: PathLeg, preview = false) {
  const current = day("trip-day", path, "transit")
  const client = new QueryClient()
  client.setQueryData(pathKey("transit", pointA, pointB), { leg })
  const route = deriveDayRoute(client, "trip", current, {
    now: 100,
    preview,
    loading: false,
    offline: false,
    target: true,
    blocked: preview,
    quota: false,
  })
  client.clear()
  return { day: current, route }
}

async function render(element: ReactElement, lng: Locale = "en") {
  const i18n = createInstance()
  await i18n.init({
    lng,
    resources: { en: { translation: en }, "zh-CN": { translation: zhCN } },
    initAsync: false,
    interpolation: { escapeValue: false },
  })
  return renderToStaticMarkup(
    <I18nextProvider i18n={i18n}>
      <TooltipProvider>{element}</TooltipProvider>
    </I18nextProvider>,
  )
}

describe("transit itinerary panel", () => {
  it.each(["zh-CN", "en"] as const)(
    "renders the fourth mode, source numbers and ordered rides in %s",
    async (lang) => {
      const copy = lang === "en" ? en : zhCN
      const title = "AirportExpress".repeat(12)
      const leg = planned([
        walk(90),
        { ...ride, fromStation: "East & West", toStation: "Central", stationCount: 1 },
        walk(90),
        { ...ride, vehicle: "BUS", title, toStation: "Terminal", stationCount: 3 },
        walk(180),
      ])
      const props = routeFor(leg)
      const markup = await render(<DaySection {...props} n={1} />, lang)
      const options = markup.match(/<button[^>]*data-testid="day-mode-[^"]+"[^>]*>/g) ?? []
      expect(options).toHaveLength(4)
      expect(options[3]).toContain('data-testid="day-mode-transit"')
      expect(options[3]).toContain(`aria-label="${copy.itinerary.mode.transit}"`)
      expect(options[3]).toContain('aria-checked="true"')
      expect(markup).toContain(copy.route.transit)
      expect(markup).toContain(copy.route.planningHint)
      expect(markup).not.toContain(copy.route.road)
      expect(markup).toContain(lang === "en" ? "27 min · 2.3 km" : "27 分钟 · 2.3 km")
      expect(markup.match(/data-testid="transit-chip"/g)).toHaveLength(2)
      expect(markup.indexOf(ride.title)).toBeLessThan(markup.indexOf(title))
      expect(markup).toContain(`aria-label="${copy.route.vehicle.SUBWAY}"`)
      expect(markup).toContain(`aria-label="${copy.route.vehicle.BUS}"`)
      expect(markup).toContain(
        lang === "en"
          ? "Board at East &amp; West · Get off at Central · 1 stop"
          : "East &amp; West上车 · Central下车 · 1 站",
      )
      expect(markup).toContain(
        lang === "en" ? "Get off at Terminal · 3 stops" : "Terminal下车 · 3 站",
      )
      expect(markup).toContain(
        lang === "en" ? "1 transfer · Walk 6 min" : "换乘 1 次 · 步行 6 分钟",
      )
      const readOnly = await render(<DaySection {...props} n={1} readOnly />, lang)
      expect(readOnly).toContain(title)
      expect(readOnly).not.toContain('data-testid="day-mode-transit"')
    },
  )

  it("distinguishes a walk-only plan from missing steps and a ride without walking", async () => {
    const direct = await render(<LegConnector mode="transit" leg={planned([walk(60)])} />)
    expect(direct).toContain(en.route.directWalk)
    expect(direct).not.toContain('data-testid="transit-chip"')
    for (const element of [
      <LegConnector key="loading" mode="transit" loading />,
      <LegConnector key="missing" mode="transit" leg={planned()} />,
      <LegConnector key="other-mode" mode="walking" leg={planned([ride])} />,
    ]) {
      expect(await render(element)).not.toContain('data-testid="transit-summary"')
    }
    const noWalk = await render(
      <LegConnector mode="transit" leg={planned([{ ...ride, vehicle: "RAIL" }])} />,
    )
    expect(noWalk).toContain("0 transfers · Walk 0 min")
    expect(noWalk).toContain(`aria-label="${en.route.vehicle.RAIL}"`)
    expect(noWalk).not.toContain('data-testid="transit-stations"')
    const multiple = await render(<LegConnector mode="transit" leg={planned([ride, ride, ride])} />)
    expect(multiple).toContain("2 transfers · Walk 0 min")
  })

  it("keeps an estimate, not another pair’s line details, during an order preview", async () => {
    const { day: current, route } = routeFor(planned([ride]), true)
    const displayed = { ...current, stops: [...current.stops].reverse() }
    const markup = await render(<DaySection day={displayed} route={route} n={1} />)
    expect(markup).toContain(en.route.preview)
    expect(markup.match(/<div[^>]*data-testid="leg-connector"[^>]*>/)?.[0]).toContain(
      'data-estimate="true"',
    )
    expect(markup).not.toContain('data-testid="transit-summary"')
  })

  it.each([undefined, "#777777", "url(unsafe)", "#001337"])(
    "uses only readable line colors: %s",
    async (color) => {
      const markup = await render(
        <LegConnector mode="transit" leg={planned([{ ...ride, color }])} />,
      )
      const chip = markup.match(/<span[^>]*data-testid="transit-chip"[^>]*>/)?.[0]
      if (color === "#001337") {
        expect(chip).toContain("background-color:#001337")
        expect(chip).toContain("color:var(--day-2-on)")
      } else {
        expect(chip).not.toContain("style=")
        expect(chip).toContain("bg-day-tint")
        expect(chip).toContain("text-day-text")
      }
    },
  )

  it("labels expired and sample data without presenting an unavailable leg as a plan", async () => {
    const leg = planned([walk(120), ride])
    const sample: PathLeg = { ...leg, geometrySource: "mock", source: "estimate" }
    const cached = await render(<LegConnector mode="transit" leg={sample} stale />)
    expect(cached).toContain(en.route.cached)
    expect(cached).toContain(en.route.mock)
    expect(cached).toContain("≈27 min · 2.3 km")
    expect(cached).toContain("0 transfers · Walk ≈2 min")
    const missing: PathLeg = {
      geometrySource: "unavailable",
      source: "estimate",
      path: null,
      reason: "quota",
      durationS: 180,
      distanceM: 500,
    }
    const fallback = await render(<DaySection {...routeFor(missing)} n={1} />)
    expect(fallback).toContain(en.route.quota)
    expect(fallback).toContain(en.route.schematicShort)
    expect(fallback).not.toContain('data-testid="transit-chip"')
    expect(fallback).not.toContain('data-testid="transit-summary"')
    for (const [result, title] of [
      [leg, en.route.transit],
      [sample, en.route.mock],
      [missing, en.route.schematicShort],
    ] as const) {
      const compact = await render(<RouteStatus route={routeFor(result).route} compact />)
      expect(compact).toContain(`>${title}<`)
    }
  })
})
