import { HocuspocusProvider, HocuspocusProviderWebsocket } from "@hocuspocus/provider"
import { expect, type Locator, type Page, test } from "@playwright/test"
import * as Y from "yjs"
import { en } from "../src/locales/en"
import { zhCN } from "../src/locales/zh-CN"
import { openServerTrip } from "./tripSetup"

test.use({ viewport: { width: 1440, height: 1400 }, reducedMotion: "reduce" })

const cards = (page: Page) => page.getByTestId("itinerary-list").getByTestId("stop-card")
const card = (page: Page, id: string) =>
  page.getByTestId("itinerary-list").locator(`[data-testid="stop-card"][data-stop-id="${id}"]`)
const section = (page: Page, id: string) =>
  page.locator(`[data-testid="day-section"][data-day-id="${id}"]`)

async function order(page: Page) {
  return cards(page).evaluateAll((nodes) =>
    nodes.map((node) => ({
      id: node.getAttribute("data-stop-id"),
      day: node.getAttribute("data-day-id"),
    })),
  )
}

async function synced(page: Page) {
  await expect(page.getByTestId("sync-status")).toHaveAttribute("data-state", "synced")
}

async function shareLink(page: Page, permission: "edit" | "view" = "edit") {
  await page.getByTestId("share-button").click()
  await page.getByTestId(`share-${permission}`).click()
  const url = await page.getByTestId("share-link").inputValue()
  await expect(page.getByTestId("link-qr")).toBeVisible()
  await page.getByTestId("dialog-close").click()
  return url
}

async function dragToDay(page: Page, id: string, dayId: string) {
  const source = card(page, id)
  await source.hover()
  const handle = await source.getByTestId("stop-card-handle").boundingBox()
  const target = await section(page, dayId).getByTestId("day-section-header").boundingBox()
  if (!handle || !target) throw new Error("Missing drag target")
  await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2)
  await page.mouse.down()
  await page.mouse.move(handle.x + handle.width / 2, handle.y + 12, { steps: 4 })
  await page.mouse.move(target.x + target.width / 2, target.y + target.height / 2, { steps: 15 })
  await page.mouse.up()
  await expect(card(page, id)).toHaveAttribute("data-day-id", dayId)
}

async function moveDown(page: Page, source: Locator) {
  const handle = source.getByTestId("stop-card-handle")
  await handle.focus()
  await page.keyboard.press("Space")
  await expect(handle).toHaveAttribute("aria-pressed", "true")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Space")
  await expect(handle).not.toHaveAttribute("aria-pressed", "true")
}

