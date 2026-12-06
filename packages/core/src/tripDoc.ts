import { nanoid } from "nanoid"
import * as Y from "yjs"
import { compareRanked, ranksBetween, ranksFor } from "./rank"
import { LIMITS, truncateCodePoints } from "./schema"
import {
  DAY_COLOR_COUNT,
  type Day,
  type LatLng,
  type Place,
  POOL,
  type Stop,
  TRAVEL_MODES,
  type TravelMode,
  type TripMeta,
  type TripSnapshot,
} from "./types"

/**
 * 行程文档（PLAN.md §5）：Yjs 文档结构的读写函数。文档是行程内容的唯一事实来源。
 *
 * 这里的导出名、参数与语义是合约（web 端按它编码）；可以新增导出，但不要改名或改变下面写明的语义。
 *
 * 文档结构（PLAN.md §5.1）：
 *   meta  : Y.Map  schemaVersion(1) / title / regionName / regionLat / regionLng / createdAt
 *   days  : Y.Map<dayId, Y.Map>  rank / title / date / mode / color / lockStart / lockEnd
 *   stops : Y.Map<stopId, Y.Map> dayId("pool" 或某个 dayId) / rank / name / address / lat / lng /
 *                                 poiId / poiSource / category / note / createdBy / createdAt
 * 每个写操作都在一个 doc.transact(fn, LOCAL_ORIGIN) 里完成（initTripDoc 例外，见其说明）。
 *
 * action 的共同约定：
 * - 先读出当前快照、校验、算好要写的全部值，再开事务写入。抛错时文档一定没有被修改
 *   （Yjs 的事务在回调抛错时会保留已经写下的部分，所以校验不能放进事务里）。
 * - 引用不存在的天或站点（例如刚被协作者删掉）时什么也不做，不抛错；addStop、moveStop 另有说明。
 * - 写入的值与文档里已有的值相同时不写（不产生更新，也不进撤销栈）。
 * - 插入位置两侧的站点（或天）rank 相同时（两个客户端并发生成了相同的 rank，按 id 区分先后），
 *   只改被插入者的 rank 放不进两者之间；这时插入点之后、与前一个 rank 相同的那几个也在同一事务里换新 rank。
 *   rank 不是合法的顺序键（不是本程序写入的）时，整组按当前顺序重新生成 rank。
 */

/** 本地写操作的 origin。撤销管理器只追踪它（远端同步与 IndexedDB 回放的更新不进撤销栈） */
export const LOCAL_ORIGIN: unique symbol = Symbol.for("route-atlas/local-origin")

/** initTripDoc 的 origin：建行程不是用户的编辑，不应被 Ctrl+Z 撤掉（撤销管理器不追踪它） */
export const INIT_ORIGIN: unique symbol = Symbol.for("route-atlas/init-origin")

export const TRIP_SCHEMA_VERSION = 1

export interface TripInit {
  title: string
  regionName: string
  regionLat: number
  regionLng: number
  /** 毫秒时间戳，默认 Date.now() */
  createdAt?: number
}

/** 新加站点的输入。名称超过 60 字、备注超过 500 字时截断；坐标存 6 位小数 */
export interface StopInput extends LatLng {
  name: string
  address: string
  poiId?: string | null
  poiSource?: string | null
  category?: string | null
  note?: string
}

export interface DayPatch {
  title?: string
  /** YYYY-MM-DD；null 清除 */
  date?: string | null
  mode?: TravelMode
  color?: number
  lockStart?: boolean
  lockEnd?: boolean
}

export interface StopPatch {
  name?: string
  note?: string
}

export interface MetaPatch {
  title?: string
  regionName?: string
  regionLat?: number
  regionLng?: number
}

/** 违反 PLAN.md §5.4 的数量上限时由 action 抛出，文档不做任何修改 */
export class TripLimitError extends Error {
  readonly kind: "days" | "stopsPerDay" | "stopsTotal"
  readonly max: number
  constructor(kind: "days" | "stopsPerDay" | "stopsTotal", max: number) {
    super(`trip limit exceeded: ${kind} (max ${max})`)
    this.name = "TripLimitError"
    this.kind = kind
    this.max = max
  }
}

