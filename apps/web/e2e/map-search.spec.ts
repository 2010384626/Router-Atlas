import { expect, type Page, test } from "@playwright/test"
import type {} from "../src/features/map/adapters/types"
import { openServerTrip } from "./tripSetup"

test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })

async function openTrip(page: Page, suffix: string) {
  await openServerTrip(page, `m3-${suffix}`)
  await expect(page.getByTestId("mock-map")).toBeVisible()
  await expect.poll(() => page.evaluate(() => !!window.__raMap)).toBe(true)
}
const state = (page: Page) => page.evaluate(() => window.__raMap)
const marker = (page: Page, id: string) =>
  page.locator(`[data-testid="map-marker"][data-marker-id="${id}"]`)
const card = (page: Page, id: string) =>
  page.locator(`[data-testid="stop-card"][data-stop-id="${id}"]`)
async function search(page: Page, query: string) {
  await page.getByTestId("search-input").fill(query)
  await expect(page.getByTestId("search-result").first()).toBeVisible()
}
async function add(page: Page, query: string) {
  await search(page, query)
  await page.getByTestId("search-input").press("Enter")
  await expect(page.getByTestId("search-input")).toHaveValue("")
}
async function paste(page: Page, text: string) {
  await page.getByTestId("search-input").evaluate((input, content) => {
    const clipboardData = new DataTransfer()
    clipboardData.setData("text/plain", content)
    input.dispatchEvent(
      new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true }),
    )
  }, text)
}

for (const locale of ["zh-CN", "en"]) {
  test.describe(locale, () => {
    test.use({ locale })
    test("搜索回车添加、列表点击居中、地图标记点击展开但不移动地图", async ({ page }, info) => {
      const errors: string[] = []
      page.on("pageerror", (error) => errors.push(error.message))
      await openTrip(page, info.testId)
      await page.keyboard.press("/")
      await expect(page.getByTestId("search-input")).toBeFocused()
      await search(page, "宽窄")
      await expect
        .poll(async () => (await state(page))?.markers.filter((m) => m.kind === "preview").length)
        .toBe(1)
      await page.getByTestId("search-input").press("Enter")
      await expect(page.getByTestId("stop-card")).toHaveCount(1)
      await expect(page.getByTestId("search-input")).toBeFocused()
      await expect
        .poll(async () => (await state(page))?.markers.map((m) => m.kind))
        .toEqual(["stop"])
      const stop = (await state(page))?.markers[0]
      if (!stop) throw new Error("missing stop")
      expect(stop.label).toBe("1")
      expect(stop.position).toEqual({ lat: 30.663519, lng: 104.053628 })
      const before = (await state(page))?.center
      await card(page, stop.id).getByTestId("stop-card-body").click()
      await expect
        .poll(async () => (await state(page))?.center.lat)
        .toBeCloseTo(stop.position.lat, 6)
      await expect
        .poll(async () => (await state(page))?.center.lng)
        .toBeCloseTo(stop.position.lng, 6)
      expect((await state(page))?.center).not.toEqual(before)
      expect((await state(page))?.zoom).toBe(15)
      await expect(marker(page, stop.id)).toHaveAttribute("data-selected", "true")
      // The selected point sits in the centre of the unobscured map, not under the panel.
      const box = await marker(page, stop.id).boundingBox()
      expect((box?.x ?? 0) + 16).toBeCloseTo((1440 + 396) / 2, 0)
      await page.getByTestId("day-section-collapse").click()
      await expect(page.getByTestId("stop-card-body")).toBeHidden()
      const centered = (await state(page))?.center
      await marker(page, stop.id).getByTestId("map-marker-button").click()
      await expect(card(page, stop.id).getByTestId("stop-card-note")).toBeVisible()
      expect((await state(page))?.center).toEqual(centered)
      expect(errors).toEqual([])
    })
  })
}

