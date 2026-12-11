/** Regenerate committed assets offline; needs Playwright Chromium and Python 3 + Pillow only
 * when regenerating, never for npm build or in the app.
 * npx tsx --tsconfig apps/web/tsconfig.json apps/web/scripts/generate-brand.tsx
 */
import { execFileSync } from "node:child_process"
import { mkdir, writeFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { chromium } from "@playwright/test"
import { build } from "esbuild"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { FlatGeometry } from "../src/components/brand/BrandMark"
import { MARK, VIEW_BOX } from "../src/components/brand/geometry"
import { FIELD_BACKGROUND, ICE } from "../src/components/brand/lineField"
import type { createFieldPainter } from "../src/components/brand/paintField"
import { en } from "../src/locales/en"

const out = new URL("../public/brand/", import.meta.url)
const mark = renderToStaticMarkup(
  createElement(
    "svg",
    { xmlns: "http://www.w3.org/2000/svg", viewBox: VIEW_BOX },
    createElement("title", null, en.common.appName),
    createElement(FlatGeometry),
  ),
)
// The social image uses the real Canvas painter at rest, not a second approximation in SVG.
const painter = await build({
  entryPoints: [fileURLToPath(new URL("../src/components/brand/paintField.ts", import.meta.url))],
  bundle: true,
  platform: "browser",
  format: "iife",
  globalName: "BrandFrame",
  write: false,
})
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ deviceScaleFactor: 1, offline: true })
  await mkdir(out, { recursive: true })
  await writeFile(new URL("favicon.svg", out), `${mark}\n`)
  for (const size of [192, 512]) {
    await page.setViewportSize({ width: size, height: size })
    // Maskable PNGs need opaque bleed. The 22-unit orbit is inside the 25.6-unit safe radius.
    await page.setContent(
      `<style>*{margin:0}body{background:${MARK.paper}}svg{display:block}</style>${mark}`,
    )
    await writeFile(new URL(`icon-${size}.png`, out), await page.screenshot())
  }
  await page.setViewportSize({ width: 1200, height: 630 })
  await page.setContent(`<style>
    *{box-sizing:border-box;margin:0} body{display:flex;height:100vh;align-items:center;justify-content:space-between;padding:40px 64px;background:${FIELD_BACKGROUND};color:${ICE}}
    header svg{width:34px;display:block;margin-bottom:24px} h1{font:700 76px/1.05 Georgia,serif;letter-spacing:-.02em}
  </style><header>${mark}<h1>${en.common.appName}</h1></header><canvas width="536" height="536"></canvas>`)
  await page.addScriptTag({ content: painter.outputFiles[0].text })
  await page.evaluate((size) => {
    const canvas = document.querySelector("canvas")
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) throw new Error("Missing export canvas")
    ctx.scale(canvas.width / size, canvas.height / size)
    const { BrandFrame } = window as Window & {
      BrandFrame: { createFieldPainter: typeof createFieldPainter }
    }
    BrandFrame.createFieldPainter(ctx, "poster")(null)
  }, MARK.size)
  const indexed = execFileSync(
    "python",
    [
      "-I",
      "-c",
      [
        "from io import BytesIO",
        "from PIL import Image",
        "import sys",
        "im = Image.open(BytesIO(sys.stdin.buffer.read())).convert('RGB')",
        "im.quantize(colors=64, dither=Image.Dither.NONE).save(sys.stdout.buffer, format='PNG', optimize=True)",
      ].join("\n"),
    ],
    { input: await page.screenshot() },
  )
  await writeFile(new URL("share.png", out), indexed)
} finally {
  await browser.close()
}
