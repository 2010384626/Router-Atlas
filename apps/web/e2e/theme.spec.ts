import { expect, type Page, test } from "@playwright/test"

/**
 * 双主题（PLAN.md §10.5、§11 M1 验收）：切换后令牌变化、刷新保持、首屏不闪烁、默认跟随系统。
 * 一律用 data-testid 定位（§12）。默认浏览器为白天（colorScheme: light）。
 */

/** tokens.css 里 --bg 的取值，也是 index.html 写进 <meta name="theme-color"> 的值。 */
const BG = { light: "#f4f6fb", dark: "#0b0d14" } as const

/**
 * <html> 上某个 CSS 变量的计算值。开发模式下样式表由 JS 注入，页面刚加载时可能还读不到，
 * 所以断言一律用 expect.poll。
 */
function cssVar(page: Page, name: string) {
  return page.evaluate(
    (prop) =>
      getComputedStyle(document.documentElement).getPropertyValue(prop).trim().toLowerCase(),
    name,
  )
}

function storedTheme(page: Page) {
  return page.evaluate(() => localStorage.getItem("ra.theme"))
}

/** 等两帧，让媒体查询的 change 事件处理完。 */
function nextFrames(page: Page) {
  return page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  )
}

test("切换主题：data-theme 与 --bg 变为黑夜，刷新后保持", async ({ page }) => {
  await page.goto("/")
  const html = page.locator("html")
  const toggle = page.getByTestId("theme-toggle")
  const themeColor = page.locator('meta[name="theme-color"]')

  await expect(html).toHaveAttribute("data-theme", "light")
  await expect.poll(() => cssVar(page, "--bg")).toBe(BG.light)

  await toggle.click()
  await expect(html).toHaveAttribute("data-theme", "dark")
  await expect.poll(() => cssVar(page, "--bg")).toBe(BG.dark)
  await expect(toggle).toHaveAttribute("data-theme-state", "dark")
  await expect(themeColor).toHaveAttribute("content", BG.dark)
  expect(await storedTheme(page)).toBe("dark")

  await page.reload()
  await expect(html).toHaveAttribute("data-theme", "dark")
  await expect.poll(() => cssVar(page, "--bg")).toBe(BG.dark)
  await expect(themeColor).toHaveAttribute("content", BG.dark)
  await expect(page.getByTestId("theme-toggle")).toHaveAttribute("data-theme-state", "dark")

  await page.getByTestId("theme-toggle").click()
  await expect(html).toHaveAttribute("data-theme", "light")
  await expect.poll(() => cssVar(page, "--bg")).toBe(BG.light)
  expect(await storedTheme(page)).toBe("light")
})

test("首屏不闪烁：应用代码加载前，内联脚本已按 ra.theme 设好 data-theme 与 theme-color", async ({
  page,
  context,
}) => {
  await context.addInitScript(() => localStorage.setItem("ra.theme", "dark"))
  // 拦掉应用入口（连同它引入的样式）：此时 <html> 上的状态只可能来自 index.html 的内联脚本
  await page.route("**/src/main.tsx*", (route) => route.abort())
  await page.goto("/")
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", BG.dark)
  expect(await page.evaluate(() => document.documentElement.style.colorScheme)).toBe("dark")
  await expect(page.locator("#root")).toBeEmpty()
})

test.describe("系统为黑夜", () => {
  test.use({ colorScheme: "dark" })

  test("没有手动选过：跟随系统用黑夜", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
    await expect.poll(() => cssVar(page, "--bg")).toBe(BG.dark)
    await expect(page.getByTestId("theme-toggle")).toHaveAttribute("data-theme-state", "dark")
  })

  test("手动选过白天：优先于系统设置，刷新后仍是白天", async ({ page, context }) => {
    await context.addInitScript(() => localStorage.setItem("ra.theme", "light"))
    await page.goto("/")
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light")
    await expect.poll(() => cssVar(page, "--bg")).toBe(BG.light)
    await page.reload()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light")
  })
})

test("没有手动选过时跟随系统变化；手动切换后不再跟随", async ({ page }) => {
  const html = page.locator("html")
  await page.emulateMedia({ colorScheme: "dark" })
  await page.goto("/")
  await expect(html).toHaveAttribute("data-theme", "dark")

  await page.emulateMedia({ colorScheme: "light" })
  await expect(html).toHaveAttribute("data-theme", "light")
  expect(await storedTheme(page)).toBeNull()

  await page.getByTestId("theme-toggle").click()
  await expect(html).toHaveAttribute("data-theme", "dark")
  await page.emulateMedia({ colorScheme: "dark" })
  await page.emulateMedia({ colorScheme: "light" })
  await nextFrames(page)
  await expect(html).toHaveAttribute("data-theme", "dark")
})