// ── 内部工具 ──

type AnyMap = Y.Map<unknown>
type Entries = ReadonlyArray<readonly [string, unknown]>
interface Ranked {
  readonly id: string
  readonly rank: string
}

const metaMap = (doc: Y.Doc): AnyMap => doc.getMap<unknown>("meta")
const daysMap = (doc: Y.Doc): AnyMap => doc.getMap<unknown>("days")
const stopsMap = (doc: Y.Doc): AnyMap => doc.getMap<unknown>("stops")

const isLat = (value: unknown): value is number =>
  typeof value === "number" && value >= -90 && value <= 90
const isLng = (value: unknown): value is number =>
  typeof value === "number" && value >= -180 && value <= 180
const isTravelMode = (value: unknown): value is TravelMode =>
  (TRAVEL_MODES as readonly unknown[]).includes(value)
const isDayColor = (value: unknown): value is number =>
  Number.isInteger(value) && (value as number) >= 0 && (value as number) < DAY_COLOR_COUNT
const stringOr = (value: unknown, fallback: string): string =>
  typeof value === "string" ? value : fallback
const stringOrNull = (value: unknown): string | null => (typeof value === "string" ? value : null)
const finiteOr = (value: unknown, fallback: number): number =>
  typeof value === "number" && Number.isFinite(value) ? value : fallback

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/

/** YYYY-MM-DD 且是真实存在的日期（2026-02-30 不算） */
function isIsoDate(value: unknown): value is string {
  if (typeof value !== "string") return false
  const match = ISO_DATE.exec(value)
  if (!match) return false
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = new Date(Date.UTC(year, month - 1, day))
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  )
}

/** 校验坐标并取 6 位小数；NaN、Infinity 与超出范围的值抛 RangeError */
function coordinate(value: number, kind: "lat" | "lng"): number {
  if (!(kind === "lat" ? isLat(value) : isLng(value))) {
    throw new RangeError(`tripDoc: invalid ${kind}: ${value}`)
  }
  return Math.round(value * 1e6) / 1e6
}

/** 只写与现有值不同的字段；没有要写的就不开事务 */
function writeFields(doc: Y.Doc, map: AnyMap, entries: Entries): void {
  const changed = entries.filter(([key, value]) => map.get(key) !== value)
  if (changed.length === 0) return
  doc.transact(() => {
    for (const [key, value] of changed) map.set(key, value)
  }, LOCAL_ORIGIN)
}

function setIfChanged(map: AnyMap, key: string, value: unknown): void {
  if (map.get(key) !== value) map.set(key, value)
}

/** 给 parent 里的若干个子 Map 换 rank（只能在事务里调用） */
function setRanks(parent: AnyMap, ranks: Entries): void {
  for (const [id, rank] of ranks) {
    const child = parent.get(id)
    if (child instanceof Y.Map) setIfChanged(child, "rank", rank)
  }
}

interface Placement {
  /** 新插入的 count 个元素的 rank */
  ranks: string[]
  /** 为腾出位置需要换 rank 的已有元素：[id, 新 rank] */
  rewrites: Array<readonly [string, string]>
}

/**
 * 在 list（已按 (rank, id) 排好，不含要插入的元素）的第 index 位插入 count 个元素所需的 rank。
 * 规则见文件头"action 的共同约定"的最后一条。
 */
function planPlacement(list: readonly Ranked[], index: number, count: number): Placement {
  const before = index > 0 ? list[index - 1].rank : null
  let end = index
  if (before !== null) {
    while (end < list.length && list[end].rank === before) end++
  }
  const after = end < list.length ? list[end].rank : null
  try {
    const keys = ranksBetween(before, after, count + end - index)
    return {
      ranks: keys.slice(0, count),
      rewrites: list.slice(index, end).map((item, i) => [item.id, keys[count + i]] as const),
    }
  } catch {
    const keys = ranksFor(list.length + count)
    const rewrites: Array<readonly [string, string]> = []
    list.forEach((item, i) => {
      const key = keys[i < index ? i : i + count]
      if (key !== item.rank) rewrites.push([item.id, key])
    })
    return { ranks: keys.slice(index, index + count), rewrites }
  }
}

