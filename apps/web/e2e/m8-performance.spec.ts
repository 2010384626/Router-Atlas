import { writeFile } from "node:fs/promises"
import { expect, test } from "@playwright/test"
import type { LatLng, Place } from "@route-atlas/core"
import { samplePlaces } from "../src/dev/fixtures/samplePlaces"
import { openServerTrip } from "./tripSetup"

// Trace DOM snapshots distort frame measurements on a detailed SVG map.
test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference", trace: "off" })

test("M8: 120 places with detailed geometry keep arrows, bounded drag work and on-demand requests", async ({
  page,
}, info) => {
  let requests = 0
  await page.route("**/api/route/path", async (route) => {
    requests++
    const { points } = route.request().postDataJSON() as { points: LatLng[] }
    const now = Date.now()
    await route.fulfill({
      json: {
        legs: points.slice(1).map((to, index) => {
          const from = points[index]
          return {
            geometrySource: "road",
            source: "road",
            fetchedAt: now,
            expiresAt: now + 900000,
            distanceM: 1234,
            durationS: 321,
            path: Array.from({ length: 800 }, (_, i) => {
              const t = i / 799
              return {
                lat: Number(
                  (from.lat + (to.lat - from.lat) * t + Math.sin(t * Math.PI * 4) * 0.0002).toFixed(
                    6,
                  ),
                ),
                lng: Number((from.lng + (to.lng - from.lng) * t).toFixed(6)),
              }
            }),
          }
        }),
      },
    })
  })
  const days = Array.from({ length: 3 }, (_, day) =>
    Array.from({ length: 40 }, (_, index): Place => {
      const place = samplePlaces[index % samplePlaces.length]
      return {
        ...place,
        id: `perf-${day}-${index}`,
        name: `Place ${day * 40 + index + 1}`,
        lat: Number((place.lat + day * 0.00001).toFixed(6)),
      }
    }),
  )
  await openServerTrip(page, "M8 detailed route", { days })
  const sections = page.getByTestId("day-section")
  const cards = page.getByTestId("itinerary-list").getByTestId("stop-card")
  await expect(cards).toHaveCount(120)
  for (let day = 0; day < 3; day++) {
    if (day) await sections.nth(day).getByTestId("day-section-focus").click()
    await expect(sections.nth(day).getByTestId("route-status")).toHaveAttribute(
      "data-route-state",
      "road",
    )
  }
  expect(requests).toBe(3)
  await sections.first().getByTestId("day-section-focus").click()
  await expect(sections.first().getByTestId("route-status")).toHaveAttribute(
    "data-route-state",
    "road",
  )
  await page.waitForTimeout(800)
  expect(
    await page.evaluate(() =>
      window.__raMap?.routes
        .filter((route) => route.kind === "road")
        .reduce((n, route) => n + route.paths.reduce((n, path) => n + path.length, 0), 0),
    ),
  ).toBe(117 * 800)
  expect(
    await page.evaluate(() =>
      window.__raMap?.routes.some((route) => route.kind === "road" && route.arrows),
    ),
  ).toBe(true)
  await page.evaluate(() => {
    const samples = { frames: [] as number[], tasks: [] as number[], running: true }
    Object.assign(window, { __m8Frames: samples })
    const observer = new PerformanceObserver((list) => {
      if (samples.running) samples.tasks.push(...list.getEntries().map((e) => e.duration))
    })
    observer.observe({ type: "longtask", buffered: false })
    let before = performance.now()
    const frame = (now: number) => {
      if (!samples.running) {
        observer.disconnect()
        return
      }
      samples.frames.push(now - before)
      before = now
      requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  })
  const profiler = process.env.RA_PROFILE ? await page.context().newCDPSession(page) : null
  await profiler?.send("Profiler.enable")
  await profiler?.send("Profiler.start")
  const handle = cards.first().getByTestId("stop-card-handle")
  await handle.focus()
  await page.keyboard.press("Space")
  for (let step = 0; step < 5; step++) {
    await page.keyboard.press("ArrowDown")
    await page.waitForTimeout(100)
  }
  await expect(sections.first().getByTestId("route-status")).toHaveAttribute(
    "data-route-state",
    "preview",
  )
  expect(requests).toBe(3)
  await page.keyboard.press("Escape")
  await expect(sections.first().getByTestId("route-status")).toHaveAttribute(
    "data-route-state",
    "road",
  )
  await page.waitForTimeout(800)
  const metrics = await page.evaluate(() => {
    const samples = (
      window as unknown as { __m8Frames: { frames: number[]; tasks: number[]; running: boolean } }
    ).__m8Frames
    samples.running = false
    const sorted = samples.frames.slice().sort((a, b) => a - b)
    return {
      frameP95: sorted[Math.floor(sorted.length * 0.95)] ?? 0,
      maxFrame: Math.max(0, ...sorted),
      maxLongTask: Math.max(0, ...samples.tasks),
      frames: sorted.length,
    }
  })
  if (profiler) {
    const { profile } = await profiler.send("Profiler.stop")
    await writeFile(info.outputPath("route-drag.cpuprofile"), JSON.stringify(profile))
    await profiler.detach()
  }
  console.info("M8 120-place frame sample", metrics)
  await info.attach("120-place-performance", {
    body: JSON.stringify(metrics, null, 2),
    contentType: "application/json",
  })
  expect(metrics.frames).toBeGreaterThan(20)
  expect(metrics.frameP95).toBeLessThan(50)
  expect(metrics.maxLongTask).toBeLessThan(200)
  expect(requests).toBe(3)
  await page.getByTestId("map-fit-all").click()
  await page.getByTestId("map-zoom-in").click()
  await page.waitForTimeout(800)
  expect(requests).toBe(3)
  await page.goto("/")
  expect(await page.evaluate(() => window.__raMap)).toBeUndefined()
})
