import { createInstance } from "i18next"
import { renderToStaticMarkup } from "react-dom/server"
import { I18nextProvider } from "react-i18next"
import { describe, expect, it } from "vitest"
import { en } from "@/locales/en"
import { zhCN } from "@/locales/zh-CN"
import type { RouteSpec } from "./adapters/types"
import { EMPTY_PADDING } from "./adapters/view"
import { RouteLegend } from "./RouteLegend"

const walk: RouteSpec = {
  id: "one:walk",
  dayId: "one",
  kind: "mock",
  transitKind: "walk",
  paths: [
    [
      { lat: 30, lng: 104 },
      { lat: 31, lng: 105 },
    ],
  ],
  tone: { fill: "#474d66", edge: "#0b6fb8", on: "#0f1222" },
}
const ride: RouteSpec = {
  ...walk,
  id: "one:ride",
  transitKind: "ride",
  arrows: true,
  transitNodes: [{ lat: 30, lng: 104 }],
  tone: { ...walk.tone, fill: "#004488" },
}

async function render(routes: RouteSpec[], lng: string) {
  const i18n = createInstance()
  await i18n.init({
    lng,
    resources: { en: { translation: en }, "zh-CN": { translation: zhCN } },
    initAsync: false,
  })
  return renderToStaticMarkup(
    <I18nextProvider i18n={i18n}>
      <RouteLegend routes={routes} padding={EMPTY_PADDING} />
    </I18nextProvider>,
  )
}
const rows = (html: string) => Array.from(html.matchAll(/data-route-kind="(\w+)"/g), (m) => m[1])

describe("transit map legend", () => {
  it.each([
    ["en", en.route],
    ["zh-CN", zhCN.route],
  ] as const)("labels just the visible strokes and sample source in %s", async (lang, labels) => {
    const mock = await render([walk, ride, ride], lang)
    expect(rows(mock)).toEqual(["mock", "transitRide", "transitWalk", "transitNode"])
    for (const label of [labels.mock, labels.transitRide, labels.transitWalk, labels.transitNode])
      expect(mock).toContain(label)
    expect(mock).toContain('stroke-dasharray="4 4"')
    expect(mock).toContain('stroke="#004488"')
    expect(mock).toContain("<circle")
    expect(mock).not.toContain(labels.road)
    const direct = await render([walk], lang)
    expect(rows(direct)).toEqual(["mock", "transitWalk"])
    expect(direct.match(/<path\b/g)).toHaveLength(1)
    const real = await render([{ ...ride, kind: "road" }], lang)
    expect(rows(real)).toEqual(["transitRide", "transitNode"])
    expect(real).not.toContain(labels.mock)
  })
  it("keeps a location link distinct from a walking connection and removes absent types", async () => {
    const mixed = await render(
      [
        walk,
        { ...ride, kind: "road" },
        { ...ride, kind: "connector", transitKind: undefined, transitNodes: undefined },
      ],
      "en",
    )
    expect(rows(mixed)).toEqual(["transitRide", "transitNode", "mock", "transitWalk", "connector"])
    expect(mixed).toContain('stroke-dasharray="2 6"')
    expect(await render([], "en")).toBe("")
  })
})
