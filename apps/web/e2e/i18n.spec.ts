import { expect, type Locator, type Page, test } from "@playwright/test"

/**
 * 双语（PLAN.md §10.4、§11 M1 验收）：切换语言后界面文字全部变化、<html lang> 同步、刷新后保持。
 * 一律用 data-testid 定位，不用界面文字（§12）。默认浏览器语言 zh-CN、白天主题（playwright.config.ts）。
 */

const KIT_SECTIONS = ["tokens", "primitives", "itinerary", "search", "layout", "states"] as const

/** 语言选项的选中态：分段控件是单选（aria-checked），旧版切换按钮是 aria-pressed，两种都认。 */
function isSelected(option: Locator) {
  return option.evaluate(
    (el) =>
      el.getAttribute("aria-checked") === "true" || el.getAttribute("aria-pressed") === "true",
  )
}

function storedLang(page: Page) {
  return page.evaluate(() => localStorage.getItem("ra.lang"))
}

/**
 * 页面上含汉字的界面文字（文字节点，以及 aria-label / title / placeholder / alt）。
 * 语言切换本身（"中"是语言名称）和明确标了 lang="zh…" 的子树不算。
 */
function hanTextOnPage(page: Page) {
  return page.evaluate(() => {
    const han = /\p{Script=Han}/u
    const exempt = (el: Element | null) => {
      if (!el) return false
      if (el.closest('[data-testid="lang-toggle"], script, style, noscript, template')) return true
      const marked = el.closest("[lang]")
      return (
        !!marked &&
        marked !== document.documentElement &&
        (marked.getAttribute("lang") ?? "").toLowerCase().startsWith("zh")
      )
    }
    const found: string[] = []
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent ?? ""
      if (han.test(text) && !exempt(node.parentElement)) found.push(text.trim())
    }
    for (const el of document.body.querySelectorAll(
      "[aria-label], [title], [placeholder], [alt]",
    )) {
      if (exempt(el)) continue
      for (const attr of ["aria-label", "title", "placeholder", "alt"]) {
        const value = el.getAttribute(attr)
        if (value && han.test(value)) found.push(`${attr}="${value}"`)
      }
    }
    return found
  })
}

test("切换语言：首页文字、<html lang> 与页面标题同步变化，刷新后保持", async ({ page }) => {
  await page.goto("/")
  const html = page.locator("html")
  const lines = page.getByTestId("home-title").getByTestId("home-title-line")
  const startRoute = page.getByTestId("new-trip-empty")
  const zhOption = page.getByTestId("lang-option-zh-CN")
  const enOption = page.getByTestId("lang-option-en")
  // Product copy approved in DESIGN §7. Do not derive these expectations from the implementation.
  const zhLines = ["每一次路线规划", "都值得更加从容"]
  const enLines = ["Every route deserves", "a calmer plan."]

  await expect(html).toHaveAttribute("lang", "zh-CN")
  await expect(lines).toHaveText(zhLines)
  await expect(startRoute).toHaveText("开启新路线")
  expect(await isSelected(zhOption)).toBe(true)

  await enOption.click()
  await expect(lines).toHaveText(enLines)
  await expect(startRoute).toHaveText("Start a new route")
  await expect(html).toHaveAttribute("lang", "en")
  await expect(page).toHaveTitle(/Route Atlas/)
  await expect.poll(() => isSelected(enOption)).toBe(true)
  expect(await isSelected(zhOption)).toBe(false)
  expect(await storedLang(page)).toBe("en")
  // 界面上不残留中文（DESIGN.md §10）
  expect(await hanTextOnPage(page)).toEqual([])

  await page.reload()
  await expect(html).toHaveAttribute("lang", "en")
  await expect(lines).toHaveText(enLines)
  await expect(startRoute).toHaveText("Start a new route")
  await expect(page).toHaveTitle(/Route Atlas/)
  await expect.poll(() => isSelected(enOption)).toBe(true)
  expect(await isSelected(zhOption)).toBe(false)

  await zhOption.click()
  await expect(lines).toHaveText(zhLines)
  await expect(startRoute).toHaveText("开启新路线")
  await expect(html).toHaveAttribute("lang", "zh-CN")
  await expect.poll(() => isSelected(zhOption)).toBe(true)
  expect(await storedLang(page)).toBe("zh-CN")
})

test("切换语言：/dev/kit 顶栏切换后各分区标题全部变化，刷新后保持", async ({ page }) => {
  await page.goto("/dev/kit")
  await expect(page.getByTestId("dev-kit")).toBeVisible()
  const header = page.locator("header").first()
  const headings = KIT_SECTIONS.map((id) =>
    page.getByTestId(`kit-section-${id}`).getByRole("heading", { level: 2 }).first(),
  )
  const kitTitle = header.getByRole("heading", { level: 1 })

  const zhTexts = await Promise.all(headings.map(async (h) => (await h.textContent()) ?? ""))
  const zhKitTitle = (await kitTitle.textContent()) ?? ""
  for (const text of zhTexts) expect(text).not.toBe("")

  await header.getByTestId("lang-option-en").click()
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
  await expect(kitTitle).not.toHaveText(zhKitTitle)
  for (const [i, heading] of headings.entries()) {
    await expect(heading).not.toHaveText(zhTexts[i] ?? "")
    expect(await heading.textContent()).not.toMatch(/\p{Script=Han}/u)
  }
  const enTexts = await Promise.all(headings.map(async (h) => (await h.textContent()) ?? ""))

  await page.reload()
  await expect(page.getByTestId("dev-kit")).toBeVisible()
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
  for (const [i, heading] of headings.entries()) await expect(heading).toHaveText(enTexts[i] ?? "")

  await header.getByTestId("lang-option-zh-CN").click()
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN")
  await expect(kitTitle).toHaveText(zhKitTitle)
  for (const [i, heading] of headings.entries()) await expect(heading).toHaveText(zhTexts[i] ?? "")
})

test("首屏语言：index.html 的内联脚本在应用代码之前按 ra.lang 设好 <html lang>", async ({
  page,
  context,
}) => {
  await context.addInitScript(() => localStorage.setItem("ra.lang", "en"))
  // 拦掉应用入口：如果 <html lang> 仍然正确，说明是内联脚本设的
  await page.route("**/src/main.tsx*", (route) => route.abort())
  await page.goto("/")
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
  await expect(page.locator("#root")).toBeEmpty()
})

test.describe("浏览器语言为英文、没有手动选过", () => {
  test.use({ locale: "en-US" })

  test("首次访问自动用英文", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator("html")).toHaveAttribute("lang", "en")
    await expect(page.getByTestId("home-title")).not.toBeEmpty()
    expect(await hanTextOnPage(page)).toEqual([])
    await expect.poll(() => isSelected(page.getByTestId("lang-option-en"))).toBe(true)
  })
})
