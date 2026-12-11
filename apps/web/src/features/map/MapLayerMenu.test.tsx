import { createInstance } from "i18next"
import { renderToStaticMarkup } from "react-dom/server"
import { I18nextProvider } from "react-i18next"
import { describe, expect, it, vi } from "vitest"
import { en } from "@/locales/en"
import { zhCN } from "@/locales/zh-CN"
import { DEFAULT_LAYER_PREFERENCES } from "./layerPreferences"
import { LayerSwitches } from "./MapLayerMenu"

async function render(lng: "en" | "zh-CN", liveMap: boolean) {
  const i18n = createInstance()
  await i18n.init({
    lng,
    resources: { en: { translation: en }, "zh-CN": { translation: zhCN } },
    initAsync: false,
  })
  return renderToStaticMarkup(
    <I18nextProvider i18n={i18n}>
      <LayerSwitches
        liveMap={liveMap}
        preferences={{ ...DEFAULT_LAYER_PREFERENCES, traffic: true }}
        onChange={vi.fn()}
      />
    </I18nextProvider>,
  )
}

describe("workspace layer switches", () => {
  it.each([
    ["en", en.map.layers],
    ["zh-CN", zhCN.map.layers],
  ] as const)(
    "exposes three labeled native switches and a non-blocking mock traffic hint in %s",
    async (lang, copy) => {
      const html = await render(lang, false)
      const buttons = Array.from(html.matchAll(/<button\b[^>]*>/g), (match) => match[0])
      expect(buttons).toHaveLength(3)
      const labels = new Map(
        Array.from(html.matchAll(/<label for="([^"]+)"[^>]*>([^<]*)<\/label>/g), ([, id, text]) => [
          id,
          text,
        ]),
      )
      for (const [index, text] of [copy.walkRing, copy.traffic, copy.crossDayArcs].entries()) {
        const button = buttons[index]
        expect(button).toContain('role="switch"')
        expect(button).toContain(`aria-checked="${index === 1}"`)
        expect(button).not.toMatch(/\s(?:disabled(?:=|\s|>)|aria-disabled="true")/)
        const id = /\bid="([^"]+)"/.exec(button)?.[1]
        expect(labels.get(id ?? "")).toBe(text)
      }
      const description = /aria-describedby="([^"]+)"/.exec(buttons[1])?.[1]
      expect(description).toBeTruthy()
      expect(html).toContain(`id="${description}" data-testid="map-layer-traffic-hint"`)
      expect(html).toContain(copy.trafficHint)
      const liveHtml = await render(lang, true)
      expect(liveHtml).not.toContain("map-layer-traffic-hint")
      expect(liveHtml).not.toContain("aria-describedby=")
    },
  )
})
