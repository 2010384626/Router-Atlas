import { randomUUID } from "node:crypto"
import { expect, type Page, test } from "@playwright/test"
import type { Me, TripListItem } from "@route-atlas/core"
import { mockPlaces, mockRegions } from "@route-atlas/core/fixtures/places"
import { en } from "../src/locales/en"
import { openServerTrip } from "./tripSetup"

test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })

async function identity(page: Page): Promise<Me> {
  const response = await page.request.get("/api/me")
  expect(response.ok()).toBe(true)
  return response.json()
}

async function expectAuthFrom(page: Page, next: string) {
  await expect(page).toHaveURL(
    (url) => url.pathname === "/auth" && url.searchParams.get("next") === next,
  )
  await expect(page.getByTestId("auth-page")).toBeVisible()
}

async function submitCredentials(page: Page, username: string, password: string) {
  await page.getByTestId("auth-username").fill(username)
  await page.getByTestId("auth-password").fill(password)
  await page.getByTestId("auth-submit").click()
}

function tripCard(page: Page, id: string) {
  return page.locator(`[data-testid="trip-card"][data-trip-id="${id}"]`)
}

async function expectTrips(page: Page, trips: { id: string; title: string }[]) {
  await expect(page.getByTestId("trip-grid")).toBeVisible()
  await expect(page.getByTestId("trip-card")).toHaveCount(trips.length)
  for (const { id, title } of trips)
    await expect(tripCard(page, id).getByRole("heading")).toHaveText(title)
}

test("M12: guests create and edit directly, and both editor exits return without changing identity", async ({
  page,
}) => {
  await page.goto("/")
  await page.getByTestId("new-trip-empty").click()
  await page.getByTestId("new-trip-city").fill(mockRegions[0].name)
  await page.getByTestId("city-result").first().click()
  await page.getByTestId("new-trip-submit").click()
  await expect(page).toHaveURL(/\/trip\/[\w-]{12}$/)
  const path = new URL(page.url()).pathname
  const guest = await identity(page)
  expect(guest).toMatchObject({ isGuest: true, username: null })
  await page.getByTestId("add-day").click()
  await page.getByTestId("trip-sign-in").click()
  await expectAuthFrom(page, path)
  await page.getByTestId("auth-back").click()
  await expect(page).toHaveURL(path)
  await expect(page.getByTestId("day-section")).toHaveCount(2)

  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByTestId("mobile-more-menu").click()
  await page.getByTestId("trip-sign-in").click()
  await expectAuthFrom(page, path)
  await page.getByTestId("auth-guest").click()
  await expect(page).toHaveURL(path)
  await expect(page.getByTestId("day-section")).toHaveCount(2)
  await expect(page.getByTestId("add-day")).toBeEnabled()
  expect(await identity(page)).toMatchObject({ id: guest.id, isGuest: true, username: null })
})

