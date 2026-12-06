/**
 * 按界面语言格式化距离、时长、相对时间、日期与数量（PLAN.md §10.4）。
 *
 * - 纯函数：不依赖 DOM，也不依赖 Node 专有 API；所有函数的第一个参数都是 `locale`。
 * - 距离始终用公制，中英文输出相同。
 * - 相对时间按运行环境的**本地时区**计算日历日（浏览器里就是用户所在的时区）。
 * - 除英文相对时间按方案使用 `Intl.RelativeTimeFormat` 外，其余输出都是手工拼接，
 *   不受不同 JS 引擎 ICU 数据差异的影响（以后小程序端复用时结果一致）。
 */

export type Locale = "zh-CN" | "en"

const MINUTE_MS = 60_000
const HOUR_MS = 60 * MINUTE_MS
const DAY_MS = 24 * HOUR_MS

const EN_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const
const EN_WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const
const ZH_WEEKDAYS = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"] as const

/** 非有限数（NaN、Infinity）和负数一律按 0 处理。 */
function nonNegative(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0
}

/** 数量取非负整数。 */
function toCount(value: number): number {
  return Math.round(nonNegative(value))
}

/**
 * 距离：不足 1 km 显示整数米（`850 m`）；不足 100 km 保留一位小数并去掉末尾的 `.0`
 * （`3.4 km`、`3 km`、`12.6 km`）；100 km 起取整（`128 km`）。中英文相同。
 *
 * 先按显示精度四舍五入再判断区间，所以 999.6 m → `1 km`、99.96 km → `100 km`。
 * 负数与 NaN 按 0 处理。
 */
export function formatDistance(_locale: Locale, meters: number): string {
  const m = nonNegative(meters)
  const wholeMeters = Math.round(m)
  if (wholeMeters < 1000) return `${wholeMeters} m`
  const tenthsKm = Math.round(m / 100)
  if (tenthsKm < 1000) {
    return `${tenthsKm % 10 === 0 ? tenthsKm / 10 : (tenthsKm / 10).toFixed(1)} km`
  }
  return `${Math.round(m / 1000)} km`
}

/**
 * 时长：四舍五入到分钟，最少 1 分钟（0 秒也显示 1 分钟）。
 * 中文 `42 分钟`、`1 小时 20 分`、`2 小时`；英文 `42 min`、`1 h 20 min`、`2 h`。
 * 负数与 NaN 按 0 处理。
 */
export function formatDuration(locale: Locale, seconds: number): string {
  const totalMinutes = Math.max(1, Math.round(nonNegative(seconds) / 60))
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  if (locale === "zh-CN") {
    if (hours === 0) return `${minutes} 分钟`
    return minutes === 0 ? `${hours} 小时` : `${hours} 小时 ${minutes} 分`
  }
  if (hours === 0) return `${minutes} min`
  return minutes === 0 ? `${hours} h` : `${hours} h ${minutes} min`
}

/** 本地日历日的序号：只取本地的年月日，不受夏令时导致的 23 / 25 小时影响。 */
function localDayNumber(date: Date): number {
  return Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS)
}

let enRelativeFormat: Intl.RelativeTimeFormat | undefined

function enRelative(): Intl.RelativeTimeFormat {
  enRelativeFormat ??= new Intl.RelativeTimeFormat("en", { numeric: "auto" })
  return enRelativeFormat
}

/**
 * 相对时间，`timestamp` 与 `now` 是毫秒时间戳或 Date。分档（按顺序取第一个符合的）：
 *
 * | 条件 | zh-CN | en |
 * | --- | --- | --- |
 * | 不到 1 分钟（含时钟偏差导致的未来时间） | `刚刚` | `now` |
 * | 不到 1 小时 | `5 分钟前` | `5 minutes ago` |
 * | 与 now 是同一个本地日历日 | `3 小时前` | `3 hours ago` |
 * | 前一个本地日历日 | `昨天` | `yesterday` |
 * | 2–6 个日历日之前 | `3 天前` | `3 days ago` |
 * | 更早 | `12月3日`，跨年时 `2025年12月3日` | `Dec 3`，跨年时 `Dec 3, 2025` |
 *
 * "小时前"只用于同一个日历日：例如凌晨 1:10 看 23:50 的记录显示"昨天"而不是"1 小时前"，
 * 这样"昨天 / N 天前"始终按日历日计算，不会出现"23 小时前"和"昨天"混用。
 * 英文的前五档用 `Intl.RelativeTimeFormat("en", { numeric: "auto" })` 生成。
 * 无效的时间戳返回空字符串。
 */
