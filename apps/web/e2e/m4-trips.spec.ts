import { expect, type Page, test } from "@playwright/test"
import { en } from "../src/locales/en"
import { zhCN } from "../src/locales/zh-CN"

async function createFromHome(page: Page, city = "成都") {
  await page.goto("/")
  await page.getByTestId("new-trip-empty").click()
  await page.getByTestId("new-trip-city").fill(city)
  await page.getByTestId("city-result").first().click()
  await page.getByTestId("new-trip-submit").click()
  await expect(page).toHaveURL(/\/trip\/[\w-]{12}/)
  await expect(page.getByTestId("itinerary-list")).toBeVisible()
  return new URL(page.url()).pathname.split("/")[2]
}

for (const locale of ["zh-CN", "en"] as const) {
  test.describe(locale, () => {
    test.use({ locale, viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })
    test("M4: 建行程、HTTP搜索、本机保存、首页重命名复制删除", async ({ page }) => {
      const copy = locale === "en" ? en : zhCN
      const id = await createFromHome(page)
      await expect(page.getByTestId("search-input")).toBeFocused()
      const me = await (await page.request.get("/api/me")).json()
      expect(me.id).toBeTruthy()
      const cookie = (await page.context().cookies()).find((item) => item.name === "ra_session")
      expect(cookie?.httpOnly).toBe(true)
      expect(cookie?.sameSite).toBe("Lax")
      await page.getByTestId("search-input").fill("宽窄")
      await expect(page.getByTestId("search-result").first()).toBeVisible()
      await page.getByTestId("search-input").press("Enter")
      await expect(page.getByTestId("stop-card")).toHaveCount(1)
      await page.reload()
      await expect(page.getByTestId("stop-card")).toHaveCount(1)
      await page.getByTestId("panel-back").click()
      await expect(page.getByTestId("trip-card")).toHaveCount(1)
      await expect(page.getByTestId("trip-card-info")).toContainText(
        locale === "en" ? "1 place" : "1 个地方",
      )
      await page.getByTestId("trip-card").hover()
      await page.getByTestId("trip-card-menu").click()
      await page.getByTestId("trip-menu-rename").click()
      await page.getByTestId("rename-trip-title").fill("Weekend route")
      await page.getByTestId("trip-action-confirm").click()
      await expect(page.getByTestId("dialog-content")).toBeHidden()
      await expect(page.getByTestId("trip-card")).toContainText("Weekend route")
      await page.getByTestId("trip-card-open").click()
      await expect(page.getByTestId("panel-title")).toHaveText("Weekend route")
      await expect(page.getByTestId("stop-card")).toHaveCount(1)
      await page.getByTestId("panel-back").click()
      await page.getByTestId("trip-card").hover()
      await page.getByTestId("trip-card-menu").click()
      await page.getByTestId("trip-menu-duplicate").click()
      await expect(page).toHaveURL(/\/trip\/[\w-]{12}/)
      expect(new URL(page.url()).pathname).not.toBe(`/trip/${id}`)
      await expect(page.getByTestId("stop-card")).toHaveCount(1)
      await page.getByTestId("panel-back").click()
      await expect(page.getByTestId("trip-card")).toHaveCount(2)
      const original = page.locator(`[data-testid="trip-card"][data-trip-id="${id}"]`)
      await original.hover()
      await original.getByTestId("trip-card-menu").click()
      await page.getByTestId("trip-menu-remove").click()
      await expect(page.getByTestId("trip-action-confirm")).toHaveText(copy.common.delete)
      await page.getByTestId("trip-action-confirm").click()
      await expect(page.getByTestId("trip-card")).toHaveCount(1)
      await page.goto(`/trip/${id}`)
      await expect(page.getByTestId("trip-not-found")).toBeVisible()
    })
  })
}

test("M4: 不存在和非成员行程相同404，搜索额度用尽仍能点选", async ({ page, browser }) => {
  const id = await createFromHome(page)
  const other = await browser.newContext()
  try {
    const outsider = await other.newPage()
    await outsider.goto(`/trip/${id}`)
    await expect(outsider.getByTestId("trip-not-found")).toBeVisible()
    await outsider.goto("/trip/no-such-trip")
    await expect(outsider.getByTestId("trip-not-found")).toBeVisible()
  } finally {
    await other.close()
  }
  await page.route("**/api/geo/suggest?**", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({
        error: { code: "GEO_QUOTA", message: "Private upstream diagnostic" },
      }),
    }),
  )
  await page.route("**/api/geo/reverse?**", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({
        error: { code: "GEO_QUOTA", message: "Private upstream diagnostic" },
      }),
    }),
  )
  await page.getByTestId("search-input").fill("配额测试")
  await expect(page.getByTestId("search-quota")).toContainText(zhCN.search.quota)
  await expect(page.locator("body")).not.toContainText("Private upstream diagnostic")
  await page.getByTestId("search-input").press("Escape")
  await page.getByTestId("mock-map").click({ position: { x: 1050, y: 550 } })
  await expect(page.getByTestId("map-click-add")).toBeEnabled()
  await page.getByTestId("map-click-add").click()
  await expect(page.getByTestId("stop-card")).toHaveCount(1)
})

test("M4: 手机英文黑夜创建上海行程与城市选择", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(() => {
    localStorage.setItem("ra.lang", "en")
    localStorage.setItem("ra.theme", "dark")
  })
  await createFromHome(page, "上海")
  await expect(page.getByTestId("search-mobile-page")).toBeVisible()
  await page.getByTestId("search-input").fill("外滩")
  await expect(page.getByTestId("search-result").first()).toBeVisible()
  await page.getByTestId("search-input").press("Enter")
  await expect
    .poll(() =>
      page.evaluate(() => window.__raMap?.markers.filter((m) => m.kind === "stop").length),
    )
    .toBe(1)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})
