import { expect, type Page, test } from "@playwright/test"
import type {} from "../src/features/map/adapters/types"

test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })

async function paste(page: Page, lines: string[]) {
  await page.getByTestId("search-input").evaluate((input, text) => {
    const clipboardData = new DataTransfer()
    clipboardData.setData("text/plain", text)
    input.dispatchEvent(
      new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true }),
    )
  }, lines.join("\n"))
  await expect(page.getByTestId("batch-confirm")).toBeEnabled()
}

test("收起面板后点击地图标记，展开对应卡片且保持地图中心", async ({ page }, info) => {
  await page.goto(`/trip/m3-reveal-${info.testId}`)
  await page.getByTestId("search-input").fill("宽窄")
  await expect(page.getByTestId("search-result").first()).toBeVisible()
  await page.getByTestId("search-input").press("Enter")
  await expect(page.getByTestId("stop-card")).toHaveCount(1)
  await page.locator("[data-panel-collapse]").click()
  await expect(page.getByTestId("trip-panel")).toHaveAttribute("inert", "")
  await expect.poll(() => page.evaluate(() => window.__raMap?.padding.left)).toBe(0)
  const before = await page.evaluate(() => window.__raMap?.center)

  await page.getByTestId("map-marker-button").click()

  await expect(page.getByTestId("trip-panel")).not.toHaveAttribute("inert", "")
  await expect(page.getByTestId("stop-card-note")).toBeVisible()
  await expect.poll(() => page.evaluate(() => window.__raMap?.padding.left)).toBe(396)
  expect(await page.evaluate(() => window.__raMap?.center)).toEqual(before)
})

test("空白地图点选取消日期聚焦，点击站点标记会关闭点选弹层", async ({ page }, info) => {
  await page.goto(`/trip/m3-focus-pick-${info.testId}`)
  for (const query of ["宽窄", "杜甫"]) {
    await page.getByTestId("search-input").fill(query)
    await expect(page.getByTestId("search-result").first()).toBeVisible()
    await page.getByTestId("search-input").press("Enter")
    await expect(page.getByTestId("search-input")).toHaveValue("")
  }
  await page.getByTestId("day-section-focus").click()
  await expect.poll(() => page.evaluate(() => window.__raMap?.routes[0]?.arrows)).toBe(true)
  await page.getByTestId("mock-map").click({ position: { x: 1100, y: 600 } })
  await expect(page.getByTestId("map-click-popover")).toBeVisible()
  await expect
    .poll(() => page.evaluate(() => window.__raMap?.markers.some((item) => item.dimmed)))
    .toBe(false)
  await page.getByTestId("map-marker-button").first().click()
  await expect(page.getByTestId("map-click-popover")).toHaveCount(0)
  await expect(page.getByTestId("stop-card-note").first()).toBeVisible()
  await expect.poll(() => page.evaluate(() => window.__raMap?.routes[0]?.arrows)).toBe(false)
})

test("批量超出剩余容量时保留全部选择，调整后可确认并一步撤销", async ({ page }, info) => {
  test.setTimeout(60_000)
  await page.goto(`/trip/m3-capacity-${info.testId}`)
  for (const size of [...Array<number>(9).fill(30), 29]) {
    await paste(page, Array<string>(size).fill("宽窄巷子"))
    await page.getByTestId("batch-confirm").click()
    await expect(page.getByTestId("batch-import")).toHaveCount(0)
  }
  await expect(page.getByTestId("pool-section").getByTestId("stop-card")).toHaveCount(299)
  await paste(page, ["杜甫草堂", "锦里古街", "春熙路"])
  await page.getByTestId("batch-confirm").click()

  await expect(page.getByTestId("batch-import")).toBeVisible()
  await expect(page.getByTestId("pool-section").getByTestId("stop-card")).toHaveCount(299)
  await expect(page.getByTestId("batch-candidate-0")).toHaveValue("0")
  await expect(page.getByTestId("batch-candidate-1")).toHaveValue("0")
  await expect(page.getByTestId("batch-candidate-2")).toHaveValue("0")
  await page.getByTestId("batch-candidate-1").selectOption("-1")
  await page.getByTestId("batch-candidate-2").selectOption("-1")
  await page.getByTestId("batch-confirm").click()
  await expect(page.getByTestId("batch-import")).toHaveCount(0)
  await expect(page.getByTestId("pool-section").getByTestId("stop-card")).toHaveCount(300)
  await page.getByTestId("undo").click()
  await expect(page.getByTestId("pool-section").getByTestId("stop-card")).toHaveCount(299)
})
