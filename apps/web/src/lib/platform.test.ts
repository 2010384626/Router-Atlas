import { afterEach, describe, expect, it, vi } from "vitest"
import { detectPlatform } from "./platform"

const iphone =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1"
const android =
  "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36"
const mac =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15"

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("detectPlatform", () => {
  it.each([
    [iphone, "ios"],
    ["Mozilla/5.0 (iPad; CPU OS 17_4 like Mac OS X) Mobile/15E148", "ios"],
    ["Mozilla/5.0 (iPod touch; CPU iPhone OS 15_0 like Mac OS X)", "ios"],
    [android, "android"],
    ["Mozilla/5.0 (Linux; Android 14; Tablet) Chrome/131.0.0.0 Safari/537.36", "android"],
    ["Mozilla/5.0 (Linux; Android 12; HarmonyOS 4.0) HuaweiBrowser/14.0", "harmony"],
    ["Mozilla/5.0 (Phone; OpenHarmony 5.0) ArkWeb/4.0 Mobile HuaweiBrowser/5.0", "harmony"],
    ["Mozilla/5.0 (Linux; Android 12; HUAWEI P40) HuaweiBrowser/14.0", "android"],
    [mac, "desktop"],
    ["Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0.0.0", "desktop"],
    ["Mozilla/5.0 (X11; Linux x86_64) Firefox/133.0", "desktop"],
    ["", "desktop"],
    ["Unknown browser", "desktop"],
  ])("classifies %s as %s", (userAgent, os) => {
    expect(detectPlatform(userAgent, 0)).toEqual({ os, embedded: false })
  })

  it("recognizes an iPad's desktop UA only when multi-touch is present", () => {
    expect(detectPlatform(mac, 5)).toEqual({ os: "ios", embedded: false })
    expect(detectPlatform(mac, 1)).toEqual({ os: "desktop", embedded: false })
    expect(detectPlatform(mac, 0)).toEqual({ os: "desktop", embedded: false })
    expect(detectPlatform("Mozilla/5.0 (Windows NT 10.0; Win64; x64)", 10)).toEqual({
      os: "desktop",
      embedded: false,
    })
  })

  it.each([
    [iphone, "MicroMessenger/8.0.56"],
    [android, "MicroMessenger/8.0.56"],
    [android, "MQQBrowser/6.2 QQ/9.1.0"],
    [iphone, "QQ/9.1.0"],
    ["Mozilla/5.0 (iPad; CPU OS 17_4 like Mac OS X)", "QQHD/5.9.0"],
    [android, "DingTalk/7.6.0"],
    [iphone, "Weibo (iPhone16,1__weibo__14.12.0)"],
    ["Mozilla/5.0 (Phone; OpenHarmony 5.0)", "MicroMessenger/1.0.0"],
  ])("detects the embedded browser in %s %s", (base, suffix) => {
    expect(detectPlatform(`${base} ${suffix}`, 0).embedded).toBe(true)
  })

  it.each(["MQQBrowser/15.0", "QQBrowser/15.0", "TBS/047601", "CriOS/131.0", "Safari/604.1"])(
    "does not mistake standalone %s for an embedded browser",
    (suffix) => {
      expect(detectPlatform(`${android} ${suffix}`, 0)).toEqual({
        os: "android",
        embedded: false,
      })
    },
  )

  it("matches UA tokens case-insensitively and keeps desktop hosts classified as desktop", () => {
    expect(detectPlatform("(phone; openharmony 5.0) dingtalk/7.6.0", 0)).toEqual({
      os: "harmony",
      embedded: true,
    })
    expect(detectPlatform("Mozilla/5.0 (Windows NT 10.0) MicroMessenger/4.0", 0)).toEqual({
      os: "desktop",
      embedded: true,
    })
  })

  it("reads the current navigator, including iPad desktop-UA touch support", () => {
    vi.stubGlobal("navigator", { userAgent: mac, maxTouchPoints: 5 })
    expect(detectPlatform()).toEqual({ os: "ios", embedded: false })
    vi.stubGlobal("navigator", { userAgent: android, maxTouchPoints: 5 })
    expect(detectPlatform()).toEqual({ os: "android", embedded: false })
  })

  it("works without browser globals", () => {
    vi.stubGlobal("navigator", undefined)
    expect(detectPlatform()).toEqual({ os: "desktop", embedded: false })
  })
})