// Four credential submissions total: register, wrong password, sign in on device B, sign back in
// on device A. Both contexts use the same real server/IP limiter; no auth responses are mocked.
test("M12: registration, guest ownership merge, unsent editor note, logout and cross-device sign-in", async ({
  page,
  browser,
  baseURL,
}) => {
  test.setTimeout(75_000)
  const username = `m12_${randomUUID().slice(0, 12)}`
  const password = `pw-${randomUUID()}`
  const nickname = "Cedar"
  const note = "Meet by the west entrance at 09:10"
  const originalTitle = "Original account trip"
  const claimedTitle = "Second device draft"

  const original = await test.step("register from home, upgrading the guest in place", async () => {
    const id = await openServerTrip(page, originalTitle, { days: [[mockPlaces[0]]] })
    await expect(page.getByTestId("sync-status")).toHaveAttribute("data-state", "synced")
    const guest = await identity(page)
    expect(guest).toMatchObject({ isGuest: true, username: null })
    await page.getByTestId("share-button").click()
    await page.getByTestId("share-view").click()
    const viewUrl = await page.getByTestId("share-link").inputValue()
    await page.getByTestId("dialog-close").click()
    await page.getByTestId("panel-back").click()
    await page.getByTestId("home-sign-in").click()
    await expectAuthFrom(page, "/")
    await page.getByTestId("auth-mode-register").click()
    await expect(page.getByTestId("auth-claim")).toContainText(/\b1\b/)
    await page.getByTestId("auth-nickname").fill(nickname)
    await submitCredentials(page, username, password)
    await expect(page).toHaveURL("/")
    await expect(page.getByTestId("account-menu-trigger")).toBeVisible()
    await expectTrips(page, [{ id, title: originalTitle }])
    expect(await identity(page)).toMatchObject({ id: guest.id, isGuest: false, username, nickname })
    return { id, title: originalTitle, viewUrl, userId: guest.id }
  })

  const context = await browser.newContext({
    baseURL,
    locale: "en-US",
    colorScheme: "dark",
    reducedMotion: "reduce",
  })
  try {
    const other = await context.newPage()
    await test.step("a distinct guest needs an invitation and receives only its view permission", async () => {
      await other.goto(`/trip/${original.id}`)
      await expect(other.getByTestId("trip-not-found")).toBeVisible()
      await other.goto(original.viewUrl)
      await expect(other.getByTestId("itinerary-list")).toHaveAttribute("data-readonly", "true")
      await expect(other.getByTestId("add-day")).toBeHidden()
      await expect(other.getByTestId("stop-card-body")).toHaveText(mockPlaces[0].name)
    })
    const guest = await identity(other)
    expect(guest.id).not.toBe(original.userId)
    expect(guest).toMatchObject({ isGuest: true, username: null })

    let canSync = false
    let heldSocket = false
    // Disconnect just this editor's collaboration transport; login and the rest of HTTP stay live.
    // Its new place and note cannot have come from the server when the editor is remounted.
    await other.routeWebSocket(
      (url) => url.pathname === "/collab",
      (socket) => {
        if (canSync) socket.connectToServer()
        else heldSocket = true
      },
    )
    const claimedId =
      await test.step("leave directly from a fresh note with the entire new place still local", async () => {
        const id = await openServerTrip(other, claimedTitle)
        await expect.poll(() => heldSocket).toBe(true)
        const search = other.getByTestId("search-input")
        await search.fill(mockPlaces[1].name)
        await expect(other.getByTestId("search-result").first()).toBeVisible()
        await search.press("Enter")
        await expect(other.getByTestId("stop-card-body")).toHaveText(mockPlaces[1].name)
        await other.getByTestId("stop-card-body").click()
        await other.getByTestId("stop-card-note").fill(note)
        // No explicit blur, debounce wait, or wait for sync before leaving.
        await other.getByTestId("trip-sign-in").click()
        await expectAuthFrom(other, `/trip/${id}`)
        await other.reload() // An in-memory editor cache cannot make the round trip pass.
        // The other membership is view-only: the claim count is one owned trip, not two memberships.
        await expect(other.getByTestId("auth-claim")).toContainText(/\b1\b/)
        return id
      })

    await test.step("a failed login preserves the guest; a successful one restores and syncs the draft", async () => {
      await submitCredentials(other, username, "incorrect-password")
      await expect(other.getByTestId("auth-error")).toHaveText(en.errors.INVALID_CREDENTIALS)
      await expectAuthFrom(other, `/trip/${claimedId}`)
      expect(await identity(other)).toMatchObject({ id: guest.id, isGuest: true })
      canSync = true
      await submitCredentials(other, username.toUpperCase(), password)
      await expect(other).toHaveURL(`/trip/${claimedId}`)
      await expect(other.getByTestId("stop-card-body")).toHaveText(mockPlaces[1].name)
      await other.getByTestId("stop-card-body").click()
      await expect(other.getByTestId("stop-card-note")).toHaveValue(note)
      await expect(other.getByTestId("sync-status")).toHaveAttribute("data-state", "synced")
      expect(await identity(other)).toMatchObject({ id: original.userId, isGuest: false, username })
    })

    const trips = [original, { id: claimedId, title: claimedTitle }]
    await test.step("both lists include both originals and a viewer membership never downgrades an owner", async () => {
      await other.getByTestId("panel-back").click()
      await expectTrips(other, trips)
      const list: TripListItem[] = await (await other.request.get("/api/trips")).json()
      expect(Object.fromEntries(list.map((t) => [t.id, t.role]))).toEqual({
        [original.id]: "owner",
        [claimedId]: "owner",
      })
      await tripCard(other, original.id).getByTestId("trip-card-open").click()
      await expect(other.getByTestId("stop-card-body")).toHaveText(mockPlaces[0].name)
      await expect(other.getByTestId("add-day")).toBeEnabled()
      await page.reload()
      await expectTrips(page, trips)
    })

    await test.step("logout isolates the old local cache; signing back in restores cloud content", async () => {
      await page.getByTestId("account-menu-trigger").click()
      await page.getByTestId("account-edit-nickname").click()
      const dialog = page.getByTestId("account-nickname-dialog")
      const newNickname = `${nickname}-2`
      await expect(dialog.getByTestId("share-nickname")).toHaveValue(nickname)
      await dialog.getByTestId("share-nickname").fill(newNickname)
      await dialog.getByTestId("save-nickname").click()
      await expect(dialog).toBeHidden()
      await page.getByTestId("account-menu-trigger").click()
      await page.getByTestId("account-sign-out").click()
      await expect(page.getByTestId("home-sign-in")).toBeVisible()
      await expectTrips(page, [])
      const afterLogout = await identity(page)
      expect(afterLogout).toMatchObject({ isGuest: true, username: null })
      expect(afterLogout.id).not.toBe(original.userId)
      await page.goto(`/trip/${original.id}`)
      await expect(page.getByTestId("trip-not-found")).toBeVisible()
      // Invalid next must also fall back on *successful authentication*, not only on guest exits.
      await page.route(
        (url) => url.hostname === "outside.invalid",
        (route) => route.abort(),
      )
      await page.goto(
        `/auth?${new URLSearchParams({ mode: "login", next: "https://outside.invalid/" })}`,
      )
      await submitCredentials(page, username, password)
      await expect(page).toHaveURL("/")
      expect(await identity(page)).toMatchObject({
        id: original.userId,
        username,
        nickname: newNickname,
      })
      await expectTrips(page, trips)
      // A never opened B's draft on this device: the exact note has to arrive from the server.
      await tripCard(page, claimedId).getByTestId("trip-card-open").click()
      await expect(page.getByTestId("stop-card-body")).toHaveText(mockPlaces[1].name)
      await page.getByTestId("stop-card-body").click()
      await expect(page.getByTestId("stop-card-note")).toHaveValue(note)
    })
  } finally {
    await context.close()
  }
})
