import { expect, type Locator, type Page, type TestInfo, test } from "@playwright/test"
import { openServerTrip } from "./tripSetup"

/**
 * M2 验收（PLAN.md §11）：本机行程文档（y-indexeddb）+ 行程面板。
 *
 * - 每个用例创建真实访客与服务端行程：本机库互不干扰（Playwright 每个用例都是独立的浏览器上下文）。
 * - 只用 data-testid 与 data-* 属性定位，不用界面文字（PLAN.md §12）：
 *   stop-card[data-stop-id][data-day-id]、day-section[data-day-id]、pool-section[data-day-id="pool"]、
 *   stop-card-handle（dnd-kit 的拖拽手柄）、day-section-more → day-menu-delete → confirm-dialog-*、
 *   底栏 add-day / undo / redo、开发用的 dev-add-samples。
 * - 视口加高：6 个地方 + 第二天 + 待安排同时放得下，拖拽时列表不需要自动滚动。
 */
test.use({ viewport: { width: 1440, height: 1600 } })

function tripTitleOf(testInfo: TestInfo) {
  return `e2e-${testInfo.testId}`
}

async function openTrip(page: Page, title: string) {
  await openServerTrip(page, title)
  await expect(page.getByTestId("itinerary-list")).toBeVisible()
}

const daySections = (page: Page) => page.getByTestId("day-section")
const daySection = (page: Page, dayId: string) =>
  page.locator(`[data-testid="day-section"][data-day-id="${dayId}"]`)
const poolSection = (page: Page) => page.locator('[data-testid="pool-section"][data-day-id="pool"]')
/** 某个分区里的一张地方卡片。始终限定在分区里查：拖拽浮层（DragOverlay）放下动画期间可能还有一张同 id 的卡片 */
const cardIn = (section: Locator, stopId: string) =>
  section.locator(`[data-testid="stop-card"][data-stop-id="${stopId}"]`)

function dayIds(page: Page) {
  return daySections(page).evaluateAll((els) => els.map((el) => el.getAttribute("data-day-id")))
}

/** 某个分区里地方的顺序（data-stop-id） */
function stopIds(section: Locator) {
  return section
    .getByTestId("stop-card")
    .evaluateAll((els) => els.map((el) => el.getAttribute("data-stop-id")))
}

/** 加入 6 个示例地方，返回它们在 dayId 这一天里的顺序 */
async function addSamples(page: Page, dayId: string) {
  await page.getByTestId("dev-add-samples").click()
  const cards = daySection(page, dayId).getByTestId("stop-card")
  await expect(cards).toHaveCount(6)
  return stopIds(daySection(page, dayId))
}

/**
 * 鼠标拖拽：按住地方卡片的手柄，先小幅移动越过 PointerSensor 的激活距离，再分多步移到 to，停一下再放开。
 * 桌面端手柄只在悬停时显示，所以先悬停卡片。
 */
async function dragStop(page: Page, card: Locator, to: { x: number; y: number }) {
  await card.hover()
  const box = await card.getByTestId("stop-card-handle").boundingBox()
  if (!box) throw new Error("drag handle has no box")
  const from = { x: box.x + box.width / 2, y: box.y + box.height / 2 }
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  await page.mouse.move(from.x, from.y + 10, { steps: 5 })
  await page.mouse.move(to.x, to.y, { steps: 20 })
  await page.mouse.move(to.x, to.y + 2, { steps: 2 })
  await page.mouse.up()
}

/** 元素中心偏下 dy 像素的点 */
async function pointIn(locator: Locator, dy = 0) {
  const box = await locator.boundingBox()
  if (!box) throw new Error("target has no box")
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 + dy }
}

/** 键盘拖拽：聚焦手柄，空格拿起，方向键移动 steps 次，空格放下（DESIGN.md §5.2） */
async function keyboardMove(page: Page, card: Locator, key: "ArrowDown" | "ArrowUp", steps = 1) {
  const handle = card.getByTestId("stop-card-handle")
  await handle.focus()
  await page.keyboard.press("Space")
  // dnd-kit 拿起后给手柄加 aria-pressed，等它出现再移动（拿起时要先量好各个落点的位置）
  await expect(handle).toHaveAttribute("aria-pressed", "true")
  for (let i = 0; i < steps; i++) await page.keyboard.press(key)
  await page.keyboard.press("Space")
  await expect(handle).not.toHaveAttribute("aria-pressed", "true")
}