test("M5: 编辑邀请、2秒同步、双向排序、在场和服务端元数据", async ({ page, browser }) => {
  const id = await openServerTrip(page, "M5 shared trip")
  await synced(page)
  await page.getByTestId("dev-add-samples").click()
  await expect(cards(page)).toHaveCount(6)
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"])
  await page.getByTestId("share-button").click()
  const url = await page.getByTestId("share-link").inputValue()
  await page.getByTestId("copy-link").click()
  await expect(page.getByTestId("copy-link")).toHaveText(zhCN.share.copied)
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(url)
  await page.getByTestId("dialog-close").click()

  const context = await browser.newContext({
    viewport: { width: 1440, height: 1400 },
    reducedMotion: "reduce",
  })
  try {
    const peer = await context.newPage()
    await peer.goto(url)
    await expect(peer).toHaveURL(new RegExp(`/trip/${id}$`))
    await synced(peer)
    await expect(cards(peer)).toHaveCount(6)
    expect(await order(peer)).toEqual(await order(page))
    const me = await (await peer.request.get("/api/me")).json()
    await expect(page.getByTestId(`avatar-${me.id}`)).toBeVisible()

    await peer.getByTestId("share-button").click()
    await expect(peer.getByTestId("reset-links")).toHaveCount(0)
    await peer.getByTestId("share-nickname").fill("River")
    await peer.getByTestId("save-nickname").click()
    await expect(peer.getByTestId("save-nickname")).toBeDisabled()
    await peer.getByTestId("dialog-close").click()
    await expect(page.getByTestId(`avatar-${me.id}`)).toHaveAttribute("aria-label", "River")

    const first = (await order(peer))[0].id
    if (!first) throw new Error("Missing first place")
    await card(peer, first).getByTestId("stop-card-body").click()
    await expect(card(page, first).getByTestId("stop-card-peer")).toBeVisible()
    await expect(
      page.locator(`[data-testid="map-marker"][data-marker-id="${first}"]`),
    ).toHaveAttribute("data-peer", "true")

    const handle = card(peer, first).getByTestId("stop-card-handle")
    await handle.focus()
    await peer.keyboard.press("Space")
    await expect(handle).toHaveAttribute("aria-pressed", "true")
    await expect(card(page, first)).toHaveCSS("opacity", "0.5")
    await peer.keyboard.press("ArrowDown")
    await peer.keyboard.press("Space")
    await expect.poll(() => order(page)).toEqual(await order(peer))
    await expect(card(page, first)).toHaveCSS("opacity", "1")

    // Remote additions synchronize content, not the other reader's camera or scroll position.
    const peerCamera = await peer.evaluate(() => window.__raMap?.center)
    const peerScroll = await peer.getByTestId("panel-scroll").evaluate((node) => node.scrollTop)
    // A new edit after both peers are connected must arrive within the milestone's 2 seconds.
    await page.getByTestId("search-input").fill("文殊院")
    await expect(page.getByTestId("search-result").first()).toBeVisible()
    await page.getByTestId("search-input").press("Enter")
    await expect(cards(peer)).toHaveCount(7, { timeout: 2000 })
    await peer.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    )
    expect(await peer.evaluate(() => window.__raMap?.center)).toEqual(peerCamera)
    expect(await peer.getByTestId("panel-scroll").evaluate((node) => node.scrollTop)).toBe(
      peerScroll,
    )
    await page.getByTestId("panel-title").click()
    await page.getByTestId("panel-title-input").fill("Shared weekend")
    await page.getByTestId("panel-title-input").press("Enter")
    await expect(peer.getByTestId("panel-title")).toHaveText("Shared weekend")
    await expect
      .poll(async () => {
        const trips = await (await page.request.get("/api/trips")).json()
        return trips.find((trip: { id: string }) => trip.id === id)
      })
      .toMatchObject({ title: "Shared weekend", dayCount: 1, stopCount: 7 })
    await peer.close()
    await expect(page.getByTestId(`avatar-${me.id}`)).toHaveCount(0)
  } finally {
    await context.close()
  }
})

test("M5: 两端并发把同一地方拖到不同天，重连收敛且不重复", async ({ page, browser }) => {
  await openServerTrip(page, "M5 concurrent moves")
  await synced(page)
  await page.getByTestId("dev-add-samples").click()
  await page.getByTestId("add-day").click()
  await page.getByTestId("add-day").click()
  const days = await page
    .getByTestId("day-section")
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("data-day-id")))
  const first = (await order(page))[0].id
  if (!first || !days[1] || !days[2]) throw new Error("Missing test trip")
  const url = await shareLink(page)
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1400 },
    reducedMotion: "reduce",
  })
  try {
    const peer = await context.newPage()
    await peer.goto(url)
    await synced(peer)
    await expect(peer.getByTestId("day-section")).toHaveCount(3)
    // Partition makes the two writes causally concurrent, regardless of machine speed.
    await Promise.all([page.context().setOffline(true), context.setOffline(true)])
    await expect(page.getByTestId("sync-status")).toHaveAttribute("data-state", "offline")
    await expect(peer.getByTestId("sync-status")).toHaveAttribute("data-state", "offline")
    await Promise.all([dragToDay(page, first, days[1]), dragToDay(peer, first, days[2])])
    await Promise.all([page.context().setOffline(false), context.setOffline(false)])
    await Promise.all([synced(page), synced(peer)])
    await expect
      .poll(async () => JSON.stringify(await order(page)) === JSON.stringify(await order(peer)))
      .toBe(true)
    await expect(cards(page)).toHaveCount(6)
    await expect(cards(peer)).toHaveCount(6)
    await expect(card(page, first)).toHaveCount(1)
    expect([days[1], days[2]]).toContain(await card(page, first).getAttribute("data-day-id"))
    await peer.reload()
    await synced(peer)
    expect(await order(peer)).toEqual(await order(page))
  } finally {
    await page.context().setOffline(false)
    await context.close()
  }
})