test("空白点选、目标菜单、关闭与单步撤销", async ({ page }, info) => {
  await openTrip(page, info.testId)
  await page.getByTestId("mock-map").click({ position: { x: 1100, y: 600 } })
  await expect(page.getByTestId("map-click-add")).toBeEnabled()
  await expect.poll(async () => (await state(page))?.markers.length).toBe(1)
  await page.getByTestId("map-click-target").click()
  await page.getByTestId("add-target-pool").click()
  await page.getByTestId("map-click-add").click()
  await expect(page.getByTestId("pool-section").getByTestId("stop-card")).toHaveCount(1)
  await expect(page.getByTestId("map-click-popover")).toHaveCount(0)
  await expect.poll(async () => (await state(page))?.markers.map((m) => m.kind)).toEqual(["pool"])
  await page.getByTestId("undo").click()
  await expect(page.getByTestId("stop-card")).toHaveCount(0)
  await expect.poll(async () => (await state(page))?.markers.length).toBe(0)

  await page.getByTestId("mock-map").click({ position: { x: 1100, y: 550 } })
  await expect(page.getByTestId("map-click-popover")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.getByTestId("map-click-popover")).toHaveCount(0)
  await expect.poll(async () => (await state(page))?.markers.length).toBe(0)
})

test("粘贴三行确认后进待安排，整个批次只占一步撤销", async ({ page }, info) => {
  await openTrip(page, info.testId)
  await paste(page, "宽窄巷子\n杜甫草堂\n锦里古街")
  await expect(page.getByTestId("batch-row")).toHaveCount(3)
  await expect(page.getByTestId("batch-confirm")).toBeEnabled()
  await page.getByTestId("batch-confirm").click()
  await expect(page.getByTestId("batch-import")).toHaveCount(0)
  await expect(page.getByTestId("pool-section").getByTestId("stop-card")).toHaveCount(3)
  await expect
    .poll(async () => (await state(page))?.markers.filter((m) => m.kind === "pool").length)
    .toBe(3)
  await page.getByTestId("undo").click()
  await expect(page.getByTestId("stop-card")).toHaveCount(0)
  await expect(page.getByTestId("undo")).toBeDisabled()
  await page.getByTestId("redo").click()
  await expect(page.getByTestId("pool-section").getByTestId("stop-card")).toHaveCount(3)
  await page.reload()
  await expect(page.getByTestId("pool-section").getByTestId("stop-card")).toHaveCount(3)
})

test("批量可改候选、跳过、保留未匹配行；取消不写入", async ({ page }, info) => {
  await openTrip(page, info.testId)
  await paste(page, "公园\n宽窄巷子\n不存在的地名XYZ")
  await expect(page.getByTestId("batch-candidate-0")).toBeEnabled()
  await page.getByTestId("batch-candidate-0").selectOption("1")
  await page.getByTestId("batch-candidate-1").selectOption("-1")
  await expect(page.getByTestId("batch-row").nth(2)).toHaveAttribute("data-status", "missing")
  await page.getByTestId("batch-cancel").click()
  await expect(page.getByTestId("stop-card")).toHaveCount(0)
  await paste(page, "公园\n宽窄巷子\n不存在的地名XYZ")
  await page.getByTestId("batch-candidate-0").selectOption("1")
  await page.getByTestId("batch-candidate-1").selectOption("-1")
  await page.getByTestId("batch-confirm").click()
  await expect(page.getByTestId("stop-card")).toHaveCount(1)
  // Address substrings also match: the second candidate is the teahouse inside the park.
  expect((await state(page))?.markers[0]?.name).toBe("鹤鸣茶社")
})

test("活动天、Day 标签聚焦、取消聚焦与主题更新", async ({ page }, info) => {
  await openTrip(page, info.testId)
  await add(page, "宽窄")
  await add(page, "杜甫")
  await page.getByTestId("add-day").click()
  await add(page, "春熙")
  const days = page.getByTestId("day-section")
  await expect(days.nth(0).getByTestId("stop-card")).toHaveCount(2)
  await expect(days.nth(1).getByTestId("stop-card")).toHaveCount(1)
  await expect(page.getByTestId("map-day-tag").filter({ visible: true })).toHaveCount(2)
  const day1 = await days.first().getAttribute("data-day-id")
  await days.first().getByTestId("day-section-focus").click()
  await expect.poll(async () => (await state(page))?.routes[0]?.arrows).toBe(true)
  const focused = await state(page)
  expect(focused?.markers.filter((m) => m.dayId === day1).every((m) => !m.dimmed)).toBe(true)
  expect(focused?.markers.filter((m) => m.dayId !== day1).every((m) => m.dimmed)).toBe(true)
  const first = focused?.markers.find((m) => m.dayId === day1)
  if (!first) throw new Error("missing first marker")
  await marker(page, first.id).getByTestId("map-day-tag").click()
  await expect.poll(async () => (await state(page))?.markers.some((m) => m.dimmed)).toBe(false)
  const oldEdge = (await state(page))?.markers[0]?.tone?.edge
  await page.getByTestId("map-controls").getByTestId("theme-toggle").click()
  await expect(page.getByTestId("mock-map")).toHaveAttribute("data-theme", "dark")
  await expect.poll(async () => (await state(page))?.markers[0]?.tone?.edge).not.toBe(oldEdge)
})

