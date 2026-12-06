import { afterEach, describe, expect, it, vi } from "vitest"
import {
  formatDate,
  formatDistance,
  formatDuration,
  formatLegSummary,
  formatRelativeTime,
  formatTripCounts,
  type Locale,
} from "./format"
import * as core from "./index"

const LOCALES: Locale[] = ["zh-CN", "en"]
const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE

describe("formatDistance", () => {
  it.each([
    // PLAN.md §10.4 的示例
    [850, "850 m"],
    [3400, "3.4 km"],
    [128_000, "128 km"],
    // 不足 1 km：整数米
    [0, "0 m"],
    [0.4, "0 m"],
    [12.5, "13 m"],
    [999.4, "999 m"],
    // 先四舍五入再判断区间
    [999.5, "1 km"],
    [999.6, "1 km"],
    [1000, "1 km"],
    // 不足 100 km：一位小数，去掉末尾的 .0
    [1049, "1 km"],
    [1050, "1.1 km"],
    [3000, "3 km"],
    [3049, "3 km"],
    [3450, "3.5 km"],
    [12_600, "12.6 km"],
    [12_640, "12.6 km"],
    [12_650, "12.7 km"],
    [99_940, "99.9 km"],
    [99_949, "99.9 km"],
    // 100 km 起取整
    [99_950, "100 km"],
    [99_960, "100 km"],
    [100_000, "100 km"],
    [128_400, "128 km"],
    [128_500, "129 km"],
    [1_234_567, "1235 km"],
  ])("%s m → %s", (meters, expected) => {
    for (const locale of LOCALES) expect(formatDistance(locale, meters)).toBe(expected)
  })

  it("treats negative, NaN and infinite values as 0", () => {
    for (const locale of LOCALES) {
      expect(formatDistance(locale, -5)).toBe("0 m")
      expect(formatDistance(locale, Number.NaN)).toBe("0 m")
      expect(formatDistance(locale, Number.POSITIVE_INFINITY)).toBe("0 m")
    }
  })
})

describe("formatDuration", () => {
  it.each([
    // PLAN.md §10.4 的示例
    [42 * 60, "42 分钟", "42 min"],
    [80 * 60, "1 小时 20 分", "1 h 20 min"],
    [2 * 3600, "2 小时", "2 h"],
    // 四舍五入到分钟，最少 1 分钟
    [0, "1 分钟", "1 min"],
    [29, "1 分钟", "1 min"],
    [59.5, "1 分钟", "1 min"],
    [89, "1 分钟", "1 min"],
    [90, "2 分钟", "2 min"],
    [59 * 60, "59 分钟", "59 min"],
    // 整小时不带分钟
    [3570, "1 小时", "1 h"],
    [3599, "1 小时", "1 h"],
    [3600, "1 小时", "1 h"],
    [3629, "1 小时", "1 h"],
    [3630, "1 小时 1 分", "1 h 1 min"],
    [2 * 3600 + 5 * 60, "2 小时 5 分", "2 h 5 min"],
    [25 * 3600, "25 小时", "25 h"],
  ])("%s s → %s / %s", (seconds, zh, en) => {
    expect(formatDuration("zh-CN", seconds)).toBe(zh)
    expect(formatDuration("en", seconds)).toBe(en)
  })

  it("treats negative and NaN values as 0, i.e. the 1-minute minimum", () => {
    expect(formatDuration("zh-CN", -120)).toBe("1 分钟")
    expect(formatDuration("en", Number.NaN)).toBe("1 min")
  })
})