/** index 取整并限制在 [0, length]；没给（undefined 或 NaN）时返回 undefined */
function clampIndex(index: number | undefined, length: number): number | undefined {
  if (index === undefined || Number.isNaN(index)) return undefined
  return Math.min(Math.max(Math.trunc(index), 0), length)
}

/**
 * 移动时的目标位置（按不含被移动元素本身的列表计）。full 是目标分组的完整列表，
 * 同组移动时含被移动的元素 selfId。优先级：index → before → after → 末尾；
 * 锚点找不到时退到下一级。锚点就是自己时表示"位置不变"。
 */
function resolveIndex(
  full: readonly Ranked[],
  selfId: string,
  target: { index?: number; before?: string; after?: string },
): number {
  const length = full.some((item) => item.id === selfId) ? full.length - 1 : full.length
  const anchored = (anchorId: string | undefined, offset: 0 | 1): number | undefined => {
    if (anchorId === undefined) return undefined
    let position = 0
    for (const item of full) {
      if (item.id === anchorId) return item.id === selfId ? position : position + offset
      if (item.id !== selfId) position++
    }
    return undefined
  }
  return (
    clampIndex(target.index, length) ??
    anchored(target.before, 0) ??
    anchored(target.after, 1) ??
    length
  )
}

/** 某个分组（某一天或 POOL）当前的站点；天不存在时 undefined */
function groupStops(snapshot: TripSnapshot, groupId: string): readonly Stop[] | undefined {
  if (groupId === POOL) return snapshot.pool
  return snapshot.days.find((day) => day.id === groupId)?.stops
}

function findStop(snapshot: TripSnapshot, stopId: string): Stop | undefined {
  for (const day of snapshot.days) {
    const stop = day.stops.find((item) => item.id === stopId)
    if (stop) return stop
  }
  return snapshot.pool.find((item) => item.id === stopId)
}

function newDayEntries(rank: string, color: number): Entries {
  return [
    ["rank", rank],
    ["title", ""],
    ["date", null],
    ["mode", "driving"],
    ["color", color],
    ["lockStart", false],
    ["lockEnd", false],
  ]
}

// ── 快照 ──

type DayFields = Omit<Day, "stops">

function readMeta(map: AnyMap, prev: TripMeta | undefined): TripMeta {
  const schemaVersion = finiteOr(map.get("schemaVersion"), 0)
  const title = stringOr(map.get("title"), "")
  const regionName = stringOr(map.get("regionName"), "")
  const lat = map.get("regionLat")
  const lng = map.get("regionLng")
  const regionLat = isLat(lat) ? lat : 0
  const regionLng = isLng(lng) ? lng : 0
  const createdAt = finiteOr(map.get("createdAt"), 0)
  if (
    prev !== undefined &&
    prev.schemaVersion === schemaVersion &&
    prev.title === title &&
    prev.regionName === regionName &&
    prev.regionLat === regionLat &&
    prev.regionLng === regionLng &&
    prev.createdAt === createdAt
  ) {
    return prev
  }
  return { schemaVersion, title, regionName, regionLat, regionLng, createdAt }
}

/** 天：必须是 Y.Map 且 rank 是字符串，否则忽略（id 不能是保留字 "pool"）；其余字段缺失或不合法时用默认值 */
function readDay(id: string, value: unknown): DayFields | null {
  if (id === POOL || !(value instanceof Y.Map)) return null
  const rank: unknown = value.get("rank")
  if (typeof rank !== "string") return null
  const date: unknown = value.get("date")
  const mode: unknown = value.get("mode")
  const color: unknown = value.get("color")
  return {
    id,
    rank,
    title: stringOr(value.get("title"), ""),
    date: isIsoDate(date) ? date : null,
    mode: isTravelMode(mode) ? mode : "driving",
    color: isDayColor(color) ? color : 0,
    lockStart: value.get("lockStart") === true,
    lockEnd: value.get("lockEnd") === true,
  }
}