export function formatRelativeTime(
  locale: Locale,
  timestamp: number | Date,
  now: number | Date = Date.now(),
): string {
  const then = new Date(timestamp)
  const current = new Date(now)
  const diff = current.getTime() - then.getTime()
  if (Number.isNaN(diff)) return ""
  const zh = locale === "zh-CN"

  if (diff < MINUTE_MS) return zh ? "刚刚" : enRelative().format(0, "second")
  if (diff < HOUR_MS) {
    const minutes = Math.floor(diff / MINUTE_MS)
    return zh ? `${minutes} 分钟前` : enRelative().format(-minutes, "minute")
  }
  const days = localDayNumber(current) - localDayNumber(then)
  if (days <= 0) {
    const hours = Math.floor(diff / HOUR_MS)
    return zh ? `${hours} 小时前` : enRelative().format(-hours, "hour")
  }
  if (days < 7) {
    if (zh) return days === 1 ? "昨天" : `${days} 天前`
    return enRelative().format(-days, "day")
  }

  const year = then.getFullYear()
  const month = then.getMonth()
  const day = then.getDate()
  const sameYear = year === current.getFullYear()
  if (zh) return sameYear ? `${month + 1}月${day}日` : `${year}年${month + 1}月${day}日`
  return sameYear ? `${EN_MONTHS[month]} ${day}` : `${EN_MONTHS[month]} ${day}, ${year}`
}

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/

/**
 * 日期（天的日期字段，`YYYY-MM-DD`）：中文 `12月6日 周日`，英文 `Sun, Dec 6`。
 *
 * 按日历日期处理，不经过时区换算（不用 `new Date("2026-12-06")`，那会按 UTC 午夜解析，
 * 在 UTC 以西的时区显示成前一天）。格式不对或日期不存在（如 `2026-02-30`）时原样返回。
 */
export function formatDate(locale: Locale, isoDate: string): string {
  const match = ISO_DATE.exec(isoDate)
  if (!match) return isoDate
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = new Date(Date.UTC(year, month - 1, day))
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return isoDate
  }
  const weekday = date.getUTCDay()
  if (locale === "zh-CN") return `${month}月${day}日 ${ZH_WEEKDAYS[weekday]}`
  return `${EN_WEEKDAYS[weekday]}, ${EN_MONTHS[month - 1]} ${day}`
}

/**
 * 行程的天数与地方数：中文 `3 天 · 12 个地方`；英文 `3 days · 12 places`，1 时用单数（`1 day · 1 place`）。
 */
export function formatTripCounts(locale: Locale, days: number, places: number): string {
  const d = toCount(days)
  const p = toCount(places)
  if (locale === "zh-CN") return `${d} 天 · ${p} 个地方`
  return `${d} ${d === 1 ? "day" : "days"} · ${p} ${p === 1 ? "place" : "places"}`
}

export interface LegSummary {
  /** 秒 */
  durationS: number
  /** 米 */
  distanceM: number
  /** 是估算值（`source = "estimate"`）时为 true，文字前加"≈" */
  estimate?: boolean
}

/**
 * 路段信息（LegConnector，DESIGN.md §4.4）：`12 分钟 · 3.4 km` / `12 min · 3.4 km`；
 * 估算值在文字前加"≈"（不加空格）：`≈12 分钟 · 3.4 km`。
 */
export function formatLegSummary(
  locale: Locale,
  { durationS, distanceM, estimate = false }: LegSummary,
): string {
  const text = `${formatDuration(locale, durationS)} · ${formatDistance(locale, distanceM)}`
  return estimate ? `≈${text}` : text
}
