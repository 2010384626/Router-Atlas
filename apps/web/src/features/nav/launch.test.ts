import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const iphone =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Version/18.0 Mobile/15E148 Safari/604.1"
const android = "Mozilla/5.0 (Linux; Android 14) Chrome/131.0.0.0 Mobile Safari/537.36"
const harmony = "Mozilla/5.0 (Phone; OpenHarmony 5.0) ArkWeb/4.0 HuaweiBrowser/5.0"
const desktop = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0.0.0"
const links = { scheme: "qqmap://map/routeplan?to=place", web: "https://maps.example/first" }
const hintKey = "ra.navEmbeddedHint"

function createBrowser() {
  const stored = new Map<string, string>()
  const navigate = vi.fn<(url: string) => void>()
  const page = Object.assign(new EventTarget(), {
    visibilityState: "visible" as DocumentVisibilityState,
  })
  const browser = Object.assign(new EventTarget(), {
    location: {
      set href(url: string) {
        navigate(url)
      },
    },
    open: vi.fn(() => null),
    sessionStorage: {
      getItem: vi.fn((key: string) => stored.get(key) ?? null),
      setItem: vi.fn((key: string, value: string) => {
        stored.set(key, value)
      }),
    },
  })
  const pageAdd = vi.spyOn(page, "addEventListener")
  const pageRemove = vi.spyOn(page, "removeEventListener")
  const browserAdd = vi.spyOn(browser, "addEventListener")
  const browserRemove = vi.spyOn(browser, "removeEventListener")
  vi.stubGlobal("window", browser)
  vi.stubGlobal("document", page)
  vi.stubGlobal("navigator", { userAgent: iphone, maxTouchPoints: 5 })

  return {
    browser,
    page,
    stored,
    navigate,
    pageAdd,
    pageRemove,
    browserAdd,
    browserRemove,
    visibility(state: DocumentVisibilityState) {
      page.visibilityState = state
      page.dispatchEvent(new Event("visibilitychange"))
    },
  }
}

let launchNavigation: typeof import("./launch").launchNavigation
let environment: ReturnType<typeof createBrowser>

beforeEach(async () => {
  vi.resetModules()
  vi.useFakeTimers()
  environment = createBrowser()
  ;({ launchNavigation } = await import("./launch"))
})

