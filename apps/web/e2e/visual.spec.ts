import { expect, test } from "@playwright/test"

/**
 * /dev/kit 的视觉基线（PLAN.md §11 M1、§12）：1440×900 与 390×844 两个视口 × 白天 / 黑夜（中文），
 * 外加两个视口的英文白天版，共 6 张整页截图。
 *
 * 带 @visual 标签：`npm run e2e` 不跑它（基线不全时 Playwright 必然失败），`npm run e2e:visual` 只跑它。
 * 生成或更新基线：`npm run e2e:visual -- --update-snapshots`，图片在 e2e/visual.spec.ts-snapshots/，
 * 文件名带浏览器与平台后缀（字体渲染随系统不同，基线只在同一平台上比较）。
 *
 * 主题和语言通过 localStorage（ra.theme / ra.lang）在页面加载前设好，与用户手动切换后的状态一致；
 * 浏览器的配色与语言偏好也设成同样的值。390×844 按手机模拟（触屏、移动端视口），像素比统一为 1。
 * 开启"减少动态效果"并禁用 CSS 动画，保证截图稳定。
 */

const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
} as const

type Shot = { device: keyof typeof VIEWPORTS; theme: "light" | "dark"; lang: "zh" | "en" }

const SHOTS: Shot[] = [
  { device: "desktop", theme: "light", lang: "zh" },
  { device: "desktop", theme: "dark", lang: "zh" },
  { device: "mobile", theme: "light", lang: "zh" },
  { device: "mobile", theme: "dark", lang: "zh" },
  { device: "desktop", theme: "light", lang: "en" },
  { device: "mobile", theme: "light", lang: "en" },
]

test.describe("视觉基线 /dev/kit", { tag: "@visual" }, () => {
  for (const { device, theme, lang } of SHOTS) {
    const name = `kit-${device}-${theme}-${lang}`

    test.describe(name, () => {
      test.use({
        ...VIEWPORTS[device],
        deviceScaleFactor: 1,
        colorScheme: theme,
        locale: lang === "en" ? "en-US" : "zh-CN",
        reducedMotion: "reduce",
      })

      test(name, async ({ page, context }) => {
        await context.addInitScript(
          ([storedTheme, storedLang]) => {
            localStorage.setItem("ra.theme", storedTheme)
            localStorage.setItem("ra.lang", storedLang)
          },
          [theme, lang === "en" ? "en" : "zh-CN"] as const,
        )
        await page.goto("/dev/kit", { waitUntil: "networkidle" })
        await expect(page.getByTestId("dev-kit")).toBeVisible()
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme)
        await expect(page.locator("html")).toHaveAttribute("lang", lang === "en" ? "en" : "zh-CN")
        await page.evaluate(() => document.fonts.ready.then(() => undefined))
        await page.waitForLoadState("networkidle")

        await expect(page).toHaveScreenshot(`${name}.png`, {
          fullPage: true,
          animations: "disabled",
          caret: "hide",
          maxDiffPixelRatio: 0.01,
        })
      })
    })
  }
})
