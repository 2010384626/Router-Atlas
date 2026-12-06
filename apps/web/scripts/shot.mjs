// 开发辅助：给页面截图，用来人工核对视觉效果（不属于测试）。
// 用法（在 apps/web 目录下）：
//   node scripts/shot.mjs <url> <输出.png> [--theme light|dark] [--lang zh-CN|en]
//        [--w 1440] [--h 900] [--full] [--selector "#id"] [--wait 400] [--click "[data-testid=x]"]
// 会把页面报错与控制台错误打印出来。
import { chromium } from "@playwright/test"

const args = process.argv.slice(2)
const [url, out] = args
if (!url || !out) {
  console.error("usage: node scripts/shot.mjs <url> <out.png> [options]")
  process.exit(1)
}
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i === -1 ? fallback : args[i + 1]
}
const has = (name) => args.includes(`--${name}`)

const theme = opt("theme", "light")
const lang = opt("lang", "zh-CN")
const browser = await chromium.launch()
const context = await browser.newContext({
  viewport: { width: Number(opt("w", 1440)), height: Number(opt("h", 900)) },
  locale: lang,
  colorScheme: theme,
  reducedMotion: has("reduced-motion") ? "reduce" : "no-preference",
})
// 让页面按指定的主题与语言启动（与用户手动切换后的状态一致）
await context.addInitScript(
  ([t, l]) => {
    localStorage.setItem("ra.theme", t)
    localStorage.setItem("ra.lang", l)
  },
  [theme, lang === "en" ? "en" : "zh-CN"],
)
const page = await context.newPage()
const problems = []
page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`))
page.on("console", (m) => {
  if (m.type() === "error" || m.type() === "warning") problems.push(`${m.type()}: ${m.text()}`)
})
await page.goto(url, { waitUntil: "networkidle" })
const click = opt("click", null)
if (click) await page.click(click)
await page.waitForTimeout(Number(opt("wait", 400)))
const selector = opt("selector", null)
if (selector) {
  await page.locator(selector).first().screenshot({ path: out })
} else {
  await page.screenshot({ path: out, fullPage: has("full") })
}
console.log(`saved ${out}`)
if (problems.length) console.log(problems.join("\n"))
await browser.close()