/**
 * 等本机持久化写完再刷新：在同一个库上开一个只读事务。
 * IndexedDB 的只读事务要等此前创建、范围重叠的读写事务全部结束才会开始，所以它完成时，之前的修改都已落盘。
 */
async function flushPersistence(page: Page) {
  const tripId = new URL(page.url()).pathname.split("/")[2]
  await page.evaluate(async (name) => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open(name)
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
    try {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction("updates", "readonly")
        tx.objectStore("updates").count()
        tx.oncomplete = () => resolve()
        tx.onerror = () => reject(tx.error)
      })
    } finally {
      db.close()
    }
  }, `ra-trip-${tripId}`)
}

test("新行程：一个空的 Day 1，撤销与重做都不可用", async ({ page }, testInfo) => {
  await openTrip(page, tripTitleOf(testInfo))
  await expect(daySections(page)).toHaveCount(1)
  await expect(page.getByTestId("stop-card")).toHaveCount(0)
  await expect(poolSection(page)).toBeVisible()
  await expect(page.getByTestId("panel-title")).not.toBeEmpty()
  await expect(page.getByTestId("undo")).toBeDisabled()
  await expect(page.getByTestId("redo")).toBeDisabled()

  // 刷新后还是同一个行程：不会再初始化出第二个 Day 1
  const [day1] = await dayIds(page)
  await flushPersistence(page)
  await page.reload()
  await expect(page.getByTestId("itinerary-list")).toBeVisible()
  expect(await dayIds(page)).toEqual([day1])
})

test("加示例 → 拖动改顺序 → 拖到 Day 2 → 刷新后保持", async ({ page }, testInfo) => {
  await openTrip(page, tripTitleOf(testInfo))
  const [day1] = await dayIds(page)
  if (!day1) throw new Error("no Day 1")

  const [a, b, c, d, e, f] = await addSamples(page, day1)
  if (!a || !b || !c || !d || !e || !f) throw new Error("expected 6 stops")

  // 同一天里：把第一个拖到第二个下面
  await dragStop(
    page,
    cardIn(daySection(page, day1), a),
    await pointIn(cardIn(daySection(page, day1), b), 8),
  )
  await expect.poll(() => stopIds(daySection(page, day1))).toEqual([b, a, c, d, e, f])
  await expect(cardIn(daySection(page, day1), a)).toHaveAttribute("data-day-id", day1)

  // 添加一天
  await page.getByTestId("add-day").click()
  await expect(daySections(page)).toHaveCount(2)
  const [, day2] = await dayIds(page)
  if (!day2) throw new Error("no Day 2")
  await expect(daySection(page, day2).getByTestId("stop-card")).toHaveCount(0)

  // 跨天：把 c 拖进空的 Day 2
  await dragStop(page, cardIn(daySection(page, day1), c), await pointIn(daySection(page, day2)))
  await expect.poll(() => stopIds(daySection(page, day2))).toEqual([c])
  await expect.poll(() => stopIds(daySection(page, day1))).toEqual([b, a, d, e, f])
  await expect(cardIn(daySection(page, day2), c)).toHaveAttribute("data-day-id", day2)

  // 刷新：顺序与 Day 2 的归属都还在
  await flushPersistence(page)
  await page.reload()
  await expect(page.getByTestId("itinerary-list")).toBeVisible()
  expect(await dayIds(page)).toEqual([day1, day2])
  await expect.poll(() => stopIds(daySection(page, day1))).toEqual([b, a, d, e, f])
  await expect.poll(() => stopIds(daySection(page, day2))).toEqual([c])
})

