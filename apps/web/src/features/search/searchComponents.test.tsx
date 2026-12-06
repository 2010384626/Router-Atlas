import type { Place } from "@route-atlas/core"
import { createMockGeoClient } from "@route-atlas/core/mockGeo"
import { createInstance } from "i18next"
import type { ReactElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { I18nextProvider } from "react-i18next"
import { describe, expect, it, vi } from "vitest"
import { en } from "@/locales/en"
import { zhCN } from "@/locales/zh-CN"
import { BatchImportDialog } from "./BatchImportDialog"
import type { SearchBinding } from "./GeoClient"
import { type MapClickBinding, MapClickPopover } from "./MapClickPopover"
import { SearchBar } from "./SearchBar"

async function render(element: ReactElement, lng = "en") {
  const instance = createInstance()
  await instance.init({
    lng,
    resources: { en: { translation: en }, "zh-CN": { translation: zhCN } },
    interpolation: { escapeValue: false },
    initAsync: false,
  })
  return renderToStaticMarkup(<I18nextProvider i18n={instance}>{element}</I18nextProvider>)
}

const unnamed: Place = { id: "point", name: "", address: "", lat: 39, lng: 116, source: "mock" }
const mapBinding = (place: Place | null, resolving = false): MapClickBinding => ({
  place,
  resolving,
  targets: [],
  targetId: "pool",
  onTargetChange: vi.fn(),
  onAdd: vi.fn(),
})
const searchBinding = (): SearchBinding => ({
  ...mapBinding(null),
  client: createMockGeoClient(),
  region: "成都",
  onPreview: vi.fn(),
  onBatchPaste: vi.fn(),
})

function addButton(markup: string) {
  return markup.match(/<button[^>]*data-testid="map-click-add"[^>]*>/)?.[0]
}

describe("search components without DOM side effects", () => {
  it("never falls back to a demo POI or permits adding a null live place", async () => {
    const markup = await render(<MapClickPopover binding={mapBinding(null)} />)
    expect(addButton(markup)).toContain("disabled")
    expect(markup).toContain(en.search.mapPoint)
    expect(markup).not.toContain("望江")
  })

  it.each([
    ["en", en.search.mapPoint],
    ["zh-CN", zhCN.search.mapPoint],
  ])("localizes an unnamed point in %s", async (language, expected) => {
    const markup = await render(<MapClickPopover binding={mapBinding(unnamed)} />, language)
    expect(markup).toContain(expected)
    expect(addButton(markup)).not.toContain("disabled")
  })

  it("keeps the live map-add button disabled during reverse lookup", async () => {
    const markup = await render(<MapClickPopover binding={mapBinding(unnamed, true)} />)
    expect(markup).toContain('aria-busy="true"')
    expect(addButton(markup)).toContain("disabled")
  })

  it("retains the original search, map and batch kit examples without binding", async () => {
    expect(await render(<SearchBar demo="results" defaultOpen />)).toContain(
      'data-testid="search-result"',
    )
    expect(addButton(await render(<MapClickPopover />))).not.toContain("disabled")
    expect(await render(<BatchImportDialog />)).toContain('data-status="matched"')
  })

  it("exposes the mobile full-screen launcher and the live desktop combobox separately", async () => {
    const binding = searchBinding()
    expect(await render(<SearchBar binding={binding} variant="mobile" />)).toContain(
      'data-testid="search-mobile-open"',
    )
    const desktop = await render(<SearchBar binding={binding} />)
    expect(desktop).toContain('data-testid="search-input"')
    expect(desktop).toContain('role="combobox"')
  })

  it("never starts with stale demo rows or an enabled live batch-confirm button", async () => {
    const markup = await render(
      <BatchImportDialog
        binding={{
          lines: ["宽窄"],
          client: createMockGeoClient(),
          region: "成都",
          onCancel: vi.fn(),
          onConfirm: vi.fn(),
        }}
      />,
    )
    expect(markup).toContain('data-testid="batch-loading"')
    expect(markup).not.toContain('data-status="matched"')
    expect(markup.match(/<button[^>]*data-testid="batch-confirm"[^>]*>/)?.[0]).toContain("disabled")
  })
})
