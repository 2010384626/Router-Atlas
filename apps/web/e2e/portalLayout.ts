import { expect, type Locator, type Page } from "@playwright/test"

export type PortalTheme = "light" | "dark"

// Measured independently on the two §9.2 masters (1536 × 1024), from antenna tips to boots.
// These coordinates are in the source, NOT the expected screen position of the robot.
const robots = {
  light: { left: 1113, top: 416, right: 1276, bottom: 727 },
  dark: { left: 1095, top: 303, right: 1291, bottom: 740 },
}
const artPath = {
  light: /\/hero-portal-sky(?:[-.@][\w.-]+)?\.webp$/i,
  dark: /\/hero-portal-night-2(?:[-.@][\w.-]+)?\.webp$/i,
}

/** currentSrc accounts for picture/srcset choices; complete alone is also true on a broken img. */
export async function expectThemeArt(page: Page, theme: PortalTheme) {
  const hero = page.getByTestId("home-intro")
  const art = hero.getByTestId("home-art")
  await expect(hero.locator("img")).toHaveCount(1)
  await expect(art).toBeVisible()
  await expect
    .poll(() =>
      art.evaluate((image) =>
        image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0
          ? new URL(image.currentSrc).pathname
          : "",
      ),
    )
    .toMatch(artPath[theme])
}

export function expectOnlyThemeDownloads(requested: string[], theme: PortalTheme) {
  const paths = requested
    .map((url) => new URL(url).pathname)
    .filter((p) => /\/hero-portal-/i.test(p))
  expect(paths.length, "No Portal artwork requested").toBeGreaterThan(0)
  // More than one resolution of the same theme is OK. Preloading *both* themes is not.
  expect(
    paths.filter((p) => !artPath[theme].test(p)),
    "Unexpected Portal asset downloads",
  ).toEqual([])
}

async function rect(locator: Locator) {
  return locator.evaluate((node) => {
    const { left, top, right, bottom, width, height } = node.getBoundingClientRect()
    return { left, top, right, bottom, width, height }
  })
}

/** Measure the text itself: an ellipsized span or a third wrapped row can still have a perfect box. */
export async function expectOneLine(locator: Locator) {
  const text = await locator.evaluate((el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    const pieces: DOMRect[] = []
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.textContent?.trim()) continue
      const range = document.createRange()
      range.selectNodeContents(node)
      pieces.push(...Array.from(range.getClientRects()).filter((r) => r.width && r.height))
    }
    const left = Math.min(...pieces.map((r) => r.left))
    const right = Math.max(...pieces.map((r) => r.right))
    const top = Math.min(...pieces.map((r) => r.top))
    const bottom = Math.max(...pieces.map((r) => r.bottom))
    const clip = {
      left: 0,
      right: document.documentElement.clientWidth,
      top: 0,
      bottom: innerHeight,
    }
    for (let parent: Element | null = el; parent; parent = parent.parentElement) {
      const css = getComputedStyle(parent)
      const bounds = parent.getBoundingClientRect()
      if (css.overflowX !== "visible") {
        clip.left = Math.max(clip.left, bounds.left)
        clip.right = Math.min(clip.right, bounds.right)
      }
      if (css.overflowY !== "visible") {
        clip.top = Math.max(clip.top, bounds.top)
        clip.bottom = Math.min(clip.bottom, bounds.bottom)
      }
    }
    return {
      left,
      right,
      top,
      bottom,
      clip,
      // Fonts may split a line into several runs; all runs of one row overlap vertically.
      singleRow:
        pieces.length > 0 &&
        Math.max(...pieces.map((r) => r.top)) < Math.min(...pieces.map((r) => r.bottom)),
    }
  })
  expect(text.singleRow, `${locator}: missing or wrapped text`).toBe(true)
  expect(text.left, `${locator}: clipped on left`).toBeGreaterThanOrEqual(text.clip.left - 1)
  expect(text.right, `${locator}: clipped on right`).toBeLessThanOrEqual(text.clip.right + 1)
  expect(text.top, `${locator}: clipped at top`).toBeGreaterThanOrEqual(text.clip.top - 1)
  expect(text.bottom, `${locator}: clipped at bottom`).toBeLessThanOrEqual(text.clip.bottom + 1)
  return text
}

