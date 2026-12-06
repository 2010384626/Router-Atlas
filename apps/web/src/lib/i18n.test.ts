import { afterEach, describe, expect, it, vi } from "vitest"
import { detectLang, LANG_STORAGE_KEY, LANGS } from "./i18n"

/**
 * 语言的确定（PLAN.md §10.4）：ra.lang（用户手动选过）优先；否则按 navigator.languages 的先后顺序，
 * 取第一个能匹配的语言（zh* → zh-CN，en* → en），都不匹配时用 en。
 * "按先后顺序取第一个匹配项"是我们对方案第 2 步的解释：["en-US", "zh-CN"] 的用户首选英文，所以是 en。
 */
describe("detectLang", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("can be imported without touching the DOM", () => {
    expect(typeof document).toBe("undefined")
    expect(LANGS).toEqual(["zh-CN", "en"])
    expect(LANG_STORAGE_KEY).toBe("ra.lang")
  })

  it("prefers the stored choice over the browser languages", () => {
    expect(detectLang("en", ["zh-CN"])).toBe("en")
    expect(detectLang("zh-CN", ["en-US"])).toBe("zh-CN")
    expect(detectLang("zh-CN", [])).toBe("zh-CN")
  })

  it("ignores stored values that are not a supported language", () => {
    expect(detectLang("de", ["zh-CN"])).toBe("zh-CN")
    expect(detectLang("zh", ["en-US"])).toBe("en")
    expect(detectLang("EN", ["zh-TW"])).toBe("zh-CN")
    expect(detectLang("", ["zh-TW"])).toBe("zh-CN")
    expect(detectLang(null, ["zh-TW"])).toBe("zh-CN")
  })

  it.each([
    [["zh-TW"], "zh-CN"],
    [["zh-HK"], "zh-CN"],
    [["zh"], "zh-CN"],
    [["zh-Hant-TW"], "zh-CN"],
    [["ZH-cn"], "zh-CN"],
    [["en-US", "zh-CN"], "en"],
    [["en"], "en"],
    [["fr-FR"], "en"],
    [["fr", "zh-HK"], "zh-CN"],
    [["fr", "en-GB", "zh-CN"], "en"],
    [["ja-JP", "ko-KR"], "en"],
    [[], "en"],
  ])("navigator.languages %j → %s", (languages, expected) => {
    expect(detectLang(null, languages)).toBe(expected)
  })

  it("reads ra.lang and navigator.languages when called without arguments", () => {
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => (key === LANG_STORAGE_KEY ? "en" : null),
    })
    vi.stubGlobal("navigator", { languages: ["zh-CN"], language: "zh-CN" })
    expect(detectLang()).toBe("en")
  })

  it("falls back to navigator.language when navigator.languages is empty", () => {
    vi.stubGlobal("localStorage", { getItem: () => null })
    vi.stubGlobal("navigator", { languages: [], language: "zh-SG" })
    expect(detectLang()).toBe("zh-CN")
    // 反向再验一次，确保读的是替换后的 navigator，而不是运行测试的机器的语言
    vi.stubGlobal("navigator", { languages: [], language: "fr-FR" })
    expect(detectLang()).toBe("en")
  })

  it("ignores a localStorage that throws (blocked storage)", () => {
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("SecurityError")
      },
    })
    vi.stubGlobal("navigator", { languages: ["zh-TW"], language: "zh-TW" })
    expect(detectLang()).toBe("zh-CN")
  })
})