function sameDayFields(a: Day, b: DayFields): boolean {
  return (
    a.rank === b.rank &&
    a.title === b.title &&
    a.date === b.date &&
    a.mode === b.mode &&
    a.color === b.color &&
    a.lockStart === b.lockStart &&
    a.lockEnd === b.lockEnd
  )
}

/**
 * 站点：必须是 Y.Map，name / rank / dayId 是字符串，lat / lng 是范围内的数，否则忽略。
 * dayId 不在 days 里（天不存在，或就是 "pool"）时归入候选池。内容与 prev 相同时返回 prev。
 */
function readStop(
  id: string,
  value: unknown,
  days: ReadonlyMap<string, unknown>,
  prev: Stop | undefined,
): Stop | null {
  if (!(value instanceof Y.Map)) return null
  const rawDayId: unknown = value.get("dayId")
  const rank: unknown = value.get("rank")
  const name: unknown = value.get("name")
  const lat: unknown = value.get("lat")
  const lng: unknown = value.get("lng")
  if (
    typeof rawDayId !== "string" ||
    typeof rank !== "string" ||
    typeof name !== "string" ||
    !isLat(lat) ||
    !isLng(lng)
  ) {
    return null
  }
  const dayId = days.has(rawDayId) ? rawDayId : POOL
  const address = stringOr(value.get("address"), "")
  const poiId = stringOrNull(value.get("poiId"))
  const poiSource = stringOrNull(value.get("poiSource"))
  const category = stringOrNull(value.get("category"))
  const note = stringOr(value.get("note"), "")
  const createdBy = stringOr(value.get("createdBy"), "")
  const createdAt = finiteOr(value.get("createdAt"), 0)
  if (
    prev !== undefined &&
    prev.dayId === dayId &&
    prev.rank === rank &&
    prev.name === name &&
    prev.address === address &&
    prev.lat === lat &&
    prev.lng === lng &&
    prev.poiId === poiId &&
    prev.poiSource === poiSource &&
    prev.category === category &&
    prev.note === note &&
    prev.createdBy === createdBy &&
    prev.createdAt === createdAt
  ) {
    return prev
  }
  return {
    id,
    dayId,
    rank,
    name,
    address,
    lat,
    lng,
    poiId,
    poiSource,
    category,
    note,
    createdBy,
    createdAt,
  }
}

/** 元素逐个引用相等时返回 prev，否则返回 next */
function reuseArray<T>(prev: T[] | undefined, next: T[]): T[] {
  if (prev === undefined || prev.length !== next.length) return next
  for (let i = 0; i < next.length; i++) {
    if (prev[i] !== next[i]) return next
  }
  return prev
}

/**
 * 读出快照（PLAN.md §5.2 的派生规则）：天按 (rank, id)、站点在各自分组内按 (rank, id) 升序；
 * dayId 指向不存在的天的站点视为在候选池；字段缺失或类型不对的站点（以及没有 rank 的天）直接忽略，不抛错；
 * 天的可选字段缺失时用默认值（title ""、date null、mode "driving"、color 0、锁 false）。
 * 传入上一次的快照 prev 时，内容没变的 Stop / Day 对象（以及没变的数组）复用 prev 里的同一个引用。
 *
 * 补充：
 * - 站点的 lat / lng 超出 [-90, 90] / [-180, 180]（或不是有限数）也算类型不对，忽略。
 * - 站点可选字段的默认值：address ""、poiId / poiSource / category null、note ""、createdBy ""、createdAt 0。
 * - 天的 date 不是真实存在的 YYYY-MM-DD 时为 null；color 不是 0–7 的整数时为 0。
 * - meta 缺失的字段：schemaVersion 0（表示未初始化）、字符串 ""、数字 0。
 * - 整个快照没有任何变化时直接返回 prev 本身（可以放心在 useSyncExternalStore 的 getSnapshot 里调用）。
 */
