// Browser acceptance against an already-running, test-owned deployment.
// seed -> restart/recreate container -> verify -> cleanup. No network interception.
// The private state file contains session cookies; keep it in an ignored directory.
import { randomUUID } from "node:crypto"
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { chromium, expect } from "@playwright/test"

const [mode, rawOrigin, rawState] = process.argv.slice(2)
let browser
let stage = "arguments"
let passed = 0
function check(value) {
  if (!value) throw new Error("Verification failed")
}
function pass(message) {
  console.log(`PASS ${++passed}: ${message}`)
}
function save(file, state) {
  writeFileSync(file, JSON.stringify(state), { mode: 0o600 })
}
const cards = (page) => page.getByTestId("itinerary-list").getByTestId("stop-card")
const synced = (page) =>
  expect(page.getByTestId("sync-status")).toHaveAttribute("data-state", "synced", {
    timeout: 30_000,
  })
const order = (page) =>
  cards(page).evaluateAll((nodes) => nodes.map((node) => node.getAttribute("data-stop-id")))
const stop = (page, id) => page.locator(`[data-testid="stop-card"][data-stop-id="${id}"]`)
async function openNote(page, id) {
  const target = stop(page, id)
  if (!(await target.getByTestId("stop-card-note").isVisible())) {
    await target.getByTestId("stop-card-body").click()
  }
  return target.getByTestId("stop-card-note")
}

try {
  check(["seed", "verify", "cleanup"].includes(mode) && rawState)
  const origin = new URL(rawOrigin).origin
  check(/^https?:/.test(origin))
  const file = resolve(rawState)
  check(mode !== "seed" || !existsSync(file))
  mkdirSync(dirname(file), { recursive: true })
  const state =
    mode === "seed"
      ? { origin, marker: `M10-${randomUUID()}` }
      : JSON.parse(readFileSync(file, "utf8"))
  check(state.origin === origin && /^M10-[0-9a-f-]+$/.test(state.marker))
  browser = await chromium.launch({
    ...(process.env.RA_BROWSER_PROXY ? { proxy: { server: process.env.RA_BROWSER_PROXY } } : {}),
  })
  const contextOptions = {
    baseURL: origin,
    viewport: { width: 1440, height: 1000 },
    locale: "zh-CN",
    reducedMotion: "reduce",
  }
  const owner = await browser.newContext({ ...contextOptions, storageState: state.owner })
  const peer = await browser.newContext({ ...contextOptions, storageState: state.peer })
  const a = await owner.newPage()
  const b = await peer.newPage()
  let pageErrors = 0
  for (const page of [a, b]) page.on("pageerror", () => pageErrors++)
  a.setDefaultTimeout(30_000)
  b.setDefaultTimeout(30_000)

  if (mode === "cleanup") {
    stage = "owned trip cleanup"
    const detail = await owner.request.get(`/api/trips/${state.tripId}`)
    if (detail.status() !== 404) {
      check(detail.ok() && (await detail.json()).title === state.marker)
      check((await owner.request.delete(`/api/trips/${state.tripId}`)).ok())
    }
    unlinkSync(file)
    pass("only the verification trip and private session file were removed")
  } else {
    if (mode === "seed") {
      stage = "create trip through production UI"
      await a.goto("/")
      await a.getByTestId("new-trip-empty").click()
      await a.getByTestId("new-trip-city").fill("成都")
      await a.getByTestId("city-result").first().click()
      await a.getByTestId("new-trip-title").fill(state.marker)
      await a.getByTestId("new-trip-submit").click()
      await expect(a).toHaveURL(/\/trip\//)
      state.tripId = new URL(a.url()).pathname.split("/")[2]
      state.owner = await owner.storageState()
      save(file, state)
      await synced(a)
      pass("production UI created a trip and authenticated WebSocket")

      stage = "search and share"
      for (const name of ["宽窄巷子", "人民公园", "文殊院"]) {
        await a.getByTestId("search-input").fill(name)
        await a.getByTestId("search-result").first().waitFor()
        await a.getByTestId("search-input").press("Enter")
      }
      await expect(cards(a)).toHaveCount(3)
      await synced(a)
      await a.getByTestId("share-button").click()
      state.invite = await a.getByTestId("share-link").inputValue()
      check(new URL(state.invite).origin === origin)
      await a.getByTestId("dialog-close").click()
      await b.goto(state.invite)
      await synced(b)
      await expect(cards(b)).toHaveCount(3)
      state.order = await order(a)
      state.peer = await peer.storageState()
      save(file, state)
      pass("three searched places and invitation join in an independent browser")
    } else {
      stage = "persisted sessions and deep links"
      await a.goto(`/trip/${state.tripId}`)
      await b.goto(state.invite)
      await Promise.all([synced(a), synced(b)])
      await expect(cards(a)).toHaveCount(3)
      await expect(cards(b)).toHaveCount(3)
      check(JSON.stringify(await order(a)) === JSON.stringify(state.order))
      await expect(await openNote(a, state.order[0])).toHaveValue(
        state.note ?? `${state.marker}-seed`,
      )
      pass("fresh browser contexts recovered session, trip, note and original invite after restart")
    }

    stage = "bidirectional live sync"
    const ownerNote = await openNote(a, state.order[0])
    await ownerNote.fill(`${state.marker}-${mode}-owner`)
    await ownerNote.press("Tab")
    await expect(await openNote(b, state.order[0])).toHaveValue(`${state.marker}-${mode}-owner`)
    const note = await openNote(b, state.order[0])
    await note.fill(`${state.marker}-${mode}`)
    await note.press("Tab")
    await expect(await openNote(a, state.order[0])).toHaveValue(`${state.marker}-${mode}`)
    await Promise.all([synced(a), synced(b)])
    await a.getByTestId("panel-title").click()
    await a.getByTestId("panel-title-input").fill(state.marker)
    await a.getByTestId("panel-title-input").press("Enter")
    const detail = await owner.request.get(`/api/trips/${state.tripId}`)
    check(detail.ok())
    const current = await detail.json()
    check(current.title === state.marker && current.editUrl === state.invite)
    pass("peer note edit converged through reverse-proxied WebSocket")

    stage = "security and static paths"
    const cookie = (await owner.cookies()).find((item) => item.name === "ra_session")
    check(
      cookie?.httpOnly &&
        cookie.sameSite === "Lax" &&
        cookie.secure === origin.startsWith("https:"),
    )
    const home = await owner.request.get("/")
    check(home.ok() && (await home.text()).includes('id="root"'))
    for (const path of ["/assets/not-found.js", "/.env", "/api/not-found", "/collab"]) {
      const response = await owner.request.get(path)
      check(response.status() === 404 && !response.headers()["content-type"]?.includes("text/html"))
    }
    check(pageErrors === 0)
    await a.screenshot({ path: `${file}.${mode}.png` })
    state.owner = await owner.storageState()
    state.peer = await peer.storageState()
    state.note = `${state.marker}-${mode}`
    save(file, state)
    pass("cookie flags, SPA/static boundaries, no page exceptions; screenshot saved")
  }
  console.log(`SUMMARY PASS: ${passed} deployment stages (${mode})`)
} catch {
  // Playwright errors can contain URLs, cookies or invitation values. Never forward them.
  console.error(`FAIL: deployment verification at ${stage}; private diagnostics suppressed`)
  process.exitCode = 1
} finally {
  await browser?.close()
}
