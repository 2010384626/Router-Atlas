import { QueryClient } from "@tanstack/react-query"
import { createInstance } from "i18next"
import type { ReactElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { I18nextProvider } from "react-i18next"
import { MemoryRouter } from "react-router"
import { describe, expect, it } from "vitest"
import { TooltipProvider } from "@/components/ui/tooltip"
import { deriveDayRoute, pathKey } from "@/features/route/model"
import { day, pointA, pointB, pointC, road } from "@/features/route/testFixtures"
import { en } from "@/locales/en"
import { zhCN } from "@/locales/zh-CN"
import { GoDayView, type GoDayViewProps, GoFrame, GoUnavailable } from "./GoDayView"
import { reconcileGoProgress, stepGoProgress } from "./progress"

async function render(element: ReactElement, lng: "zh-CN" | "en") {
  const instance = createInstance()
  await instance.init({
    lng,
    resources: { en: { translation: en }, "zh-CN": { translation: zhCN } },
    interpolation: { escapeValue: false },
    initAsync: false,
  })
  return renderToStaticMarkup(
    <I18nextProvider i18n={instance}>
      <MemoryRouter>
        <TooltipProvider>{element}</TooltipProvider>
      </MemoryRouter>
    </I18nextProvider>,
  )
}

function props(): GoDayViewProps {
  const current = day("selected")
  const first = current.stops[0]
  if (!first) throw new Error("Missing fixture place")
  first.name = "A <private> place"
  first.address = "Address & entrance"
  first.note = `${"Full note, not clamped. ".repeat(20)}\n<script>alert('no')</script>`
  const client = new QueryClient()
  client.setQueryData(pathKey("driving", pointA, pointB), { leg: road(pointA, pointB) })
  client.setQueryData(pathKey("driving", pointB, pointC), { leg: road(pointB, pointC) })
  const route = deriveDayRoute(client, "trip", current, {
    now: Date.now(),
    preview: false,
    loading: false,
    offline: false,
    target: true,
    blocked: false,
    quota: false,
  })
  client.clear()
  return {
    day: current,
    dayNumber: 2,
    progress: reconcileGoProgress(
      null,
      current.stops.map((stop) => stop.id),
    ),
    route,
    syncState: "synced",
    persistent: true,
    onStep: () => {},
    onBack: () => {},
    onRetry: () => {},
  }
}

describe("execution-mode presentation", () => {
  it.each(["zh-CN", "en"] as const)(
    "shows two places, full plain-text notes and accessible progress in %s",
    async (lng) => {
      const copy = lng === "en" ? en : zhCN
      const markup = await render(<GoDayView {...props()} />, lng)
      expect(markup).toContain('data-testid="go-current-stop" data-stop-id="selected-0"')
      expect(markup).toContain('data-testid="go-next-stop" data-stop-id="selected-1"')
      expect(markup).not.toContain('data-stop-id="selected-2"')
      expect(markup).toContain("A &lt;private&gt; place")
      expect(markup).toContain("Full note, not clamped. ".repeat(20))
      expect(markup).toContain("&lt;script&gt;")
      expect(markup).not.toContain("<script>")
      expect(markup).toContain('role="progressbar"')
      expect(markup).toContain('aria-valuenow="0"')
      expect(markup).toContain('aria-valuemax="3"')
      expect(markup).toContain('data-testid="nav-button-go"')
      expect(markup).toContain('data-testid="go-arrived"')
      expect(markup).toContain(copy.go.arrived)
      expect(markup).toContain(copy.go.previous)
      expect(markup).toContain(copy.go.localProgress)
      expect(markup).not.toContain("<input")
      expect(markup).not.toContain("<textarea")
      expect(markup).not.toContain('data-testid="map-canvas"')
    },
  )

  it("uses the exact next directed leg rather than the whole-day total", async () => {
    const view = props()
    const markup = await render(<GoDayView {...view} />, "en")
    expect(markup).toContain("Up next · 1 min · 500 m")
    expect(markup).not.toContain("Up next · 2 min · 1 km")
    const leg = view.route?.legs[0]
    if (!leg) throw new Error("Missing fixture leg")
    leg.stale = true
    const stale = await render(<GoDayView {...view} />, "en")
    expect(stale).toContain("Up next · ≈1 min · 500 m")
  })

  it.each(["zh-CN", "en"] as const)(
    "shows same-source completion totals and a return action in %s",
    async (lng) => {
      const view = props()
      const ids = view.day.stops.map((stop) => stop.id)
      for (let i = 0; i < ids.length; i++) view.progress = stepGoProgress(view.progress, ids, 1)
      const markup = await render(<GoDayView {...view} />, lng)
      expect(markup).toContain('data-testid="go-complete"')
      expect(markup).toContain('aria-valuenow="3"')
      expect(markup).toContain('data-testid="go-complete-back"')
      expect(markup).toContain(lng === "en" ? "3 places · 1 km" : "3 个地方 · 1 km")
      expect(markup).not.toContain('data-testid="go-current-stop"')
      expect(markup).not.toContain('data-testid="go-arrived"')
      expect(markup).not.toContain('data-testid="nav-button-go"')
    },
  )

  it("renders explicit empty/deleted states and storage-unavailable feedback", async () => {
    const view = props()
    view.day.stops = []
    view.progress = reconcileGoProgress(view.progress, [])
    view.route = null
    view.persistent = false
    const empty = await render(<GoDayView {...view} />, "en")
    expect(empty).toContain('data-testid="go-empty"')
    expect(empty).toContain(en.go.storageUnavailable)
    expect(empty.match(/data-testid="go-back"/g)).toHaveLength(1)
    expect(empty).not.toContain('data-testid="nav-button-go"')
    const missing = await render(
      <GoFrame>
        <GoUnavailable kind="dayMissing" onBack={() => {}} />
      </GoFrame>,
      "en",
    )
    expect(missing).toContain('data-testid="go-day-missing"')
    expect(missing).toContain(en.go.dayMissingHint)
  })
})