test("面板收起和手机布局改变 padding，缩放与平移不误触发点选", async ({ page }, info) => {
  await openTrip(page, info.testId)
  await expect.poll(async () => (await state(page))?.padding.left).toBe(396)
  await page.locator("[data-panel-collapse]").click()
  await expect.poll(async () => (await state(page))?.padding.left).toBe(0)
  await page.getByTestId("expand-panel").click()
  await expect.poll(async () => (await state(page))?.padding.left).toBe(396)
  const initial = (await state(page))?.center
  await page.mouse.move(1000, 450)
  await page.mouse.down()
  await page.mouse.move(1100, 500, { steps: 8 })
  await page.mouse.up()
  expect((await state(page))?.center).not.toEqual(initial)
  await expect(page.getByTestId("map-click-popover")).toHaveCount(0)
  await page.getByTestId("map-zoom-in").click()
  await expect.poll(async () => (await state(page))?.zoom).toBe(13)
  await page.getByTestId("map-zoom-out").click()
  await expect.poll(async () => (await state(page))?.zoom).toBe(12)
  await page.setViewportSize({ width: 390, height: 844 })
  await expect.poll(async () => (await state(page))?.padding.left).toBe(0)
  await expect.poll(async () => (await state(page))?.padding.bottom).toBeGreaterThan(430)
  expect((await state(page))?.padding.top).toBeGreaterThanOrEqual(56)
})

test("定位转换为 GCJ-02；权限失败给出提示且不移动地图", async ({ page }, info) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "geolocation", {
      configurable: true,
      value: {
        getCurrentPosition: (success: PositionCallback) =>
          success({ coords: { latitude: 39.908823, longitude: 116.39747 } } as GeolocationPosition),
      },
    })
  })
  await openTrip(page, info.testId)
  await page.getByTestId("map-locate").click()
  await expect.poll(async () => (await state(page))?.center.lat).toBeCloseTo(39.910226, 6)
  await expect.poll(async () => (await state(page))?.center.lng).toBeCloseTo(116.403714, 6)
  const before = (await state(page))?.center
  await page.evaluate(() => {
    navigator.geolocation.getCurrentPosition = (_success, fail) =>
      fail?.({ code: 1 } as GeolocationPositionError)
  })
  await page.getByTestId("map-locate").click()
  await expect(page.locator("[data-sonner-toast]")).toBeVisible()
  expect((await state(page))?.center).toEqual(before)
})

test("鼠标结果选择、键盘高亮、输入法与清除预览", async ({ page }, info) => {
  await openTrip(page, info.testId)
  await search(page, "公园")
  const input = page.getByTestId("search-input")
  await input.press("ArrowDown")
  await expect(page.getByTestId("search-result").nth(1)).toHaveAttribute("data-highlighted", "true")
  await input.dispatchEvent("compositionstart")
  await input.press("Enter")
  await expect(page.getByTestId("stop-card")).toHaveCount(0)
  await input.dispatchEvent("compositionend", { data: "公园" })
  await expect(page.getByTestId("search-result").first()).toBeVisible()
  await page.getByTestId("search-result").nth(1).click()
  await expect(page.getByTestId("stop-card")).toHaveCount(1)
  await expect(input).toBeFocused()
  await search(page, "宽窄")
  await page.getByTestId("search-clear").click()
  await expect
    .poll(async () => (await state(page))?.markers.some((m) => m.kind === "preview"))
    .toBe(false)
  await search(page, "杜甫")
  await input.press("Escape")
  await expect
    .poll(async () => (await state(page))?.markers.some((m) => m.kind === "preview"))
    .toBe(false)
})