export function toSnapshot(doc: Y.Doc, prev?: TripSnapshot | null): TripSnapshot {
  const prevDays = new Map<string, Day>()
  const prevStops = new Map<string, Stop>()
  if (prev) {
    for (const day of prev.days) {
      prevDays.set(day.id, day)
      for (const stop of day.stops) prevStops.set(stop.id, stop)
    }
    for (const stop of prev.pool) prevStops.set(stop.id, stop)
  }

  const meta = readMeta(metaMap(doc), prev?.meta)

  const dayFields: DayFields[] = []
  const groups = new Map<string, Stop[]>()
  daysMap(doc).forEach((value, id) => {
    const fields = readDay(id, value)
    if (fields === null) return
    dayFields.push(fields)
    groups.set(id, [])
  })

  const pool: Stop[] = []
  let stopCount = 0
  stopsMap(doc).forEach((value, id) => {
    const stop = readStop(id, value, groups, prevStops.get(id))
    if (stop === null) return
    const group = groups.get(stop.dayId)
    if (group) group.push(stop)
    else pool.push(stop)
    stopCount++
  })

  dayFields.sort(compareRanked)
  pool.sort(compareRanked)
  const days = dayFields.map((fields): Day => {
    const fresh = groups.get(fields.id) ?? []
    fresh.sort(compareRanked)
    const prevDay = prevDays.get(fields.id)
    const stops = reuseArray(prevDay?.stops, fresh)
    if (prevDay !== undefined && prevDay.stops === stops && sameDayFields(prevDay, fields)) {
      return prevDay
    }
    return { ...fields, stops }
  })

  const sharedDays = reuseArray(prev?.days, days)
  const sharedPool = reuseArray(prev?.pool, pool)
  if (
    prev &&
    prev.meta === meta &&
    prev.days === sharedDays &&
    prev.pool === sharedPool &&
    prev.stopCount === stopCount
  ) {
    return prev
  }
  return { meta, days: sharedDays, pool: sharedPool, stopCount }
}

// ── 行程 ──

/**
 * 在一个空文档里写入 meta 与一个 Day 1（同一事务）。服务端建行程、本地演示行程初始化时调用。
 * - 文档已经初始化过（isTripDocEmpty 为 false）时什么也不做。
 * - 事务的 origin 是 INIT_ORIGIN 而不是 LOCAL_ORIGIN：撤销管理器不追踪，Ctrl+Z 不会撤掉 Day 1。
 * - Day 1 的 title 为 ""（界面显示本地化的 "Day N"），color 0，其余字段为默认值。
 * - 标题截断到 60 字；坐标取 6 位小数，不合法时抛 RangeError。
 */
export function initTripDoc(doc: Y.Doc, init: TripInit): void {
  if (!isTripDocEmpty(doc)) return
  const regionLat = coordinate(init.regionLat, "lat")
  const regionLng = coordinate(init.regionLng, "lng")
  const createdAt = init.createdAt ?? Date.now()
  const [rank] = ranksFor(1)
  doc.transact(() => {
    const meta = metaMap(doc)
    meta.set("schemaVersion", TRIP_SCHEMA_VERSION)
    meta.set("title", truncateCodePoints(init.title, LIMITS.titleMax))
    meta.set("regionName", init.regionName)
    meta.set("regionLat", regionLat)
    meta.set("regionLng", regionLng)
    meta.set("createdAt", createdAt)
    daysMap(doc).set(nanoid(), new Y.Map<unknown>(newDayEntries(rank, 0)))
  }, INIT_ORIGIN)
}

/** 新建 Y.Doc 并 initTripDoc */
export function createTripDoc(init: TripInit): Y.Doc {
  const doc = new Y.Doc()
  initTripDoc(doc, init)
  return doc
}

/** 文档还没有被初始化（meta 里没有 schemaVersion） */
export function isTripDocEmpty(doc: Y.Doc): boolean {
  return !metaMap(doc).has("schemaVersion")
}

