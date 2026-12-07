import { type BrowserContext, expect, type Page, test } from "@playwright/test"
import { mockPlaces } from "@route-atlas/core/fixtures/places"
import QRCode from "qrcode"
import { en } from "../src/locales/en"
import { zhCN } from "../src/locales/zh-CN"
import { openServerTrip } from "./tripSetup"

const MAP_WEB =
  /^https:\/\/(uri\.amap\.com\/navigation|api\.map\.baidu\.com\/marker|apis\.map\.qq\.com\/uri\/v1\/routeplan)/
const IPHONE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"
const places = mockPlaces.slice(0, 3)
const cards = (page: Page) => page.getByTestId("itinerary-list").getByTestId("stop-card")

async function stubMaps(context: BrowserContext) {
  // No vendor navigation page, script or native app is fetched during automated tests.
  await context.route(MAP_WEB, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<!doctype html><html><head><title>Maps fixture</title></head><body></body></html>",
    }),
  )
}

async function setup(page: Page) {
  await stubMaps(page.context())
  const id = await openServerTrip(page, "M7 navigation", { days: [places] })
  await expect(cards(page)).toHaveCount(3)
  await expect(page.getByTestId("sync-status")).toHaveAttribute("data-state", "synced")
  return id
}

async function newMapTab(page: Page, click: () => Promise<void>) {
  const opened = page.context().waitForEvent("page")
  await click()
  const popup = await opened
  await popup.waitForURL(MAP_WEB)
  return popup
}

async function verifyQr(page: Page, url: string) {
  const qr = page.getByTestId("nav-qr-image")
  await expect(qr).toBeVisible()
  await expect(qr).toHaveAttribute("src", /^data:image\/png;base64,/)
  // Check actual rendered modules against the URL, not merely the presence of an image.
  const { modules } = QRCode.create(url, { errorCorrectionLevel: "M" })
  const mismatches = await qr.evaluate(
    async (node, expected) => {
      const image = node as HTMLImageElement
      await image.decode()
      const canvas = document.createElement("canvas")
      canvas.width = image.naturalWidth
      canvas.height = image.naturalHeight
      const ctx = canvas.getContext("2d")
      if (!ctx) throw new Error("Missing 2D context")
      ctx.drawImage(image, 0, 0)
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data
      const moduleSize = canvas.width / (expected.size + 8)
      let errors = 0
      for (let row = 0; row < expected.size; row++) {
        for (let col = 0; col < expected.size; col++) {
          const x = Math.floor((col + 4.5) * moduleSize)
          const y = Math.floor((row + 4.5) * moduleSize)
          const i = (y * canvas.width + x) * 4
          const color = expected.bits[row * expected.size + col] ? 0 : 255
          if (
            pixels[i] !== color ||
            pixels[i + 1] !== color ||
            pixels[i + 2] !== color ||
            pixels[i + 3] !== 255
          )
            errors++
        }
      }
      return errors
    },
    { size: modules.size, bits: Array.from(modules.data) },
  )
  expect(mismatches).toBe(0)
}