test("拖动预览即时更新路线、Esc 还原、不提交文档；标记与卡片互相悬停", async ({ page }, info) => {
  await openTrip(page, info.testId)
  await page.getByTestId("dev-add-samples").click()
  // M6 first replaces the initial schematic with the resolved sample path.
  await expect(page.getByTestId("route-status")).toHaveAttribute("data-route-state", "mock")
  await page.getByTestId("map-fit-all").click()
  const initial = await state(page)
  const first = initial?.markers[0]
  const second = initial?.markers[1]
  if (!first || !second) throw new Error("missing sample markers")
  await card(page, first.id).hover()
  await expect(marker(page, first.id)).toHaveAttribute("data-hovered", "true")
  await marker(page, second.id).getByTestId("map-marker-button").hover()
  await expect(card(page, second.id)).toHaveAttribute("data-map-hovered", "true")
  const handle = card(page, first.id).getByTestId("stop-card-handle")
  await handle.focus()
  await handle.press("Space")
  await expect(handle).toHaveAttribute("aria-pressed", "true")
  await handle.press("ArrowDown")
  await expect
    .poll(async () => (await state(page))?.routes[0]?.paths[0]?.[0])
    .toEqual(second.position)
  expect((await state(page))?.markers[0]?.position).toEqual(first.position)
  expect((await state(page))?.markers[0]?.tone).toEqual(first.tone)
  await handle.press("Escape")
  await expect.poll(async () => (await state(page))?.routes).toEqual(initial?.routes)
  await page.getByTestId("undo").click()
  await expect(page.getByTestId("stop-card")).toHaveCount(0)
})

test.describe("完整动效", () => {
  test.use({ reducedMotion: "no-preference" })
  test("预览标记原地成为站点；手动平移取消飞行动画", async ({ page }, info) => {
    await page.clock.install()
    await openTrip(page, info.testId)
    await search(page, "宽窄")
    const preview = await page
      .locator('[data-testid="map-marker"][data-kind="preview"]')
      .elementHandle()
    await page.getByTestId("search-input").press("Enter")
    await expect(page.getByTestId("stop-card")).toHaveCount(1)
    expect(
      await preview?.evaluate((element) => element.isConnected && element.dataset.kind === "stop"),
    ).toBe(true)
    await page.getByTestId("stop-card-body").click()
    await page.mouse.move(1100, 500)
    await page.mouse.down()
    await page.mouse.move(1150, 550, { steps: 8 })
    await page.mouse.up()
    const interrupted = (await state(page))?.center
    // Advance through the remainder of the 600ms flight, checking that it stays cancelled.
    await page.clock.runFor(650)
    expect((await state(page))?.center).toEqual(interrupted)
    await page.getByTestId("add-day").click()
    expect((await state(page))?.center).toEqual(interrupted)
  })
})

test.describe("手机英文黑夜", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    locale: "en",
    colorScheme: "dark",
  })
  test("双指缩放与单指平移不误触发点选", async ({ page, context }, info) => {
    await openTrip(page, info.testId)
    const session = await context.newCDPSession(page)
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [
        { x: 130, y: 220, id: 1 },
        { x: 230, y: 220, id: 2 },
      ],
    })
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [
        { x: 80, y: 220, id: 1 },
        { x: 280, y: 220, id: 2 },
      ],
    })
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
    await expect.poll(async () => (await state(page))?.zoom).toBeCloseTo(13, 1)
    const before = (await state(page))?.center
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: 140, y: 200, id: 1 }],
    })
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: 210, y: 260, id: 1 }],
    })
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
    expect((await state(page))?.center).not.toEqual(before)
    await expect(page.getByTestId("map-click-popover")).toHaveCount(0)
    await session.detach()
  })
  test("全屏搜索、添加、关闭、批量粘贴交接到对话框", async ({ page }, info) => {
    await openTrip(page, info.testId)
    await page.getByTestId("search-mobile-open").click()
    await expect(page.getByTestId("search-mobile-page")).toBeVisible()
    await add(page, "宽窄")
    await expect(page.getByTestId("search-input")).toBeFocused()
    await page.getByTestId("search-close").click()
    await expect(page.getByTestId("search-mobile-page")).toHaveCount(0)
    await expect(page.getByTestId("stop-card")).toHaveCount(1)
    await page.getByTestId("search-mobile-open").click()
    await paste(page, "杜甫草堂\n锦里古街\n春熙路")
    await expect(page.getByTestId("search-mobile-page")).toHaveCount(0)
    await expect(page.getByTestId("batch-confirm")).toBeEnabled()
    await page.getByTestId("batch-confirm").click()
    await expect(page.getByTestId("pool-section").getByTestId("stop-card")).toHaveCount(3)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  })
})
