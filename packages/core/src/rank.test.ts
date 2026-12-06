import { describe, expect, it } from "vitest"
import { compareRanked, rankBetween, ranksBetween, ranksFor } from "./rank"

/** 第一个不满足严格递增的下标；全部递增时为 -1 */
function firstDisorder(keys: readonly string[]): number {
  for (let i = 1; i < keys.length; i++) {
    if (!(keys[i - 1] < keys[i])) return i
  }
  return -1
}

/** 固定种子的伪随机数（mulberry32），结果可复现 */
function seededRandom(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

describe("rankBetween", () => {
  it("works with open ends", () => {
    const first = rankBetween(null, null)
    const after = rankBetween(first, null)
    const before = rankBetween(null, first)
    expect(before < first).toBe(true)
    expect(first < after).toBe(true)
    const middle = rankBetween(first, after)
    expect(first < middle && middle < after).toBe(true)
  })

  it("keeps order when always inserting right after the first key (1000×)", () => {
    const keys = [rankBetween(null, null)]
    keys.push(rankBetween(keys[0], null))
    for (let i = 0; i < 1000; i++) keys.splice(1, 0, rankBetween(keys[0], keys[1]))
    expect(keys).toHaveLength(1002)
    expect(firstDisorder(keys)).toBe(-1)
  })

  it("keeps order when always inserting right before the last key (1000×)", () => {
    const keys = [rankBetween(null, null)]
    keys.push(rankBetween(keys[0], null))
    for (let i = 0; i < 1000; i++) {
      keys.splice(keys.length - 1, 0, rankBetween(keys[keys.length - 2], keys[keys.length - 1]))
    }
    expect(firstDisorder(keys)).toBe(-1)
  })

  it("keeps order when alternately adding at the front and at the back (1000×)", () => {
    const keys = [rankBetween(null, null)]
    for (let i = 0; i < 1000; i++) {
      if (i % 2 === 0) keys.unshift(rankBetween(null, keys[0]))
      else keys.push(rankBetween(keys[keys.length - 1], null))
    }
    expect(firstDisorder(keys)).toBe(-1)
  })

  it("keeps order when inserting at random positions (1000×)", () => {
    const random = seededRandom(42)
    const keys: string[] = []
    for (let i = 0; i < 1000; i++) {
      const index = Math.floor(random() * (keys.length + 1))
      keys.splice(index, 0, rankBetween(keys[index - 1] ?? null, keys[index] ?? null))
    }
    expect(firstDisorder(keys)).toBe(-1)
    // 字符串默认排序（UTF-16 码元）与生成顺序一致
    expect([...keys].sort()).toEqual(keys)
  })

  it.each([
    ["equal keys", "a0", "a0"],
    ["reversed keys", "a1", "a0"],
  ])("throws RangeError for %s", (_, before, after) => {
    expect(() => rankBetween(before, after)).toThrow(RangeError)
  })

  it.each([
    ["empty", ""],
    ["bad head", "!x"],
    ["too short for its head", "zzz"],
    ["trailing zero", "a00"],
  ])("throws RangeError for a malformed key (%s)", (_, key) => {
    expect(() => rankBetween(key, null)).toThrow(RangeError)
    expect(() => rankBetween(null, key)).toThrow(RangeError)
  })
})

describe("ranksFor / ranksBetween", () => {
  it("ranksFor(40) is strictly increasing", () => {
    const keys = ranksFor(40)
    expect(keys).toHaveLength(40)
    expect(firstDisorder(keys)).toBe(-1)
    expect(new Set(keys).size).toBe(40)
  })

  it("handles 0 and 1", () => {
    expect(ranksFor(0)).toEqual([])
    expect(ranksFor(1)).toEqual([rankBetween(null, null)])
  })

  it.each([-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY])("rejects n = %s", (n) => {
    expect(() => ranksFor(n)).toThrow(RangeError)
  })

  it("ranksBetween stays inside the bounds", () => {
    const [low, high] = ranksFor(2)
    const keys = ranksBetween(low, high, 25)
    expect(firstDisorder([low, ...keys, high])).toBe(-1)
    expect(firstDisorder(ranksBetween(null, low, 5).concat(low))).toBe(-1)
    expect(firstDisorder([high, ...ranksBetween(high, null, 5)])).toBe(-1)
    expect(() => ranksBetween(high, low, 1)).toThrow(RangeError)
  })
})

describe("compareRanked", () => {
  it("orders by rank, then by id, using plain string comparison", () => {
    // 按 localeCompare 会得到 a0 在 Zz 之前、a 在 B 之前，这里必须按码元
    const items = [
      { id: "a", rank: "a0" },
      { id: "B", rank: "a0" },
      { id: "x", rank: "Zz" },
    ]
    expect([...items].sort(compareRanked).map((item) => item.id)).toEqual(["x", "B", "a"])
    expect(compareRanked({ id: "same", rank: "a0" }, { id: "same", rank: "a0" })).toBe(0)
  })
})