test.describe("M7 desktop", () => {
  test.use({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" })

  test("first choice, remembered Amap, exact destination QR and refresh persistence", async ({
    page,
  }) => {
    await setup(page)
    const before = await page.evaluate(() => window.__raMap?.center)
    await cards(page).nth(0).getByTestId("nav-button-go").click()
    await expect(page.getByTestId("nav-chooser")).toBeVisible()
    await expect(page.getByTestId("nav-remember")).toBeChecked()
    const popup = await newMapTab(page, () => page.getByTestId("nav-app-amap").click())
    const url = popup.url()
    expect(url).toMatch(/^https:\/\/uri\.amap\.com\/navigation\?to=/)
    expect(new URL(url).searchParams.get("to")).toBe(
      `${places[0].lng},${places[0].lat},${places[0].name}`,
    )
    expect(new URL(url).searchParams.get("mode")).toBe("car")
    expect(await popup.evaluate(() => window.opener)).toBeNull()
    await popup.close()
    await verifyQr(page, url)
    await expect(cards(page).nth(0)).not.toHaveAttribute("data-expanded", "true")
    expect(await page.evaluate(() => window.__raMap?.center)).toEqual(before)
    expect(await page.evaluate(() => localStorage.getItem("ra.navApp"))).toBe("amap")
    await page.keyboard.press("Escape")
    await expect(cards(page).nth(0).getByTestId("nav-button-go")).toBeFocused()

    const second = await newMapTab(page, () =>
      cards(page).nth(1).getByTestId("nav-button-go").click(),
    )
    expect(new URL(second.url()).searchParams.get("to")).toBe(
      `${places[1].lng},${places[1].lat},${places[1].name}`,
    )
    await second.close()
    await expect(page.getByTestId("nav-chooser")).toHaveCount(0)
    await page.reload()
    await expect(cards(page)).toHaveCount(3)
    const third = await newMapTab(page, () =>
      cards(page).nth(2).getByTestId("nav-button-go").click(),
    )
    expect(new URL(third.url()).searchParams.get("to")).toContain(
      `${places[2].lng},${places[2].lat},`,
    )
    await third.close()
    await expect(page.getByTestId("nav-chooser")).toHaveCount(0)
  })

  test("keyboard chooser, mode changes, caret switching and forgetting an existing preference", async ({
    page,
  }) => {
    await setup(page)
    const button = cards(page).first().getByTestId("nav-button-go")
    await button.focus()
    await page.keyboard.press("Enter")
    await expect(page.getByTestId("nav-app-amap")).toBeVisible()
    await page.getByTestId("nav-app-tencent").focus()
    const first = await newMapTab(page, () => page.keyboard.press("Enter"))
    expect(new URL(first.url()).searchParams.get("type")).toBe("drive")
    expect(new URL(first.url()).searchParams.get("tocoord")).toBe(
      `${places[0].lat},${places[0].lng}`,
    )
    expect(new URL(first.url()).searchParams.get("referer")).toBe("routeatlas")
    await first.close()
    await page.keyboard.press("Escape")
    await page.getByTestId("day-mode-bicycling").click()
    const bike = await newMapTab(page, () => button.click())
    expect(new URL(bike.url()).searchParams.get("type")).toBe("walk")
    await bike.close()
    await page.keyboard.press("Escape")

    await cards(page).first().hover()
    await cards(page).first().getByTestId("nav-button-caret").click()
    await expect(page.getByTestId("nav-app-tencent")).toHaveAttribute("aria-pressed", "true")
    await page.getByTestId("nav-remember").click()
    const baidu = await newMapTab(page, () => page.getByTestId("nav-app-baidu").click())
    expect(new URL(baidu.url()).searchParams.get("location")).toBe(
      `${places[0].lat},${places[0].lng}`,
    )
    expect(new URL(baidu.url()).searchParams.get("coord_type")).toBe("gcj02")
    await baidu.close()
    expect(await page.evaluate(() => localStorage.getItem("ra.navApp"))).toBeNull()
    await page.keyboard.press("Escape")
    await button.click()
    await expect(page.getByTestId("nav-chooser")).toBeVisible()
    await expect(page.getByTestId("nav-remember")).toBeChecked()
    await page.keyboard.press("Escape")
    await expect(button).toBeFocused()
  })

  test("English night chooser and black-on-white QR, no horizontal overflow", async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem("ra.lang", "en")
      localStorage.setItem("ra.theme", "dark")
    })
    await setup(page)
    await cards(page).first().getByTestId("nav-button-go").click()
    await expect(page.getByTestId("nav-popup").getByRole("heading")).toHaveText(en.nav.chooserTitle)
    await expect(page.getByTestId("nav-app-baidu")).toHaveText(en.nav.apps.baidu)
    await page
      .getByTestId("nav-popup")
      .screenshot({ path: test.info().outputPath("chooser-en-night.png") })
    const popup = await newMapTab(page, () => page.getByTestId("nav-app-amap").click())
    const url = popup.url()
    await popup.close()
    await verifyQr(page, url)
    expect(
      await page
        .getByTestId("nav-qr-image")
        .evaluate(
          (node) => node.parentElement && getComputedStyle(node.parentElement).backgroundColor,
        ),
    ).toBe("rgb(255, 255, 255)")
    await page
      .getByTestId("nav-popup")
      .screenshot({ path: test.info().outputPath("qr-en-night.png") })
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  })

  test("read-only member can navigate an unscheduled place without edit controls", async ({
    page,
    browser,
  }) => {
    const id = await setup(page)
    await cards(page).first().hover()
    await cards(page).first().getByTestId("stop-card-more").click()
    await page.getByTestId("stop-menu-move").hover()
    await page.getByTestId("stop-menu-move-pool").click()
    await expect(page.getByTestId("pool-section").getByTestId("stop-card")).toHaveCount(1)
    const details = await (await page.request.get(`/api/trips/${id}`)).json()
    const viewerContext = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      reducedMotion: "reduce",
    })
    try {
      await stubMaps(viewerContext)
      const viewer = await viewerContext.newPage()
      await viewer.goto(details.viewUrl)
      await expect(viewer.getByTestId("sync-status")).toHaveAttribute("data-state", "synced")
      await expect(viewer.getByTestId("stop-card-handle")).toHaveCount(0)
      await viewer.getByTestId("pool-section").getByTestId("nav-button-go").click()
      const popup = await newMapTab(viewer, () => viewer.getByTestId("nav-app-amap").click())
      expect(new URL(popup.url()).searchParams.get("mode")).toBe("car")
      expect(new URL(popup.url()).searchParams.get("to")).toContain(
        `${places[0].lng},${places[0].lat},`,
      )
      await popup.close()
    } finally {
      await viewerContext.close()
    }
  })
})