/** 改 meta：标题截断到 60 字；坐标取 6 位小数，不合法时抛 RangeError */
export function updateMeta(doc: Y.Doc, patch: MetaPatch): void {
  const entries: Array<readonly [string, unknown]> = []
  if (patch.title !== undefined) {
    entries.push(["title", truncateCodePoints(patch.title, LIMITS.titleMax)])
  }
  if (patch.regionName !== undefined) entries.push(["regionName", patch.regionName])
  if (patch.regionLat !== undefined) entries.push(["regionLat", coordinate(patch.regionLat, "lat")])
  if (patch.regionLng !== undefined) entries.push(["regionLng", coordinate(patch.regionLng, "lng")])
  writeFields(doc, metaMap(doc), entries)
}

// ── 天 ──

/**
 * 新增一天，放在 afterDayId 之后（不传则放在最后）。颜色取"当前未使用的最小色号"，全部用过则按天数取模。
 * 超过 30 天抛 TripLimitError。返回 dayId（nanoid）。
 * afterDayId 指向不存在的天时放在最后。新的一天 title 为 ""、date null、mode "driving"、不锁。
 */
export function addDay(doc: Y.Doc, opts?: { afterDayId?: string }): string {
  const { days } = toSnapshot(doc)
  if (days.length >= LIMITS.daysMax) throw new TripLimitError("days", LIMITS.daysMax)
  const afterIndex =
    opts?.afterDayId === undefined ? -1 : days.findIndex((day) => day.id === opts.afterDayId)
  const placement = planPlacement(days, afterIndex === -1 ? days.length : afterIndex + 1, 1)
  const used = new Set(days.map((day) => day.color))
  let color = 0
  while (color < DAY_COLOR_COUNT && used.has(color)) color++
  if (color === DAY_COLOR_COUNT) color = days.length % DAY_COLOR_COUNT
  const id = nanoid()
  doc.transact(() => {
    const map = daysMap(doc)
    setRanks(map, placement.rewrites)
    map.set(id, new Y.Map<unknown>(newDayEntries(placement.ranks[0], color)))
  }, LOCAL_ORIGIN)
  return id
}

/**
 * 改天的字段。title 截断到 60 字；date 须为真实存在的 YYYY-MM-DD 或 null，mode 须为三种出行方式之一，
 * color 须为 0–7 的整数，否则抛 RangeError（文档不变）。天不存在时什么也不做。
 */
export function updateDay(doc: Y.Doc, dayId: string, patch: DayPatch): void {
  const entries: Array<readonly [string, unknown]> = []
  if (patch.title !== undefined) {
    entries.push(["title", truncateCodePoints(patch.title, LIMITS.titleMax)])
  }
  if (patch.date !== undefined) {
    if (patch.date !== null && !isIsoDate(patch.date)) {
      throw new RangeError(`tripDoc.updateDay: invalid date: ${patch.date}`)
    }
    entries.push(["date", patch.date])
  }
  if (patch.mode !== undefined) {
    if (!isTravelMode(patch.mode)) {
      throw new RangeError(`tripDoc.updateDay: invalid mode: ${patch.mode}`)
    }
    entries.push(["mode", patch.mode])
  }
  if (patch.color !== undefined) {
    if (!isDayColor(patch.color)) {
      throw new RangeError(`tripDoc.updateDay: invalid color: ${patch.color}`)
    }
    entries.push(["color", patch.color])
  }
  if (patch.lockStart !== undefined) entries.push(["lockStart", patch.lockStart])
  if (patch.lockEnd !== undefined) entries.push(["lockEnd", patch.lockEnd])
  const day = daysMap(doc).get(dayId)
  if (day instanceof Y.Map) writeFields(doc, day, entries)
}

/** 删除一天；该天的站点在同一事务里全部移入候选池（排在候选池末尾，保持原相对顺序） */
export function removeDay(doc: Y.Doc, dayId: string): void {
  const days = daysMap(doc)
  if (dayId === POOL || !days.has(dayId)) return
  const snapshot = toSnapshot(doc)
  const moving = groupStops(snapshot, dayId) ?? []
  const placement = planPlacement(snapshot.pool, snapshot.pool.length, moving.length)
  doc.transact(() => {
    const stops = stopsMap(doc)
    setRanks(stops, placement.rewrites)
    moving.forEach((stop, i) => {
      const map = stops.get(stop.id)
      if (!(map instanceof Y.Map)) return
      map.set("dayId", POOL)
      map.set("rank", placement.ranks[i])
    })
    days.delete(dayId)
  }, LOCAL_ORIGIN)
}

