import { createInstance } from "i18next"
import { type ReactElement, StrictMode } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { I18nextProvider } from "react-i18next"
import { MemoryRouter } from "react-router"
import { describe, expect, it, vi } from "vitest"
import { TooltipProvider } from "@/components/ui/tooltip"
import { en } from "@/locales/en"
import { zhCN } from "@/locales/zh-CN"
import { LinkPreview } from "./LinkPreview"
import { MobileMoreMenu, TopRightCluster } from "./TopRightCluster"

vi.mock("@/lib/theme", () => ({
  useTheme: () => "light",
  useThemeStore: (select: (state: { setTheme: () => void }) => unknown) =>
    select({ setTheme: () => {} }),
}))

async function render(element: ReactElement, lng: "zh-CN" | "en") {
  const instance = createInstance()
  await instance.init({
    lng,
    resources: { en: { translation: en }, "zh-CN": { translation: zhCN } },
    interpolation: { escapeValue: false },
    initAsync: false,
  })
  return renderToStaticMarkup(
    <StrictMode>
      <I18nextProvider i18n={instance}>
        <MemoryRouter>
          <TooltipProvider>{element}</TooltipProvider>
        </MemoryRouter>
      </I18nextProvider>
    </StrictMode>,
  )
}

describe("collaboration controls", () => {
  it.each(["zh-CN", "en"] as const)(
    "hides the desktop share action for a viewer in %s",
    async (lng) => {
      const markup = await render(<TopRightCluster peers={[]} canShare={false} />, lng)
      expect(markup).not.toContain('data-testid="share-button"')
      expect(markup).toContain('data-testid="more-menu-trigger"')
    },
  )

  it.each(["zh-CN", "en"] as const)(
    "localizes sharing and exposes a read-only link input in %s",
    async (lng) => {
      const copy = lng === "en" ? en : zhCN
      const markup = await render(<LinkPreview url="https://example.test/join/testing" />, lng)
      expect(markup).toContain('data-testid="share-link"')
      expect(markup).toContain('readOnly=""')
      expect(markup).toContain('value="https://example.test/join/testing"')
      expect(markup).toContain(copy.share.copyLink)
      expect(markup).toContain('aria-live="polite"')
      // Local QR generation starts in an effect; rendering never sends a token to an image service.
      expect(markup).not.toContain("<img")
    },
  )

  it("renders an editor share button and a mobile menu without adding hidden dialogs", async () => {
    const desktop = await render(<TopRightCluster peers={[]} />, "en")
    const mobile = await render(<MobileMoreMenu canShare={false} />, "en")
    expect(desktop).toContain('data-testid="share-button"')
    expect(desktop).toContain(en.share.button)
    expect(mobile).toContain('data-testid="mobile-more-menu"')
    expect(mobile).not.toContain('data-testid="share-dialog"')
  })
})
