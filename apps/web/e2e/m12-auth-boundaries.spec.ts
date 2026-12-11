import { randomUUID } from "node:crypto"
import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import { openServerTrip } from "./tripSetup"

test.use({ reducedMotion: "reduce" })

test("M12: phone account menu transfers the account; logout closes private views in sibling tabs only", async ({
  page,
  context,
  browser,
  baseURL,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const username = `test_${randomUUID().slice(0, 12)}`
  const account = await page.request.post("/api/auth/register", {
    data: { username, password: randomUUID() },
  })
  expect(account.status()).toBe(201)
  const id = await openServerTrip(page, "Shared across devices")
  const sibling = await context.newPage()
  const device = await browser.newContext({ baseURL, reducedMotion: "reduce" })
  try {
    await sibling.goto(`/trip/${id}`)
    await sibling.getByTestId("share-button").click()
    await expect(sibling.getByTestId("share-link")).toBeVisible()
    const menu = page.getByTestId("account-menu-trigger")
    await menu.click()
    await page.getByTestId("lang-option-en").click()
    await expect(page.locator("html")).toHaveAttribute("lang", "en")
    await page.getByTestId("theme-option-dark").click()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
    await page.getByTestId("menu-continue-on-phone").click()
    const transfer = page.getByTestId("transfer-dialog")
    await expect(transfer.getByTestId("link-qr")).toBeVisible()
    const phone = await device.newPage()
    await phone.goto(await transfer.getByTestId("share-link").inputValue())
    await expect(phone.getByTestId("account-menu-trigger")).toBeVisible()
    await expect(phone.getByTestId("trip-card")).toHaveAttribute("data-trip-id", id)
    await transfer.getByTestId("dialog-close").click()
    await menu.click()
    await page.getByTestId("account-sign-out").click()
    await expect(page).toHaveURL("/")
    await expect(page.getByTestId("trip-card")).toHaveCount(0)
    // No reload: this tab used to hold both a live editor and its invitation links.
    await expect(sibling.getByTestId("trip-not-found")).toBeVisible()
    await expect(sibling.getByTestId("share-dialog")).toBeHidden()
    await expect(sibling.getByTestId("itinerary-list")).toBeHidden()
    await phone.reload()
    await expect(phone.getByTestId("trip-card")).toHaveAttribute("data-trip-id", id)
  } finally {
    await device.close()
    await sibling.close()
  }
})

for (const compact of [false, true]) {
  test(`M12: ${compact ? "phone" : "desktop"} registration validation is accessible without sending credentials`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize(compact ? { width: 390, height: 844 } : { width: 1440, height: 900 })
    await page.emulateMedia({ colorScheme: compact ? "dark" : "light" })
    let authRequests = 0
    page.on("request", (request) => {
      if (/\/api\/auth\/(?:register|login)$/.test(request.url())) authRequests++
    })
    await page.goto("/auth?mode=register")
    if (compact) await page.getByTestId("lang-option-en").click()
    const username = page.getByTestId("auth-username")
    const password = page.getByTestId("auth-password")
    await page.getByTestId("auth-submit").click()
    await expect(username).toBeFocused()
    await expect(username).toHaveAttribute("aria-invalid", "true")
    await username.fill("trip_guest")
    await page.getByTestId("auth-submit").press("Enter")
    await expect(password).toBeFocused()
    await expect(password).toHaveAttribute("aria-invalid", "true")
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze()
    expect(
      result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) })),
    ).toEqual([])
    expect(authRequests).toBe(0)
    await username.fill("")
    await page.getByTestId("auth-mode-login").click()
    const screenshot = testInfo.outputPath("auth-layout.png")
    await page.screenshot({ path: screenshot })
    await testInfo.attach("auth-layout", { path: screenshot, contentType: "image/png" })
  })
}