/**
 * 调整天的顺序：before = 放到这一天之前；after = 放到这一天之后。
 * 两个都给时 before 优先；锚点不存在时退到另一个，都没有则放到最后；锚点是自己或位置没变时什么也不做。
 */
export function moveDay(
  doc: Y.Doc,
  dayId: string,
  target: { before?: string; after?: string },
): void {
  const { days } = toSnapshot(doc)
  const current = days.findIndex((day) => day.id === dayId)
  if (current === -1) return
  const index = resolveIndex(days, dayId, target)
  if (index === current) return
  const placement = planPlacement(
    days.filter((day) => day.id !== dayId),
    index,
    1,
  )
  doc.transact(() => {
    const map = daysMap(doc)
    setRanks(map, [...placement.rewrites, [dayId, placement.ranks[0]]])
  }, LOCAL_ORIGIN)
}

// ── 站点 ──

/**
 * 新加站点到某一天（或 POOL）。index 为插入位置（0 起，按该分组当前顺序），不传则追加到末尾。
 * 超过每天 40 个或全行程 300 个时抛 TripLimitError。返回 stopId（nanoid）。
 * - 候选池没有每组 40 个的限制，只受总数限制。
 * - 目标天不存在（例如刚被协作者删掉）时放进候选池末尾，不丢掉用户刚选的地点。
 * - index 超出范围时取最近的端点。坐标不合法时抛 RangeError。
 * - createdBy = userId，createdAt = Date.now()。
 */
export function addStop(
  doc: Y.Doc,
  input: StopInput,
  target: { dayId: string; index?: number },
  userId: string,
): string {
  const lat = coordinate(input.lat, "lat")
  const lng = coordinate(input.lng, "lng")
  const snapshot = toSnapshot(doc)
  if (snapshot.stopCount >= LIMITS.stopsTotalMax) {
    throw new TripLimitError("stopsTotal", LIMITS.stopsTotalMax)
  }
  const found = groupStops(snapshot, target.dayId)
  const dayId = found ? target.dayId : POOL
  const group = found ?? snapshot.pool
  if (dayId !== POOL && group.length >= LIMITS.stopsPerDayMax) {
    throw new TripLimitError("stopsPerDay", LIMITS.stopsPerDayMax)
  }
  const index = found ? (clampIndex(target.index, group.length) ?? group.length) : group.length
  const placement = planPlacement(group, index, 1)
  const id = nanoid()
  const entries: Entries = [
    ["dayId", dayId],
    ["rank", placement.ranks[0]],
    ["name", truncateCodePoints(input.name, LIMITS.stopNameMax)],
    ["address", input.address],
    ["lat", lat],
    ["lng", lng],
    ["poiId", input.poiId ?? null],
    ["poiSource", input.poiSource ?? null],
    ["category", input.category ?? null],
    ["note", truncateCodePoints(input.note ?? "", LIMITS.noteMax)],
    ["createdBy", userId],
    ["createdAt", Date.now()],
  ]
  doc.transact(() => {
    const stops = stopsMap(doc)
    setRanks(stops, placement.rewrites)
    stops.set(id, new Y.Map<unknown>(entries))
  }, LOCAL_ORIGIN)
  return id
}

/** 修改名称 / 备注（截断到上限）。站点不存在时什么也不做 */
export function updateStop(doc: Y.Doc, stopId: string, patch: StopPatch): void {
  const entries: Array<readonly [string, unknown]> = []
  if (patch.name !== undefined) {
    entries.push(["name", truncateCodePoints(patch.name, LIMITS.stopNameMax)])
  }
  if (patch.note !== undefined) {
    entries.push(["note", truncateCodePoints(patch.note, LIMITS.noteMax)])
  }
  const stop = stopsMap(doc).get(stopId)
  if (stop instanceof Y.Map) writeFields(doc, stop, entries)
}

