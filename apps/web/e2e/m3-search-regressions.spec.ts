import { expect, type Page, test } from "@playwright/test"
import type {} from "../src/features/map/adapters/types"
import { openServerTrip } from "./tripSetup"

const previewCount = (page: Page) =>
  page.evaluate(() => window.__raMap?.markers.filter((marker) => marker.kind === "preview").length)

for (const mobile of [false, true]) {
  test.describe(mobile ? "手机搜索焦点" : "桌面搜索焦点", () => {
    test.use({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      isMobile: mobile,
      hasTouch: mobile,
      locale: mobile ? "en" : "zh-CN",
      colorScheme: mobile ? "dark" : "light",
      reducedMotion: "reduce",
    })

    test("输入框失焦清除预览，返回同一结果时恢复预览并可回车添加", async ({ page }, info) => {
      await openServerTrip(page, `m3-search-focus-${info.testId}`)
      await expect(page.getByTestId("mock-map")).toBeVisible()
      if (mobile) await page.getByTestId("search-mobile-open").click()
      const input = page.getByTestId("search-input")
      await input.fill("宽窄")
      await expect(page.getByTestId("search-result")).toHaveCount(1)
      await page.getByTestId("search-result").hover()
      await expect.poll(() => previewCount(page)).toBe(1)

      await input.press("Tab")
      await expect(page.getByTestId("search-clear")).toBeFocused()
      await expect.poll(() => previewCount(page)).toBe(0)
      await page.keyboard.press("Shift+Tab")
      await expect(input).toBeFocused()
      await expect.poll(() => previewCount(page)).toBe(1)

      await input.press("Enter")
      await expect(input).toHaveValue("")
      await expect(input).toBeFocused()
      await expect
        .poll(() => page.evaluate(() => window.__raMap?.markers.map((marker) => marker.kind)))
        .toEqual(["stop"])
      if (mobile) await page.getByTestId("search-close").click()
      await expect(page.getByTestId("stop-card")).toHaveCount(1)
    })

    test("键盘选择添加目标后仍能悬停预览结果", async ({ page }, info) => {
      await openServerTrip(page, `m3-search-target-${info.testId}`)
      await expect(page.getByTestId("mock-map")).toBeVisible()
      if (mobile) await page.getByTestId("search-mobile-open").click()
      const input = page.getByTestId("search-input")
      await input.fill("宽窄")
      await expect(page.getByTestId("search-result")).toHaveCount(1)
      await input.press("Tab")
      await page.keyboard.press("Tab")
      await expect(page.getByTestId("search-target")).toBeFocused()
      await page.getByTestId("search-target").press("Enter")
      await page.getByTestId("add-target-pool").click()
      await page.getByTestId("search-result").first().hover()
      await expect.poll(() => previewCount(page)).toBe(1)
    })

    test("悬停结果后使用方向键，预览跟随键盘高亮", async ({ page }, info) => {
      await openServerTrip(page, `m3-hover-keys-${info.testId}`)
      await expect(page.getByTestId("mock-map")).toBeVisible()
      if (mobile) await page.getByTestId("search-mobile-open").click()
      const input = page.getByTestId("search-input")
      await input.fill("公园")
      const results = page.getByTestId("search-result")
      await expect(results.nth(1)).toBeVisible()
      await results.first().hover()
      const before = await page.evaluate(() =>
        window.__raMap?.markers.find((marker) => marker.kind === "preview"),
      )
      await input.press("ArrowDown")
      await expect(results.nth(1)).toHaveAttribute("data-highlighted", "true")
      await expect
        .poll(() =>
          page.evaluate(
            () => window.__raMap?.markers.find((marker) => marker.kind === "preview")?.position,
          ),
        )
        .not.toEqual(before?.position)
    })
  })
}