describe("formatRelativeTime", () => {
  // 一律用本地时间的构造函数，结果与运行环境的时区无关；12 月上旬各地都没有夏令时切换。
  const now = new Date(2026, 11, 6, 15, 0, 0)
  const ago = (ms: number) => now.getTime() - ms

  afterEach(() => {
    vi.useRealTimers()
  })

  it.each([
    ["just now", 0, "刚刚", "now"],
    ["30 seconds", 30 * SECOND, "刚刚", "now"],
    ["59.999 seconds", MINUTE - 1, "刚刚", "now"],
    ["1 minute", MINUTE, "1 分钟前", "1 minute ago"],
    ["5 minutes", 5 * MINUTE + 59 * SECOND, "5 分钟前", "5 minutes ago"],
    ["59 minutes", 59 * MINUTE, "59 分钟前", "59 minutes ago"],
    ["1 hour", HOUR, "1 小时前", "1 hour ago"],
    ["3 hours", 3 * HOUR + 30 * MINUTE, "3 小时前", "3 hours ago"],
    ["14.5 hours (00:30 today)", 14 * HOUR + 30 * MINUTE, "14 小时前", "14 hours ago"],
  ])("%s ago", (_label, ms, zh, en) => {
    expect(formatRelativeTime("zh-CN", ago(ms), now)).toBe(zh)
    expect(formatRelativeTime("en", ago(ms), now)).toBe(en)
  })

  it("treats future timestamps (clock skew) as just now", () => {
    const future = now.getTime() + 5 * MINUTE
    expect(formatRelativeTime("zh-CN", future, now)).toBe("刚刚")
    expect(formatRelativeTime("en", future, now)).toBe("now")
  })

  it.each([
    ["yesterday 23:00", new Date(2026, 11, 5, 23, 0), "昨天", "yesterday"],
    ["yesterday 00:01", new Date(2026, 11, 5, 0, 1), "昨天", "yesterday"],
    ["2 days ago, late evening", new Date(2026, 11, 4, 23, 59), "2 天前", "2 days ago"],
    ["3 days ago", new Date(2026, 11, 3, 9, 0), "3 天前", "3 days ago"],
    ["6 days ago", new Date(2026, 10, 30, 8, 0), "6 天前", "6 days ago"],
    ["7 days ago", new Date(2026, 10, 29, 20, 0), "11月29日", "Nov 29"],
    ["earlier this year", new Date(2026, 2, 8, 12, 0), "3月8日", "Mar 8"],
    ["last year", new Date(2025, 11, 3, 12, 0), "2025年12月3日", "Dec 3, 2025"],
  ])("%s → calendar-day buckets", (_label, then, zh, en) => {
    expect(formatRelativeTime("zh-CN", then, now)).toBe(zh)
    expect(formatRelativeTime("en", then, now)).toBe(en)
  })

  it("shows the month and day for older dates (PLAN example: 12月3日 / Dec 3)", () => {
    const later = new Date(2026, 11, 20, 10, 0)
    const dec3 = new Date(2026, 11, 3, 10, 0)
    expect(formatRelativeTime("zh-CN", dec3, later)).toBe("12月3日")
    expect(formatRelativeTime("en", dec3, later)).toBe("Dec 3")
  })

  it("uses hours only within the same calendar day; earlier days use yesterday", () => {
    const earlyMorning = new Date(2026, 11, 6, 1, 10)
    // 20 分钟前跨过了午夜：仍按分钟显示
    expect(formatRelativeTime("zh-CN", new Date(2026, 11, 6, 0, 50), earlyMorning)).toBe(
      "20 分钟前",
    )
    // 1 小时 15 分钟前，但在前一个日历日：显示"昨天"
    expect(formatRelativeTime("zh-CN", new Date(2026, 11, 5, 23, 55), earlyMorning)).toBe("昨天")
    expect(formatRelativeTime("en", new Date(2026, 11, 5, 23, 55), earlyMorning)).toBe("yesterday")
    // 同一天的 1 小时以上
    expect(formatRelativeTime("en", new Date(2026, 11, 6, 0, 5), earlyMorning)).toBe("1 hour ago")
  })

  it("keeps relative wording across a year boundary within 7 days", () => {
    const newYear = new Date(2027, 0, 2, 9, 0)
    expect(formatRelativeTime("zh-CN", new Date(2026, 11, 31, 18, 0), newYear)).toBe("2 天前")
    expect(formatRelativeTime("en", new Date(2027, 0, 1, 18, 0), newYear)).toBe("yesterday")
    expect(formatRelativeTime("zh-CN", new Date(2026, 11, 20, 18, 0), newYear)).toBe(
      "2026年12月20日",
    )
    expect(formatRelativeTime("en", new Date(2026, 11, 20, 18, 0), newYear)).toBe("Dec 20, 2026")
  })

  it("accepts Date objects and millisecond timestamps alike", () => {
    const then = new Date(2026, 11, 6, 14, 55)
    expect(formatRelativeTime("zh-CN", then, now)).toBe("5 分钟前")
    expect(formatRelativeTime("zh-CN", then.getTime(), now.getTime())).toBe("5 分钟前")
  })

  it("defaults now to the current time", () => {
    vi.useFakeTimers()
    vi.setSystemTime(now)
    expect(formatRelativeTime("zh-CN", ago(5 * MINUTE))).toBe("5 分钟前")
    expect(formatRelativeTime("en", ago(2 * HOUR))).toBe("2 hours ago")
  })

  it("returns an empty string for invalid timestamps", () => {
    expect(formatRelativeTime("zh-CN", Number.NaN, now)).toBe("")
    expect(formatRelativeTime("en", new Date("not a date"), now)).toBe("")
  })
})

