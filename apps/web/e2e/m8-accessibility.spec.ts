import AxeBuilder from "@axe-core/playwright"
import { expect, type Page, test } from "@playwright/test"
import { samplePlaces } from "../src/dev/fixtures/samplePlaces"
import { openServerTrip } from "./tripSetup"

async function audit(page: Page) {
  // Measure settled surfaces, not the intentionally translucent entry/exit frames.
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
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze()
  expect(
    results.violations.map(({ id, nodes }) => ({
      id,
      nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
    })),
  ).toEqual([])
}

for (const language of ["zh-CN", "en"] as const) {
  for (const theme of ["light", "dark"] as const) {
    test(`M8: mobile AA audit of home, editor and dialogs (${language}/${theme})`, async ({
      page,
    }) => {
      test.setTimeout(90_000)
      await page.setViewportSize({ width: 390, height: 844 })
      await page.emulateMedia({ reducedMotion: "reduce", colorScheme: theme })
      await page.addInitScript(
        ({ language, theme }) => {
          localStorage.setItem("ra.lang", language)
          localStorage.setItem("ra.theme", theme)
        },
        { language, theme },
      )
      await page.goto("/")
      await expect(page.getByTestId("home-title")).toBeVisible()
      await expect(page.getByTestId("new-trip-card")).toBeVisible()
      await audit(page)
      await page.getByTestId("home-menu-toggle").press("Enter")
      await expect(page.getByTestId("home-workspace")).toBeVisible()
      await audit(page)
      await page.keyboard.press("Escape")
      await expect(page.getByTestId("home-menu-toggle")).toBeFocused()
      await page.getByTestId("new-trip-empty").click()
      await expect(page.getByTestId("new-trip-city")).toBeVisible()
      await audit(page)
      await page.keyboard.press("Escape")
      await openServerTrip(page, "M8 audit", { days: [samplePlaces.slice(0, 3)] })
      await expect(
        page.getByTestId("day-section").first().getByTestId("route-status"),
      ).toHaveAttribute("data-route-state", "mock")
      await audit(page)
      await page.getByTestId("mobile-more-menu").click()
      await audit(page)
      await page.getByTestId("menu-share").click()
      await expect(page.getByTestId("share-link")).toBeVisible()
      await audit(page)
      await page.keyboard.press("Escape")
      await page.getByTestId("stop-card").first().getByTestId("nav-button-go").click()
      await expect(page.getByTestId("nav-chooser")).toBeVisible()
      await audit(page)
    })
  }
}