afterEach(() => {
  environment.browser.dispatchEvent(new Event("pagehide"))
  vi.clearAllTimers()
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function expectCleanedUp() {
  expect(vi.getTimerCount()).toBe(0)
  for (const [type, listener] of environment.pageAdd.mock.calls) {
    expect(environment.pageRemove).toHaveBeenCalledWith(type, listener)
  }
  for (const [type, listener] of environment.browserAdd.mock.calls) {
    expect(environment.browserRemove).toHaveBeenCalledWith(type, listener)
  }
}

describe("desktop navigation", () => {
  beforeEach(() => {
    vi.stubGlobal("navigator", { userAgent: desktop, maxTouchPoints: 0 })
  })

  it("opens a safe new tab synchronously before asking the UI to show its QR", () => {
    const onDesktop = vi.fn((web: string) => {
      expect(environment.browser.open).toHaveBeenCalledWith(web, "_blank", "noopener,noreferrer")
    })
    const onEmbeddedBrowser = vi.fn()
    const cleanup = launchNavigation(links, { onDesktop, onEmbeddedBrowser })
    expect(environment.browser.open).toHaveBeenCalledTimes(1)
    expect(onDesktop).toHaveBeenCalledExactlyOnceWith(links.web)
    expect(onEmbeddedBrowser).not.toHaveBeenCalled()
    // noopener returns null on success too: never replace the current tab because of it.
    expect(environment.navigate).not.toHaveBeenCalled()
    expect(environment.pageAdd).not.toHaveBeenCalled()
    expect(environment.browserAdd).not.toHaveBeenCalled()
    cleanup()
    vi.runAllTimers()
    expect(environment.navigate).not.toHaveBeenCalled()
    expectCleanedUp()
  })

  it("still offers the QR when a browser policy throws on window.open", () => {
    environment.browser.open.mockImplementation(() => {
      throw new DOMException("Blocked", "SecurityError")
    })
    const onDesktop = vi.fn()
    expect(() => launchNavigation(links, { onDesktop })).not.toThrow()
    expect(onDesktop).toHaveBeenCalledExactlyOnceWith(links.web)
    expect(environment.navigate).not.toHaveBeenCalled()
    expectCleanedUp()
  })

  it("keeps desktop embedded browsers on the desktop path", () => {
    vi.stubGlobal("navigator", { userAgent: `${desktop} MicroMessenger/4.0`, maxTouchPoints: 0 })
    const onDesktop = vi.fn()
    const onEmbeddedBrowser = vi.fn()
    launchNavigation(links, { onDesktop, onEmbeddedBrowser })
    expect(environment.browser.open).toHaveBeenCalledWith(
      links.web,
      "_blank",
      "noopener,noreferrer",
    )
    expect(onDesktop).toHaveBeenCalledOnce()
    expect(onEmbeddedBrowser).not.toHaveBeenCalled()
  })
})

describe("mobile navigation", () => {
  it.each([iphone, android, harmony])(
    "tries the scheme then falls back at exactly 1800ms: %s",
    (ua) => {
      vi.stubGlobal("navigator", { userAgent: ua, maxTouchPoints: 5 })
      const cleanup = launchNavigation(links)
      expect(environment.navigate).toHaveBeenCalledExactlyOnceWith(links.scheme)
      expect(vi.getTimerCount()).toBe(1)
      vi.advanceTimersByTime(1799)
      expect(environment.navigate).toHaveBeenCalledTimes(1)
      vi.advanceTimersByTime(1)
      expect(environment.navigate.mock.calls).toEqual([[links.scheme], [links.web]])
      expect(environment.browser.open).not.toHaveBeenCalled()
      expectCleanedUp()
      cleanup()
      vi.runAllTimers()
      expect(environment.navigate).toHaveBeenCalledTimes(2)
    },
  )

  it.each([iphone, android, harmony])("opens web immediately without a scheme: %s", (ua) => {
    vi.stubGlobal("navigator", { userAgent: ua, maxTouchPoints: 5 })
    const onDesktop = vi.fn()
    const cleanup = launchNavigation({ web: links.web }, { onDesktop })
    expect(environment.navigate).toHaveBeenCalledExactlyOnceWith(links.web)
    expect(onDesktop).not.toHaveBeenCalled()
    expect(environment.browser.open).not.toHaveBeenCalled()
    expect(environment.pageAdd).not.toHaveBeenCalled()
    expect(environment.browserAdd).not.toHaveBeenCalled()
    cleanup()
    expectCleanedUp()
  })

  it("uses the mobile path for an iPad sending a desktop Safari UA", () => {
    vi.stubGlobal("navigator", {
      userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) Version/18.0 Safari/605.1.15",
      maxTouchPoints: 5,
    })
    launchNavigation(links)
    expect(environment.navigate).toHaveBeenCalledExactlyOnceWith(links.scheme)
    expect(environment.browser.open).not.toHaveBeenCalled()
  })

  it("does not bypass the scheme in standalone QQBrowser", () => {
    vi.stubGlobal("navigator", { userAgent: `${android} MQQBrowser/15.0`, maxTouchPoints: 5 })
    const onEmbeddedBrowser = vi.fn()
    launchNavigation(links, { onEmbeddedBrowser })
    expect(environment.navigate).toHaveBeenCalledExactlyOnceWith(links.scheme)
    expect(onEmbeddedBrowser).not.toHaveBeenCalled()
  })

  it("immediately falls back on a thrown scheme error and removes pending work", () => {
    environment.navigate.mockImplementationOnce(() => {
      throw new DOMException("Unsupported scheme", "SecurityError")
    })
    expect(() => launchNavigation(links)).not.toThrow()
    expect(environment.navigate.mock.calls).toEqual([[links.scheme], [links.web]])
    expectCleanedUp()
    vi.runAllTimers()
    expect(environment.navigate).toHaveBeenCalledTimes(2)
  })

  it("does not throw or retry when both scheme and web navigation are forbidden", () => {
    environment.navigate.mockImplementation(() => {
      throw new DOMException("Blocked", "SecurityError")
    })
    expect(() => launchNavigation(links)).not.toThrow()
    expect(environment.navigate.mock.calls).toEqual([[links.scheme], [links.web]])
    expectCleanedUp()
    expect(() => launchNavigation({ web: links.web })).not.toThrow()
    expect(environment.navigate).toHaveBeenCalledTimes(3)
  })

  it("cleans up before a timed web fallback that itself throws", () => {
    environment.navigate
      .mockImplementationOnce(() => {})
      .mockImplementationOnce(() => {
        throw new DOMException("Blocked", "SecurityError")
      })
    launchNavigation(links)
    expect(() => vi.advanceTimersByTime(1800)).not.toThrow()
    expectCleanedUp()
  })
})

describe("embedded mobile browsers", () => {
  it("lets the first-use hint stay visible until the user continues to web", () => {
    vi.stubGlobal("navigator", { userAgent: `${iphone} MicroMessenger/8.0`, maxTouchPoints: 5 })
    const onEmbeddedBrowser = vi.fn(() => false)
    launchNavigation(links, { onEmbeddedBrowser })
    expect(onEmbeddedBrowser).toHaveBeenCalledOnce()
    expect(environment.navigate).not.toHaveBeenCalled()
    expectCleanedUp()
    launchNavigation({ web: links.web }, { onEmbeddedBrowser })
    expect(environment.navigate).toHaveBeenCalledExactlyOnceWith(links.web)
    expect(onEmbeddedBrowser).toHaveBeenCalledOnce()
  })

  it.each(["MicroMessenger/8.0", "MQQBrowser/6.2 QQ/9.1", "DingTalk/7.6", "Weibo/14.0"])(
    "bypasses schemes and calls the localized hint once in %s",
    (suffix) => {
      vi.stubGlobal("navigator", { userAgent: `${iphone} ${suffix}`, maxTouchPoints: 5 })
      const onEmbeddedBrowser = vi.fn(() => {
        expect(environment.navigate).not.toHaveBeenCalled()
        return undefined
      })
      const onDesktop = vi.fn()
      const cleanup = launchNavigation(links, { onEmbeddedBrowser, onDesktop })
      expect(environment.navigate).toHaveBeenCalledExactlyOnceWith(links.web)
      launchNavigation(links, { onEmbeddedBrowser, onDesktop })
      expect(environment.navigate.mock.calls).toEqual([[links.web], [links.web]])
      expect(onEmbeddedBrowser).toHaveBeenCalledOnce()
      expect(onDesktop).not.toHaveBeenCalled()
      expect(environment.stored.get(hintKey)).toBe("1")
      expect(environment.pageAdd).not.toHaveBeenCalled()
      expect(environment.browserAdd).not.toHaveBeenCalled()
      cleanup()
      expectCleanedUp()
    },
  )

  it("does not consume the hint until a UI callback can actually display it", () => {
    vi.stubGlobal("navigator", { userAgent: `${android} MicroMessenger/8.0`, maxTouchPoints: 5 })
    launchNavigation(links)
    expect(environment.stored.has(hintKey)).toBe(false)
    const onEmbeddedBrowser = vi.fn()
    launchNavigation({ web: links.web }, { onEmbeddedBrowser })
    expect(onEmbeddedBrowser).toHaveBeenCalledOnce()
  })

  it("remembers the hint across module reloads within the page session", async () => {
    vi.stubGlobal("navigator", { userAgent: `${harmony} MicroMessenger/1.0`, maxTouchPoints: 5 })
    const onEmbeddedBrowser = vi.fn()
    launchNavigation(links, { onEmbeddedBrowser })
    vi.resetModules()
    const reloaded = await import("./launch")
    reloaded.launchNavigation(links, { onEmbeddedBrowser })
    expect(onEmbeddedBrowser).toHaveBeenCalledOnce()
    expect(environment.navigate.mock.calls).toEqual([[links.web], [links.web]])
  })

  it.each(["access", "read", "write"])(
    "remains usable and shows the hint once when storage %s is blocked",
    (operation) => {
      const blocked = () => {
        throw new DOMException("Blocked storage", "SecurityError")
      }
      if (operation === "access") {
        Object.defineProperty(environment.browser, "sessionStorage", { get: blocked })
      } else if (operation === "read") {
        environment.browser.sessionStorage.getItem.mockImplementation(blocked)
      } else {
        environment.browser.sessionStorage.setItem.mockImplementation(blocked)
      }
      vi.stubGlobal("navigator", { userAgent: `${iphone} MicroMessenger/8.0`, maxTouchPoints: 5 })
      const onEmbeddedBrowser = vi.fn()
      expect(() => launchNavigation(links, { onEmbeddedBrowser })).not.toThrow()
      expect(() => launchNavigation(links, { onEmbeddedBrowser })).not.toThrow()
      expect(onEmbeddedBrowser).toHaveBeenCalledOnce()
      expect(environment.navigate.mock.calls).toEqual([[links.web], [links.web]])
      expectCleanedUp()
    },
  )
})

describe("fallback lifecycle", () => {
  it("permanently cancels on hidden, including after returning from the maps app", () => {
    const cleanup = launchNavigation(links)
    vi.advanceTimersByTime(900)
    environment.visibility("hidden")
    expectCleanedUp()
    vi.advanceTimersByTime(5000)
    environment.visibility("visible")
    vi.advanceTimersByTime(5000)
    expect(environment.navigate).toHaveBeenCalledExactlyOnceWith(links.scheme)
    cleanup()
    expectCleanedUp()
  })

  it("ignores visibilitychange events when the document remains visible", () => {
    launchNavigation(links)
    environment.visibility("visible")
    expect(vi.getTimerCount()).toBe(1)
    vi.advanceTimersByTime(1800)
    expect(environment.navigate.mock.calls).toEqual([[links.scheme], [links.web]])
    expectCleanedUp()
  })

  it("checks visibility again at the deadline even if no event was delivered", () => {
    launchNavigation(links)
    environment.page.visibilityState = "hidden"
    vi.advanceTimersByTime(1800)
    expect(environment.navigate).toHaveBeenCalledExactlyOnceWith(links.scheme)
    expectCleanedUp()
  })

  it("cancels on pagehide and never restarts when a cached page is shown again", () => {
    launchNavigation(links)
    environment.browser.dispatchEvent(new Event("pagehide"))
    expectCleanedUp()
    environment.browser.dispatchEvent(new Event("pageshow"))
    vi.advanceTimersByTime(5000)
    expect(environment.navigate).toHaveBeenCalledExactlyOnceWith(links.scheme)
  })

  it("allows component unmount cleanup to cancel immediately and repeatedly", () => {
    const cleanup = launchNavigation(links)
    cleanup()
    cleanup()
    expectCleanedUp()
    vi.advanceTimersByTime(5000)
    expect(environment.navigate).toHaveBeenCalledExactlyOnceWith(links.scheme)
  })

  it("only falls back for the latest destination; stale component cleanup cannot cancel it", () => {
    const nextLinks = { scheme: "baidumap://map/direction", web: "https://maps.example/second" }
    const cleanupFirst = launchNavigation(links)
    vi.advanceTimersByTime(1000)
    const cleanupSecond = launchNavigation(nextLinks)
    cleanupFirst()
    expect(vi.getTimerCount()).toBe(1)
    vi.advanceTimersByTime(800)
    expect(environment.navigate.mock.calls).toEqual([[links.scheme], [nextLinks.scheme]])
    vi.advanceTimersByTime(1000)
    expect(environment.navigate.mock.calls).toEqual([
      [links.scheme],
      [nextLinks.scheme],
      [nextLinks.web],
    ])
    expectCleanedUp()
    cleanupSecond()
  })

  it.each(["web", "embedded", "desktop"])(
    "cancels the old scheme attempt before a new %s launch",
    (nextKind) => {
      launchNavigation(links)
      if (nextKind === "embedded") {
        vi.stubGlobal("navigator", { userAgent: `${iphone} MicroMessenger/8.0`, maxTouchPoints: 5 })
      } else if (nextKind === "desktop") {
        vi.stubGlobal("navigator", { userAgent: desktop, maxTouchPoints: 0 })
      }
      const nextWeb = "https://maps.example/second"
      launchNavigation({ web: nextWeb })
      expectCleanedUp()
      vi.advanceTimersByTime(5000)
      expect(environment.navigate).not.toHaveBeenCalledWith(links.web)
      if (nextKind === "desktop") {
        expect(environment.browser.open).toHaveBeenCalledWith(
          nextWeb,
          "_blank",
          "noopener,noreferrer",
        )
      } else {
        expect(environment.navigate).toHaveBeenLastCalledWith(nextWeb)
      }
    },
  )

  it("installs cancellation before attempting a scheme that hides the page synchronously", () => {
    environment.navigate.mockImplementationOnce(() => {
      environment.visibility("hidden")
    })
    launchNavigation(links)
    expectCleanedUp()
    environment.visibility("visible")
    vi.advanceTimersByTime(5000)
    expect(environment.navigate).toHaveBeenCalledExactlyOnceWith(links.scheme)
  })

  it("does not redirect after a scheme hides the page and then throws", () => {
    environment.navigate.mockImplementationOnce(() => {
      environment.visibility("hidden")
      throw new Error("Navigation interrupted")
    })
    expect(() => launchNavigation(links)).not.toThrow()
    expectCleanedUp()
    environment.visibility("visible")
    vi.advanceTimersByTime(5000)
    expect(environment.navigate).toHaveBeenCalledExactlyOnceWith(links.scheme)
  })

  it("does not start an app launch or a delayed redirect from an already hidden page", () => {
    environment.page.visibilityState = "hidden"
    const cleanup = launchNavigation(links)
    expect(environment.navigate).not.toHaveBeenCalled()
    expect(environment.pageAdd).not.toHaveBeenCalled()
    cleanup()
    expectCleanedUp()
  })

  it("is safe to import and call without a browser", async () => {
    vi.stubGlobal("window", undefined)
    vi.stubGlobal("document", undefined)
    vi.stubGlobal("navigator", undefined)
    vi.resetModules()
    const server = await import("./launch")
    expect(() => server.launchNavigation(links)()).not.toThrow()
    expect(environment.navigate).not.toHaveBeenCalled()
  })
})