test.describe("M7 mobile", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    userAgent: IPHONE,
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  })

  async function schemeEvents(page: Page) {
    const session = await page.context().newCDPSession(page)
    await session.send("Page.enable")
    const urls: string[] = []
    session.on("Page.frameRequestedNavigation", ({ url }) => {
      if (/^(qqmap|baidumap):\/\//.test(url)) urls.push(url)
    })
    return { urls, session }
  }

  test("iPhone attempts Tencent scheme; fallback uses the same destination after 1800ms", async ({
    page,
  }) => {
    await setup(page)
    const { urls, session } = await schemeEvents(page)
    const drawerHeight = await page
      .getByTestId("mobile-drawer")
      .evaluate((node) => node.getBoundingClientRect().height)
    await cards(page).first().getByTestId("nav-button-go").tap()
    await expect(page.getByTestId("nav-popup")).toBeVisible()
    await page.getByTestId("nav-app-tencent").tap()
    await expect.poll(() => urls.length).toBe(1)
    expect(urls[0]).toMatch(/^qqmap:\/\/map\/routeplan\?type=drive&fromcoord=CurrentLocation&/)
    expect(new URL(urls[0]).searchParams.get("tocoord")).toBe(`${places[0].lat},${places[0].lng}`)
    await expect(cards(page).first()).not.toHaveAttribute("data-expanded", "true")
    expect(
      await page
        .getByTestId("mobile-drawer")
        .evaluate((node) => node.getBoundingClientRect().height),
    ).toBe(drawerHeight)
    await page.waitForURL(MAP_WEB)
    expect(new URL(page.url()).searchParams.get("tocoord")).toBe(
      `${places[0].lat},${places[0].lng}`,
    )
    await session.detach()
  })

  test("long hold opens switching without launching; pointer movement cancels the hold", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      localStorage.setItem("ra.navApp", "tencent")
      localStorage.setItem("ra.lang", "en")
      localStorage.setItem("ra.theme", "dark")
    })
    await setup(page)
    const { urls, session } = await schemeEvents(page)
    const button = cards(page).first().getByTestId("nav-button-go")
    await button.dispatchEvent("pointerdown", {
      pointerType: "touch",
      button: 0,
      clientX: 300,
      clientY: 600,
    })
    await expect(page.getByTestId("nav-chooser")).toBeVisible()
    await button.dispatchEvent("pointerup", { pointerType: "touch" })
    await button.dispatchEvent("click")
    expect(urls).toHaveLength(0)
    await expect(page.getByTestId("nav-app-tencent")).toHaveAttribute("aria-pressed", "true")
    await expect(page.getByTestId("nav-popup").getByRole("heading")).toHaveText(en.nav.chooserTitle)
    await expect(page.getByTestId("nav-button-caret").first()).toBeHidden()
    await page.screenshot({ path: test.info().outputPath("mobile-chooser-en-night.png") })
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.getByTestId("dialog-close").tap()
    await expect(page.getByTestId("nav-popup")).toBeHidden()
    await page.clock.install()
    await button.dispatchEvent("pointerdown", {
      pointerType: "touch",
      button: 0,
      clientX: 300,
      clientY: 600,
    })
    await button.dispatchEvent("pointermove", { pointerType: "touch", clientX: 300, clientY: 630 })
    await page.clock.runFor(600)
    await button.dispatchEvent("pointercancel", { pointerType: "touch" })
    await expect(page.getByTestId("nav-popup")).toBeHidden()
    expect(urls).toHaveLength(0)
    await session.detach()
  })

  test("switching apps on another place cancels the previous pending fallback", async ({
    page,
  }) => {
    await page.addInitScript(() => localStorage.setItem("ra.navApp", "tencent"))
    await setup(page)
    const tripUrl = page.url()
    await page.clock.install()
    const { urls, session } = await schemeEvents(page)
    await cards(page).first().getByTestId("nav-button-go").tap()
    await expect.poll(() => urls.length).toBe(1)
    const next = cards(page).nth(1).getByTestId("nav-button-go")
    await next.dispatchEvent("pointerdown", { pointerType: "touch", button: 0 })
    await page.clock.runFor(550)
    await expect(page.getByTestId("nav-chooser")).toBeVisible()
    await next.dispatchEvent("pointerup", { pointerType: "touch" })
    await page.clock.runFor(1800)
    await expect(page).toHaveURL(tripUrl)
    await expect(page.getByTestId("nav-chooser")).toBeVisible()
    await page.getByTestId("dialog-close").tap()
    await expect(next).toBeFocused()
    await page.keyboard.press("Enter")
    await expect.poll(() => urls.length).toBe(2)
    expect(new URL(urls[1]).searchParams.get("tocoord")).toBe(`${places[1].lat},${places[1].lng}`)
    await session.detach()
  })

  test("WeChat skips native scheme, shows the localized first-use hint and opens web", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      userAgent: `${IPHONE} MicroMessenger/8.0.54`,
      reducedMotion: "reduce",
    })
    try {
      await context.addInitScript(() => localStorage.setItem("ra.lang", "zh-CN"))
      const page = await context.newPage()
      await setup(page)
      const tripUrl = page.url()
      const { urls, session } = await schemeEvents(page)
      await cards(page).first().getByTestId("nav-button-go").tap()
      await page.getByTestId("nav-app-tencent").tap()
      await expect(page.getByTestId("nav-embedded")).toContainText(zhCN.nav.inAppBrowser)
      expect(await page.evaluate(() => sessionStorage.getItem("ra.navEmbeddedHint"))).toBe("1")
      expect(urls).toHaveLength(0)
      expect(page.url()).toBe(tripUrl)
      await page.getByTestId("nav-continue-web").tap()
      await page.waitForURL(MAP_WEB)
      expect(new URL(page.url()).searchParams.get("tocoord")).toBe(
        `${places[0].lat},${places[0].lng}`,
      )
      await page.goto(tripUrl)
      await expect(cards(page)).toHaveCount(3)
      await cards(page).nth(1).getByTestId("nav-button-go").tap()
      await page.waitForURL(MAP_WEB)
      expect(new URL(page.url()).searchParams.get("tocoord")).toBe(
        `${places[1].lat},${places[1].lng}`,
      )
      expect(urls).toHaveLength(0)
      await session.detach()
    } finally {
      await context.close()
    }
  })
})