/**
 * 移动站点到某一天（或 POOL）的指定位置：只改这个站点的 dayId 与 rank 两个字段。
 * 位置的给法（优先级从高到低）：index（目标分组里、不计被移动站点本身时的位置，0 起）；
 * before（放到这个站点之前）；after（放到这个站点之后）；都不给则放到末尾。
 * 移到另一天时，若目标天已满 40 个抛 TripLimitError。
 * - 同一天内移动不受 40 个的限制；候选池没有这个限制。
 * - 锚点不在目标分组里时退到下一级；锚点是被移动的站点自己表示位置不变。index 超出范围时取最近的端点。
 * - 站点或目标天不存在、或位置没有变化时什么也不做。
 */
export function moveStop(
  doc: Y.Doc,
  stopId: string,
  target: { dayId: string; index?: number; before?: string; after?: string },
): void {
  const snapshot = toSnapshot(doc)
  const stop = findStop(snapshot, stopId)
  const full = groupStops(snapshot, target.dayId)
  if (stop === undefined || full === undefined) return
  const sameGroup = stop.dayId === target.dayId
  if (!sameGroup && target.dayId !== POOL && full.length >= LIMITS.stopsPerDayMax) {
    throw new TripLimitError("stopsPerDay", LIMITS.stopsPerDayMax)
  }
  const index = resolveIndex(full, stopId, target)
  if (sameGroup && index === full.indexOf(stop)) return
  const placement = planPlacement(
    sameGroup ? full.filter((item) => item.id !== stopId) : full,
    index,
    1,
  )
  doc.transact(() => {
    const stops = stopsMap(doc)
    setRanks(stops, placement.rewrites)
    const map = stops.get(stopId)
    if (!(map instanceof Y.Map)) return
    setIfChanged(map, "dayId", target.dayId)
    setIfChanged(map, "rank", placement.ranks[0])
  }, LOCAL_ORIGIN)
}

/** 删除站点。站点不存在时什么也不做 */
export function removeStop(doc: Y.Doc, stopId: string): void {
  const stops = stopsMap(doc)
  if (!stops.has(stopId)) return
  doc.transact(() => stops.delete(stopId), LOCAL_ORIGIN)
}

/**
 * 智能排序结果：一次性重写该天这些站点的 rank（orderedStopIds 必须恰好是该天的全部站点）。
 * 天不存在、或 orderedStopIds 与该天当前的站点集合不完全一致（缺、多、重复）时抛 Error，文档不变：
 * 说明排序期间协作者改动了这一天，调用方应提示后重新排序。
 */
export function applyOrder(doc: Y.Doc, dayId: string, orderedStopIds: string[]): void {
  const group = groupStops(toSnapshot(doc), dayId)
  if (group === undefined) throw new Error(`tripDoc.applyOrder: day ${dayId} does not exist`)
  const ids = new Set(orderedStopIds)
  if (
    ids.size !== orderedStopIds.length ||
    ids.size !== group.length ||
    group.some((stop) => !ids.has(stop.id))
  ) {
    throw new Error(`tripDoc.applyOrder: orderedStopIds must be exactly the stops of day ${dayId}`)
  }
  const ranks = ranksFor(orderedStopIds.length)
  doc.transact(() => {
    setRanks(
      stopsMap(doc),
      orderedStopIds.map((id, i) => [id, ranks[i]] as const),
    )
  }, LOCAL_ORIGIN)
}

/** 撤销管理器：追踪 days 与 stops，trackedOrigins = {LOCAL_ORIGIN}，captureTimeout 500ms */
export function createUndoManager(doc: Y.Doc): Y.UndoManager {
  return new Y.UndoManager([daysMap(doc), stopsMap(doc)], {
    trackedOrigins: new Set([LOCAL_ORIGIN]),
    captureTimeout: 500,
  })
}

/** 地理服务的 Place → 新站点输入 */
export function stopInputFromPlace(place: Place): StopInput {
  return {
    name: place.name,
    address: place.address,
    lat: place.lat,
    lng: place.lng,
    poiId: place.id,
    poiSource: place.source,
    category: place.category ?? null,
  }
}