export async function expectPortalLayout(
  page: Page,
  theme: PortalTheme,
  viewport: { width: number; height: number },
) {
  await expectThemeArt(page, theme)
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  const hero = page.getByTestId("home-intro")
  const title = hero.getByTestId("home-title")
  const lines = title.getByTestId("home-title-line")
  const cta = hero.getByTestId("new-trip-empty")
  const image = hero.getByTestId("home-art")
  const mobile = viewport.width < 640
  const desktop = viewport.width >= 1024
  const screen = await page.evaluate(() => ({
    width: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }))
  expect(screen.scrollWidth).toBeLessThanOrEqual(screen.width)
  const frame = await rect(hero)
  expect(Math.abs(frame.top)).toBeLessThanOrEqual(1)
  expect(Math.abs(frame.left)).toBeLessThanOrEqual(1)
  expect(Math.abs(frame.width - screen.width)).toBeLessThanOrEqual(1)
  expect(Math.abs(frame.height - viewport.height)).toBeLessThanOrEqual(1)
  expect((await rect(page.getByTestId("my-trips"))).top).toBeGreaterThanOrEqual(frame.bottom - 1)

  await expect(lines).toHaveCount(2)
  const [first, second, button, header] = await Promise.all([
    expectOneLine(lines.nth(0)),
    expectOneLine(lines.nth(1)),
    rect(cta),
    rect(page.getByTestId("home-header")),
  ])
  await expectOneLine(cta)
  expect(first.top).toBeGreaterThanOrEqual(header.bottom - 1)
  expect(second.top).toBeGreaterThanOrEqual(first.bottom - 1)
  expect(button.top).toBeGreaterThan(second.bottom)
  expect(button.bottom).toBeLessThan(frame.bottom)
  for (const item of [first, second, button]) {
    expect(
      Math.abs((item.left + item.right) / 2 - frame.width / 2),
      "Heading and CTA centered",
    ).toBeLessThanOrEqual(2)
  }
  expect(Math.abs(button.height - (mobile ? 46 : 48))).toBeLessThanOrEqual(1)
  await expect(cta).toHaveCSS("background-color", "rgb(255, 255, 255)")
  await expect(cta).toHaveCSS("color", "rgb(17, 24, 39)")

  const art = await rect(image)
  const { aspect, fit, position, mask } = await image.evaluate((img: HTMLImageElement) => {
    const css = getComputedStyle(img)
    return {
      aspect: img.naturalWidth / img.naturalHeight,
      fit: css.objectFit,
      position: css.objectPosition,
      mask: css.maskImage,
    }
  })
  expect(aspect).toBeCloseTo(1536 / 1024, 2)
  expect(fit).toBe("cover")
  expect(Math.abs(art.left - frame.left)).toBeLessThanOrEqual(1)
  expect(Math.abs(art.width - frame.width)).toBeLessThanOrEqual(1)
  expect(Math.abs(art.bottom - frame.bottom)).toBeLessThanOrEqual(1)
  expect(
    Math.abs(art.height - frame.height * (desktop ? 1 : mobile ? 0.56 : 0.66)),
  ).toBeLessThanOrEqual(1)
  if (!desktop) {
    expect(mask).toContain("linear-gradient")
    expect(button.bottom, "Portrait CTA remains in the extended sky").toBeLessThanOrEqual(
      art.top + 1,
    )
  }

  // object-position offsets the *spare space*, which is negative on a cropped axis.
  expect(position).toBe(`${desktop ? 50 : mobile ? 80 : 74}% 100%`)
  const [x, y] = position.split(" ").map((percent) => Number.parseFloat(percent) / 100)
  const scale = Math.max(art.width / 1536, art.height / 1024)
  const originX = art.left + (art.width - 1536 * scale) * x
  const originY = art.top + (art.height - 1024 * scale) * y
  const robot = robots[theme]
  expect(originX + robot.left * scale, "Left hand inside art crop").toBeGreaterThanOrEqual(art.left)
  expect(originX + robot.right * scale, "Right hand inside art crop").toBeLessThanOrEqual(art.right)
  expect(originY + robot.top * scale, "Antennae inside art crop").toBeGreaterThanOrEqual(art.top)
  expect(originY + robot.bottom * scale, "Boots inside art crop").toBeLessThanOrEqual(art.bottom)
}