describe("formatDate", () => {
  it.each([
    // PLAN.md §10.4 的示例
    ["2026-12-06", "12月6日 周日", "Sun, Dec 6"],
    ["2026-01-01", "1月1日 周四", "Thu, Jan 1"],
    ["2024-02-29", "2月29日 周四", "Thu, Feb 29"],
    ["2027-03-15", "3月15日 周一", "Mon, Mar 15"],
    ["2026-12-31", "12月31日 周四", "Thu, Dec 31"],
  ])("%s → %s / %s", (iso, zh, en) => {
    expect(formatDate("zh-CN", iso)).toBe(zh)
    expect(formatDate("en", iso)).toBe(en)
  })

  it("returns the input unchanged when it is not a valid YYYY-MM-DD date", () => {
    for (const input of ["", "2026-12-6", "2026/12/06", "2026-12-06T00:00:00Z", "2026-02-30"]) {
      expect(formatDate("zh-CN", input)).toBe(input)
      expect(formatDate("en", input)).toBe(input)
    }
  })
})

describe("formatTripCounts", () => {
  it.each([
    [3, 12, "3 天 · 12 个地方", "3 days · 12 places"],
    [1, 1, "1 天 · 1 个地方", "1 day · 1 place"],
    [1, 2, "1 天 · 2 个地方", "1 day · 2 places"],
    [2, 1, "2 天 · 1 个地方", "2 days · 1 place"],
    [0, 0, "0 天 · 0 个地方", "0 days · 0 places"],
  ])("%s days, %s places", (days, places, zh, en) => {
    expect(formatTripCounts("zh-CN", days, places)).toBe(zh)
    expect(formatTripCounts("en", days, places)).toBe(en)
  })

  it("clamps invalid counts to 0", () => {
    expect(formatTripCounts("en", -1, Number.NaN)).toBe("0 days · 0 places")
  })
})

describe("formatLegSummary", () => {
  it("joins duration and distance", () => {
    expect(formatLegSummary("zh-CN", { durationS: 720, distanceM: 3400 })).toBe("12 分钟 · 3.4 km")
    expect(formatLegSummary("en", { durationS: 720, distanceM: 3400 })).toBe("12 min · 3.4 km")
    expect(formatLegSummary("en", { durationS: 4800, distanceM: 128_000 })).toBe(
      "1 h 20 min · 128 km",
    )
  })

  it("prefixes estimates with ≈ (no space)", () => {
    expect(formatLegSummary("zh-CN", { durationS: 720, distanceM: 3400, estimate: true })).toBe(
      "≈12 分钟 · 3.4 km",
    )
    expect(formatLegSummary("en", { durationS: 45, distanceM: 850, estimate: true })).toBe(
      "≈1 min · 850 m",
    )
    expect(formatLegSummary("en", { durationS: 720, distanceM: 3400, estimate: false })).toBe(
      "12 min · 3.4 km",
    )
  })
})

describe("package entry", () => {
  it("re-exports the formatters from @route-atlas/core", () => {
    expect(core.formatDistance).toBe(formatDistance)
    expect(core.formatDuration).toBe(formatDuration)
    expect(core.formatRelativeTime).toBe(formatRelativeTime)
    expect(core.formatDate).toBe(formatDate)
    expect(core.formatTripCounts).toBe(formatTripCounts)
    expect(core.formatLegSummary).toBe(formatLegSummary)
  })
})
