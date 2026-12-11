import { expect, type Locator, test } from "@playwright/test"
import { en } from "../src/locales/en"
import { zhCN } from "../src/locales/zh-CN"

test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })

async function bounds(locator: Locator) {
  const box = await locator.boundingBox()
  if (!box) throw new Error(`No rendered bounds for ${locator}`)
  return box
}

test("M12: /auth switches between full-height poster columns and a centered single-column badge", async ({
  page,
}) => {
  await page.goto("/auth")
  const auth = page.getByTestId("auth-page")
  const username = auth.getByTestId("auth-username")
  const poster = auth.getByTestId("auth-poster")
  const badge = auth.getByTestId("auth-badge")
  await expect(auth).toBeVisible()

  for (const [width, height, posterShare] of [
    [1440, 900, 0.47],
    [1024, 768, 0.47],
    [1023, 768, 0.44],
    [860, 768, 0.44],
    [859, 1024, 0],
    [768, 1024, 0],
    [390, 844, 0],
  ] as const) {
    await test.step(`${width} × ${height}`, async () => {
      await page.setViewportSize({ width, height })
      await expect(page.getByRole("dialog")).toHaveCount(0)
      await expect(username).toBeInViewport()
      if (posterShare) {
        await expect(poster).toBeVisible()
        await expect(badge).toBeHidden()
        await expect(auth.getByTestId("emblem-field-poster")).toHaveAttribute("data-grid", "51x21")
        const art = await bounds(auth.getByTestId("emblem-poster"))
        const input = await bounds(username)
        const division = width * posterShare
        expect(art.x).toBeCloseTo(12, 0)
        expect(art.y).toBeCloseTo(12, 0)
        expect(height - art.y - art.height).toBeCloseTo(12, 0)
        // Allow for the inset of the poster; 44% and 47% must still be distinguishable.
        expect(Math.abs(art.x + art.width - division)).toBeLessThanOrEqual(13)
        expect(input.x).toBeGreaterThanOrEqual(art.x + art.width)
        expect(Math.abs(input.x + input.width / 2 - (division + width) / 2)).toBeLessThanOrEqual(13)
        expect(input.width).toBeLessThanOrEqual(381)
      } else {
        await expect(poster).toBeHidden()
        await expect(badge).toBeVisible()
        const field = auth.getByTestId("emblem-field-64")
        await expect(field).toHaveAttribute("data-grid", "29x13")
        const art = await bounds(field)
        const input = await bounds(username)
        expect(art.width).toBeCloseTo(64, 0)
        expect(art.height).toBeCloseTo(64, 0)
        expect(art.y + art.height).toBeLessThan(input.y)
        expect(Math.abs(art.x + art.width / 2 - width / 2)).toBeLessThanOrEqual(1)
        expect(Math.abs(input.x + input.width / 2 - width / 2)).toBeLessThanOrEqual(1)
        expect(input.width).toBeLessThanOrEqual(401)
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      )
    })
  }
})

test("M12: direct register mode, poster controls, localized form and theme survive a reload", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/auth?mode=register")
  const auth = page.getByTestId("auth-page")
  const password = auth.getByTestId("auth-password")
  const guest = auth.getByTestId("auth-guest")
  const reveal = auth.getByTestId("emblem-reveal")
  await expect(auth.getByTestId("auth-username")).toHaveAttribute("autocomplete", "username")
  await expect(password).toHaveAttribute("type", "password")
  await expect(password).toHaveAttribute("autocomplete", "new-password")
  await expect(auth.getByTestId("auth-nickname")).toBeVisible()
  await expect(auth.getByTestId("auth-nickname")).toHaveJSProperty("required", false)
  await expect(auth.getByTestId("auth-claim")).toBeHidden()
  await expect(guest).toHaveText(zhCN.auth.guest)
  await expect(auth.getByRole("heading", { level: 1 })).toHaveText(zhCN.auth.registerTitle)
  const toggle = auth.getByTestId("auth-password-toggle")
  await expect(toggle).toHaveAccessibleName(zhCN.auth.showPassword)
  await toggle.click()
  await expect(password).toHaveAttribute("type", "text")
  await expect(toggle).toHaveAccessibleName(zhCN.auth.hidePassword)
  await toggle.click()
  await expect(password).toHaveAttribute("type", "password")
  await expect(auth.getByTestId("emblem-scan-hint")).toBeVisible()
  await expect(auth.getByTestId("emblem-scan-hint")).toHaveText(zhCN.brand.scan)
  await expect(reveal).toHaveAccessibleName(zhCN.brand.reveal)
  await reveal.press("Enter")
  await expect(reveal).toHaveAttribute("aria-pressed", "true")

  const dayColor = await guest.evaluate((el) => getComputedStyle(el).color)
  await auth.getByTestId("lang-option-en").click()
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
  await expect(guest).toHaveText(en.auth.guest)
  await expect(reveal).toHaveAccessibleName(en.brand.back)
  await auth.getByTestId("theme-toggle").click()
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  await expect(guest).not.toHaveCSS("color", dayColor)

  await page.setViewportSize({ width: 390, height: 844 })
  await page.reload()
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  await expect(guest).toHaveText(en.auth.guest)
  await expect(auth.getByTestId("auth-badge")).toBeInViewport()
  await auth.getByTestId("auth-mode-login").click()
  await expect(password).toHaveAttribute("autocomplete", "current-password")
  await expect(auth.getByTestId("auth-nickname")).toBeHidden()
  await expect(auth.getByTestId("auth-submit")).toHaveAccessibleName(en.auth.signIn)
  await expect(auth.getByRole("heading", { level: 1 })).toHaveText(en.auth.loginTitle)
  await auth.getByTestId("auth-mode-register").click()
  await expect(password).toHaveAttribute("autocomplete", "new-password")
  await expect(auth.getByTestId("auth-nickname")).toBeVisible()
})

test("M12: back and guest exits preserve local destinations and reject external or recursive ones", async ({
  page,
}) => {
  // A regression must fail the test *without* ever fetching the reserved external host.
  let externalRequests = 0
  await page.route(
    (url) => url.hostname === "outside.invalid",
    (route) => {
      externalRequests++
      return route.abort()
    },
  )
  for (const [next, control, destination] of [
    [undefined, "auth-back", "/"],
    ["/#my-trips", "auth-guest", "/#my-trips"],
    ["//outside.invalid/", "auth-guest", "/"],
    ["https://outside.invalid/", "auth-back", "/"],
    ["/auth?mode=register", "auth-guest", "/"],
  ] as const) {
    await test.step(`${control}: ${next ?? "no next"}`, async () => {
      await page.goto(next ? `/auth?${new URLSearchParams({ next })}` : "/auth")
      await page.getByTestId(control).click()
      await expect(page).toHaveURL(destination)
      await expect(page.getByTestId("home-sign-in")).toBeVisible()
    })
  }
  expect(externalRequests).toBe(0)
})
