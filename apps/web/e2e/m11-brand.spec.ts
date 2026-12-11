import { expect, type Locator, test } from "@playwright/test"
import { en } from "../src/locales/en"
import { compareCenter } from "./emblemContour"

// Compare actual canvas pixels, not CSS state/testing counters. Using a checksum rather than
// screenshots keeps this independent of the six maintained /dev/kit visual baselines.
function pixels(canvas: Locator) {
  return canvas.evaluate((element: HTMLCanvasElement) => {
    const { width, height } = element
    const ctx = element.getContext("2d")
    if (!ctx) return null
    const { data } = ctx.getImageData(0, 0, width, height)
    let alpha = 0
    let hash = 2166136261
    for (let i = 3; i < data.length; i += 4) {
      alpha += data[i]
      hash = Math.imul(hash ^ data[i], 16777619)
    }
    return { width, height, alpha, hash }
  })
}

for (const dpr of [1, 2]) {
  test.describe(`emblem contour at ${dpr}x`, () => {
    test.use({ deviceScaleFactor: dpr })
    test("keeps the SVG's hollow four-point star cutout and concave bays in the actual line field", async ({
      page,
    }, info) => {
      await page.emulateMedia({ reducedMotion: "reduce" })
      await page.goto("/dev/kit")
      const svg = await (await page.request.get("/brand/favicon.svg")).text()
      const measurements = []
      for (const preset of [44, 64, 88, "poster"] as const) {
        const canvas = page.getByTestId(`emblem-field-${preset}`)
        await expect.poll(async () => (await pixels(canvas))?.alpha ?? 0).toBeGreaterThan(0)
        for (const motion of ["reduce", "no-preference"] as const) {
          await page.emulateMedia({ reducedMotion: motion })
          if (motion === "no-preference") {
            await canvas.hover()
            await canvas.click()
          }
          const actual = await compareCenter(canvas, svg)
          measurements.push({ preset, motion, ...actual })
          expect(actual.expected).toBeGreaterThan(8)
          if (motion === "reduce") {
            expect
              .soft(actual.apertureRatio, `${preset} ${motion}: low-density hairline star interior`)
              .toBeGreaterThanOrEqual(0.95)
          }
          expect
            .soft(actual.hairlineInside, `${preset} ${motion}: subtle hairlines inside star`)
            .toBeGreaterThan(0)
          expect
            .soft(
              actual.meanInsideAlpha,
              `${preset} ${motion}: star interior dimmer than orbit bays`,
            )
            .toBeLessThan(actual.meanBayAlpha * 0.6)
          expect.soft(actual.whiteInside, `${preset} ${motion}: no solid white star fill`).toBe(0)
          expect
            .soft(
              actual.minBayBars,
              `${preset} ${motion}: ice-blue bars framing all four concave bays`,
            )
            .toBeGreaterThan(0)
        }
      }
      await info.attach("contours", {
        body: JSON.stringify(measurements),
        contentType: "application/json",
      })
    })
  })
}

test("all four grids have a nonempty static first frame, even below the fold", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/dev/kit")
  const section = page.getByTestId("kit-section-brand")
  await expect(section).toBeAttached()
  for (const [preset, density] of [
    ["poster", "51x21"],
    [88, "35x15"],
    [64, "29x13"],
    [44, "23x11"],
  ] as const) {
    const canvas = section.getByTestId(`emblem-field-${preset}`)
    await expect(canvas).toHaveAttribute("data-grid", density)
    await expect.poll(async () => (await pixels(canvas))?.alpha ?? 0).toBeGreaterThan(0)
    if (typeof preset === "number") {
      const size = await canvas.evaluate(
        (_el, side) => Math.round(side * Math.min(window.devicePixelRatio, 3)),
        preset,
      )
      expect(await pixels(canvas)).toMatchObject({ width: size, height: size })
    }
  }
  const badge = section.getByTestId("emblem-field-64")
  const staticFrame = await pixels(badge)
  await badge.hover()
  await badge.click()
  await page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  )
  expect(await pixels(badge)).toEqual(staticFrame)
  await expect(section.getByTestId("emblem-scan-hint")).toBeHidden()
})

test("poster scans on pointer input, reveals its exact SVG from the keyboard, and respects a live motion change", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("ra.lang", "en"))
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/dev/kit")
  const poster = page.getByTestId("emblem-poster")
  const canvas = poster.getByTestId("emblem-field-poster")
  const reveal = poster.getByTestId("emblem-reveal")
  await poster.scrollIntoViewIfNeeded()
  await expect(reveal).toHaveAccessibleName(en.brand.reveal)
  await expect.poll(async () => (await pixels(canvas))?.alpha ?? 0).toBeGreaterThan(0)
  const baseline = await pixels(canvas)
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await expect(poster.getByTestId("emblem-scan-hint")).toBeVisible()
  await canvas.hover()
  await canvas.click()
  await expect.poll(async () => (await pixels(canvas))?.hash).not.toBe(baseline?.hash)
  await reveal.focus()
  await reveal.press("Space")
  await expect(reveal).toHaveAttribute("aria-pressed", "true")
  await expect(reveal).toHaveAccessibleName(en.brand.back)
  const source = poster.getByTestId("emblem-source")
  await expect(source.locator("ellipse")).toHaveAttribute("transform", "rotate(-30 32 32)")
  await expect.poll(() => source.evaluate((s) => getComputedStyle(s).clipPath)).toBe("inset(0px)")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await reveal.press("Enter")
  await expect(reveal).toHaveAttribute("aria-pressed", "false")
  await expect.poll(() => pixels(canvas)).toEqual(baseline)
  await expect(poster.getByTestId("emblem-scan-hint")).toBeHidden()
  await expect(page.getByTestId("emblem-badge-44").getByRole("button")).toHaveCount(0)
})