test("M5: 离线修改名称与备注，两处修改重连后合并且远端操作不进本地撤销", async ({
  page,
  browser,
}) => {
  await openServerTrip(page, "M5 offline edits")
  await synced(page)
  await page.getByTestId("dev-add-samples").click()
  const url = await shareLink(page)
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1400 },
    reducedMotion: "reduce",
  })
  try {
    const peer = await context.newPage()
    await peer.goto(url)
    await synced(peer)
    await expect(cards(peer)).toHaveCount(6)
    await expect(peer.getByTestId("undo")).toBeDisabled()
    const first = (await order(peer))[0].id
    if (!first) throw new Error("Missing place")
    await context.setOffline(true)
    await expect(peer.getByTestId("sync-status")).toHaveAttribute("data-state", "offline")
    await card(peer, first).hover()
    await card(peer, first).getByTestId("stop-card-more").click()
    await peer.getByTestId("stop-menu-rename").click()
    await peer.getByTestId("stop-name-input").fill("Offline renamed place")
    await peer.getByTestId("stop-name-input").press("Enter")
    await card(peer, first).getByTestId("stop-card-body").click()
    await card(peer, first).getByTestId("stop-card-note").fill("Offline parking note")
    await card(peer, first).getByTestId("stop-card-note").blur()
    await expect(card(page, first).getByTestId("stop-card-body")).not.toHaveText(
      "Offline renamed place",
    )
    await context.setOffline(false)
    await synced(peer)
    await expect(card(page, first).getByTestId("stop-card-body")).toHaveText(
      "Offline renamed place",
    )
    await card(page, first).getByTestId("stop-card-body").click()
    await expect(card(page, first).getByTestId("stop-card-note")).toHaveValue(
      "Offline parking note",
    )
    await page.getByTestId("add-day").click()
    await expect(peer.getByTestId("day-section")).toHaveCount(2)
    // Undo is scoped to the local user: peer's undo must not delete A's new day.
    await peer.getByTestId("undo").click()
    await expect(peer.getByTestId("day-section")).toHaveCount(2)
    await expect(card(page, first).getByTestId("stop-card-note")).toHaveValue("")
  } finally {
    await context.close()
  }
})

test("M5: 只读邀请隐藏所有编辑入口，升级编辑链接后不被旧权限缓存限制", async ({
  page,
  browser,
}) => {
  const id = await openServerTrip(page, "M5 view only")
  await synced(page)
  await page.getByTestId("dev-add-samples").click()
  const viewUrl = await shareLink(page, "view")
  const editUrl = await shareLink(page)
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1400 },
    reducedMotion: "reduce",
  })
  try {
    const viewer = await context.newPage()
    await viewer.goto(viewUrl)
    await synced(viewer)
    await expect(cards(viewer)).toHaveCount(6)
    await expect(viewer.getByTestId("itinerary-list")).toHaveAttribute("data-readonly", "true")
    for (const testId of [
      "search-input",
      "stop-card-handle",
      "stop-card-more",
      "add-day",
      "undo",
      "dev-add-samples",
      "share-button",
      "optimize-button",
    ]) {
      await expect(viewer.getByTestId(testId)).toHaveCount(0)
    }
    // M9 is personal viewing/navigation, not an edit permission. No editing menu items leak.
    await viewer.getByTestId("day-section-more").first().click()
    await expect(viewer.getByTestId("day-menu-go")).toBeVisible()
    await expect(viewer.getByRole("menuitem")).toHaveCount(1)
    for (const testId of ["day-menu-rename", "day-menu-delete", "day-menu-optimize"])
      await expect(viewer.getByTestId(testId)).toHaveCount(0)
    await viewer.keyboard.press("Escape")
    await cards(viewer).first().getByTestId("stop-card-body").click()
    await expect(viewer.getByTestId("stop-card-note")).toHaveCount(0)
    const response = await viewer.request.patch(`/api/trips/${id}`, {
      data: { title: "Forbidden title" },
    })
    expect(response.status()).toBe(403)
    // Bypass the UI with a real authenticated provider: the WebSocket server must reject it too.
    const { token } = await (await viewer.request.get(`/api/trips/${id}/ws-token`)).json()
    const doc = new Y.Doc()
    const socket = new HocuspocusProviderWebsocket({
      url: new URL("/collab", viewer.url()).href.replace(/^http/, "ws"),
      autoConnect: false,
      maxAttempts: 1,
    })
    const client = new HocuspocusProvider({
      name: `trip:${id}`,
      document: doc,
      websocketProvider: socket,
      token,
      // A rejected probe must not keep retrying the deliberately forbidden local update.
      onClose: () => socket.disconnect(),
    })
    try {
      client.attach()
      await socket.connect()
      await expect.poll(() => client.synced).toBe(true)
      expect(client.authorizedScope).toBe("readonly")
      doc
        .getMap<Y.Map<unknown>>("stops")
        .values()
        .next()
        .value?.set("name", "Rejected viewer write")
      await expect.poll(() => socket.status).toBe("disconnected")
      await expect(cards(page).first().getByTestId("stop-card-body")).not.toHaveText(
        "Rejected viewer write",
      )
      await viewer.reload()
      await synced(viewer)
      await expect(cards(viewer).first().getByTestId("stop-card-body")).not.toHaveText(
        "Rejected viewer write",
      )
    } finally {
      client.destroy()
      socket.destroy()
      doc.destroy()
    }
    await viewer.setViewportSize({ width: 390, height: 844 })
    await expect(viewer.getByTestId("drawer-summary-day").getByRole("button")).toHaveCount(0)
    await viewer.getByTestId("mobile-more-menu").click()
    await expect(viewer.getByTestId("menu-share")).toHaveCount(0)
    await viewer.keyboard.press("Escape")
    await viewer.setViewportSize({ width: 1440, height: 1400 })
    await viewer.goto(editUrl)
    await synced(viewer)
    await expect(viewer.getByTestId("add-day")).toBeVisible()
    await moveDown(viewer, cards(viewer).first())
    await expect.poll(() => order(page)).toEqual(await order(viewer))
  } finally {
    await context.close()
  }
})

