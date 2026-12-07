import { describe, expect, it } from "vitest"
import { en } from "@/locales/en"
import { zhCN } from "@/locales/zh-CN"
import { splitHomeTitle } from "./homeTitle"

describe("splitHomeTitle", () => {
  it.each([
    ["zh-CN", zhCN],
    ["en", en],
  ] as const)(
    "preserves %s title, highlighting and consecutive animation indices",
    (lang, copy) => {
      const parts = splitHomeTitle(copy.home.title, copy.home.titleHighlight, lang)
      const units = parts.flatMap((part) => part.units)
      expect(units.map((unit) => unit.text).join("")).toBe(copy.home.title)
      expect(
        parts
          .filter((part) => part.highlighted)
          .flatMap((part) => part.units)
          .map((unit) => unit.text)
          .join(""),
      ).toBe(copy.home.titleHighlight)
      expect(units.map((unit) => unit.index)).toEqual(units.map((_, index) => index))
      expect(units.every((unit) => lang === "en" || [...unit.text].length === 1)).toBe(true)
      expect(Math.min((units.length - 1) * 0.03, 0.3) + 0.2).toBeLessThanOrEqual(0.6)
    },
  )

  it("splits English by words and preserves spaces", () => {
    expect(
      splitHomeTitle("One  two three", "two", "en")
        .flatMap((part) => part.units)
        .map((unit) => unit.text),
    ).toEqual(["One  ", "two", " ", "three"])
  })

  it("keeps a title readable when its highlight is missing", () => {
    expect(splitHomeTitle("🌏Trip", "missing", "zh-CN")).toEqual([
      {
        highlighted: false,
        units: [
          { text: "🌏", index: 0 },
          { text: "T", index: 1 },
          { text: "r", index: 2 },
          { text: "i", index: 3 },
          { text: "p", index: 4 },
        ],
      },
    ])
    expect(splitHomeTitle("", "", "en")).toEqual([])
  })
})
