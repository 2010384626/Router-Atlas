import { expect, test } from "@playwright/test"

test("首页显示产品名", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByTestId("app-name")).toHaveText("Route Atlas")
})

test("开发代理把 /api 转发到服务端", async ({ request }) => {
  const res = await request.get("/api/health")
  expect(res.ok()).toBe(true)
  expect(await res.json()).toMatchObject({ ok: true })
})