for (const locale of ["zh-CN", "en"] as const) {
  test(`M5: ${locale} 分享权限、重置链接、手机身份转移及一次性校验`, async ({ page, browser }) => {
    const copy = locale === "en" ? en : zhCN
    await page.addInitScript((language) => {
      localStorage.setItem("ra.lang", language)
      localStorage.setItem("ra.theme", "dark")
    }, locale)
    const id = await openServerTrip(page, "M5 link management")
    await synced(page)
    await page.getByTestId("dev-add-samples").click()
    const oldUrl = await shareLink(page)
    await page.getByTestId("share-button").click()
    await page.getByTestId("share-view").click()
    const viewUrl = await page.getByTestId("share-link").inputValue()
    expect(viewUrl).not.toBe(oldUrl)
    await page.getByTestId("reset-links").click()
    await expect(page.getByTestId("reset-links-dialog")).toContainText(copy.share.resetWarning)
    await page.getByTestId("reset-links-confirm").click()
    await expect(page.getByTestId("reset-links-dialog")).toBeHidden()
    await expect(page.getByTestId("share-link")).not.toHaveValue(viewUrl)
    await page.getByTestId("dialog-close").click()
    const phone = await browser.newContext({
      viewport: { width: 390, height: 844 },
      locale,
      colorScheme: "dark",
      reducedMotion: "reduce",
    })
    try {
      const receiver = await phone.newPage()
      await receiver.goto(oldUrl)
      await expect(receiver.getByTestId("link-entry-error")).toHaveText(copy.share.joinFailed)
      await expect(receiver.getByRole("alert")).toHaveText(copy.errors.INVITE_INVALID)
      await receiver.goto(viewUrl)
      await expect(receiver.getByTestId("link-entry-error")).toBeVisible()
      await page.getByTestId("panel-back").click()
      await page.getByTestId("home-continue-on-phone").click()
      await expect(page.getByTestId("transfer-dialog")).toContainText(copy.share.transferWarning)
      const transferUrl = await page.getByTestId("share-link").inputValue()
      await expect(page.getByTestId("link-qr")).toBeVisible()
      const owner = await (await page.request.get("/api/me")).json()
      let transferCalls = 0
      receiver.on("request", (request) => {
        if (request.url().includes("/api/auth/transfer/")) transferCalls++
      })
      await receiver.goto(transferUrl)
      await expect(receiver).toHaveURL(/\/$/)
      await expect(receiver.getByTestId("trip-card")).toHaveCount(1)
      expect(await (await receiver.request.get("/api/me")).json()).toEqual(owner)
      expect(transferCalls).toBe(1)
      await receiver.getByTestId("trip-card-open").click()
      await expect(receiver).toHaveURL(new RegExp(`/trip/${id}$`))
      await expect(cards(receiver)).toHaveCount(6)
      await receiver.getByTestId("mobile-more-menu").click()
      await receiver.getByTestId("menu-share").click()
      await expect(receiver.getByTestId("share-dialog")).toBeVisible()
      await expect(receiver.getByTestId("link-qr")).toBeVisible()
      expect(
        await receiver.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      ).toBe(true)
      await receiver.goto(transferUrl)
      await expect(receiver.getByTestId("link-entry-error")).toHaveText(copy.share.transferFailed)
      await expect(receiver.getByRole("alert")).toHaveText(copy.errors.TRANSFER_INVALID)
    } finally {
      await phone.close()
    }
  })
}