test("撤销 / 重做：快捷键与底栏按钮", async ({ page }, testInfo) => {
  await openTrip(page, tripTitleOf(testInfo))
  const [day1] = await dayIds(page)
  if (!day1) throw new Error("no Day 1")
  const undo = page.getByTestId("undo")
  const redo = page.getByTestId("redo")
  const order = () => stopIds(daySection(page, day1))

  const before = await addSamples(page, day1)
  const [a, b, ...rest] = before
  if (!a || !b) throw new Error("expected 6 stops")
  const moved = [b, a, ...rest]
  await expect(undo).toBeEnabled()
  await expect(redo).toBeDisabled()

  // 用键盘把第一个往下挪一位
  await keyboardMove(page, cardIn(daySection(page, day1), a), "ArrowDown")
  await expect.poll(order).toEqual(moved)

  await page.keyboard.press("ControlOrMeta+z")
  await expect.poll(order).toEqual(before)
  await expect(redo).toBeEnabled()

  await page.keyboard.press("ControlOrMeta+Shift+z")
  await expect.poll(order).toEqual(moved)
  await expect(redo).toBeDisabled()

  // Ctrl+Y 也是重做（Windows 习惯）
  await page.keyboard.press("ControlOrMeta+z")
  await expect.poll(order).toEqual(before)
  await page.keyboard.press("Control+y")
  await expect.poll(order).toEqual(moved)

  // 底栏按钮：撤销两步（移动、加入示例），撤销变为不可用；再重做回来
  await undo.click()
  await expect.poll(order).toEqual(before)
  await undo.click()
  await expect(page.getByTestId("stop-card")).toHaveCount(0)
  await expect(undo).toBeDisabled()
  await expect(redo).toBeEnabled()
  await redo.click()
  await expect.poll(order).toEqual(before)
  await redo.click()
  await expect.poll(order).toEqual(moved)
  await expect(redo).toBeDisabled()

  // 焦点在输入框里时 Ctrl+Z 交给浏览器（撤销输入的文字），行程不变
  await page.getByTestId("panel-title").click()
  const titleInput = page.getByTestId("panel-title-input")
  await titleInput.press("End")
  await titleInput.pressSequentially("x")
  await titleInput.press("ControlOrMeta+z")
  await titleInput.press("Escape")
  await expect.poll(order).toEqual(moved)
  await expect(redo).toBeDisabled()
})

test("删除一天：确认后这一天的地方移到待安排", async ({ page }, testInfo) => {
  await openTrip(page, tripTitleOf(testInfo))
  const [day1] = await dayIds(page)
  if (!day1) throw new Error("no Day 1")
  const ids = await addSamples(page, day1)
  await page.getByTestId("add-day").click()
  await expect(daySections(page)).toHaveCount(2)
  await expect(poolSection(page).getByTestId("stop-card")).toHaveCount(0)

  // 取消：什么都不变
  await daySection(page, day1).getByTestId("day-section-more").click()
  await page.getByTestId("day-menu-delete").click()
  await page.getByTestId("confirm-dialog-cancel").click()
  await expect(page.getByTestId("confirm-dialog-confirm")).toHaveCount(0)
  await expect(daySections(page)).toHaveCount(2)
  await expect.poll(() => stopIds(daySection(page, day1))).toEqual(ids)

  // 确认：Day 1 消失，它的地方按原顺序出现在待安排
  await daySection(page, day1).getByTestId("day-section-more").click()
  await page.getByTestId("day-menu-delete").click()
  await page.getByTestId("confirm-dialog-confirm").click()
  await expect(daySection(page, day1)).toHaveCount(0)
  await expect(daySections(page)).toHaveCount(1)
  await expect.poll(() => stopIds(poolSection(page))).toEqual(ids)
  for (const id of ids) {
    await expect(cardIn(poolSection(page), id ?? "")).toHaveAttribute("data-day-id", "pool")
  }

  // 刷新后仍在待安排
  await flushPersistence(page)
  await page.reload()
  await expect(page.getByTestId("itinerary-list")).toBeVisible()
  await expect(daySections(page)).toHaveCount(1)
  await expect.poll(() => stopIds(poolSection(page))).toEqual(ids)
})