test("M5: 带未上传编辑缓存的成员改为只读后只显示服务端内容", async ({ page, browser }) => {
  const id = await openServerTrip(page, "M5 viewer cache isolation")
  await synced(page)
  await page.getByTestId("dev-add-samples").click()
  const editUrl = await shareLink(page)
  const viewUrl = await shareLink(page, "view")
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1400 },
    reducedMotion: "reduce",
  })
  try {
    const editor = await context.newPage()
    await editor.goto(editUrl)
    await synced(editor)
    await expect(cards(editor)).toHaveCount(6)
    const original = await cards(editor).first().getByTestId("stop-card-body").textContent()
    await context.setOffline(true)
    await expect(editor.getByTestId("sync-status")).toHaveAttribute("data-state", "offline")
    await cards(editor).first().hover()
    await cards(editor).first().getByTestId("stop-card-more").click()
    await editor.getByTestId("stop-menu-rename").click()
    await editor.getByTestId("stop-name-input").fill("Unsent editor cache")
    await editor.getByTestId("stop-name-input").press("Enter")
    await editor.evaluate(async (name) => {
      const db = await new Promise<IDBDatabase>((resolve, reject) => {
        const request = indexedDB.open(name)
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error)
      })
      await new Promise<void>((resolve, reject) => {
        const transaction = db.transaction("updates", "readonly")
        transaction.objectStore("updates").count()
        transaction.oncomplete = () => resolve()
        transaction.onerror = () => reject(transaction.error)
      })
      db.close()
    }, `ra-trip-${id}`)
    await editor.close()
    await context.setOffline(false)
    expect((await context.request.post(`/api/trips/${id}/leave`)).ok()).toBe(true)
    const viewer = await context.newPage()
    await viewer.goto(viewUrl)
    await expect(cards(viewer).first().getByTestId("stop-card-body")).toHaveText(original ?? "")
    await synced(viewer)
    await expect(viewer.getByTestId("itinerary-list")).toHaveAttribute("data-readonly", "true")
  } finally {
    await context.close()
  }
})

test("M5: owner 删除行程后在线协作者立即失去访问权限", async ({ page, browser }) => {
  const id = await openServerTrip(page, "M5 live revocation")
  await synced(page)
  const editUrl = await shareLink(page)
  const context = await browser.newContext({ reducedMotion: "reduce" })
  try {
    const peer = await context.newPage()
    await peer.goto(editUrl)
    await synced(peer)
    expect((await page.request.delete(`/api/trips/${id}`)).ok()).toBe(true)
    await expect(peer.getByTestId("trip-not-found")).toBeVisible()
    await expect(peer.getByTestId("add-day")).toHaveCount(0)
    await expect(page.getByTestId("trip-not-found")).toBeVisible()
  } finally {
    await context.close()
  }
})

test("M5: 复制链接失败可手动复制，身份转移过期后明确重新生成", async ({ page }) => {
  await openServerTrip(page, "M5 link fallbacks")
  await synced(page)
  await page.evaluate(() => {
    Object.defineProperty(navigator.clipboard, "writeText", {
      value: () => Promise.reject(new Error("Denied")),
    })
  })
  await page.getByTestId("share-button").click()
  await page.getByTestId("copy-link").click()
  await expect(page.getByTestId("share-link")).toBeFocused()
  await expect(page.getByTestId("copy-link")).toHaveText(zhCN.share.copyLink)
  await expect(page.locator("[data-sonner-toast]").last()).toContainText(zhCN.share.copyFailed)
  await page.getByTestId("dialog-close").click()
  await page.route("**/api/me/transfer", async (route) => {
    const response = await route.fetch()
    const result = await response.json()
    await route.fulfill({ json: { ...result, expiresAt: Date.now() - 1 } })
  })
  await page.getByTestId("more-menu-trigger").click()
  await page.getByTestId("menu-continue-on-phone").click()
  await expect(page.getByTestId("transfer-status")).toHaveText(zhCN.share.transferExpired)
  await expect(page.getByTestId("share-link")).toHaveCount(0)
  await expect(page.getByTestId("transfer-refresh")).toBeVisible()
})
