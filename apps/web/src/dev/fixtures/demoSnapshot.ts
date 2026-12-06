import {
  DAY_COLOR_COUNT,
  type Day,
  POOL,
  type Stop,
  type TravelMode,
  type TripSnapshot,
} from "@route-atlas/core"
import type { TripActions } from "@/features/trip/contracts"
import { type DemoStop, type DemoTrip, demoTrip } from "./demoTrip"

/**
 * /dev/kit 用的行程快照：把 M1 的示例行程（demoTrip）换成 packages/core 的 TripSnapshot（纯数据，不经过 Yjs），
 * 外加一组在快照上做修改的纯函数，让陈列页里的完整列表可以真的拖动、改名、删除（只在页面内存里）。
 * 修改时没变的天和地方保持原来的对象（与 toSnapshot 的结构共享一致），列表的 memo 才有意义。
 * 本目录被文案检查排除：地点名称、地址、备注属于用户内容 / 地图数据。
 */

const CREATED_AT = Date.UTC(2026, 11, 6)
/** 成都天府广场（GCJ-02 近似值），作为示例行程的地图初始中心 */
const REGION = { lat: 30.657502, lng: 104.065934 }

/** 示例数据里的顺序键（只是数据，界面按数组顺序显示） */
function rankOf(i: number) {
  return `a${String(i).padStart(2, "0")}`
}

function toStop(stop: DemoStop, dayId: string, i: number, createdBy: string): Stop {
  return {
    id: stop.id,
    dayId,
    rank: rankOf(i),
    name: stop.name,
    address: stop.address,
    lat: stop.lat,
    lng: stop.lng,
    poiId: null,
    poiSource: null,
    category: stop.category ?? null,
    note: stop.note ?? "",
    createdBy,
    createdAt: CREATED_AT,
  }
}

export function snapshotFromDemo(trip: DemoTrip = demoTrip): TripSnapshot {
  const days: Day[] = trip.days.map((day, i) => ({
    id: day.id,
    rank: rankOf(i),
    title: day.title ?? "",
    date: day.date ?? null,
    mode: day.mode,
    color: day.color,
    lockStart: Boolean(day.lockStart),
    lockEnd: Boolean(day.lockEnd),
    stops: day.stops.map((stop, j) => toStop(stop, day.id, j, trip.me.id)),
  }))
  const pool = trip.pool.map((stop, j) => toStop(stop, POOL, j, trip.me.id))
  return {
    meta: {
      schemaVersion: 1,
      title: trip.title,
      regionName: trip.regionName,
      regionLat: REGION.lat,
      regionLng: REGION.lng,
      createdAt: CREATED_AT,
    },
    days,
    pool,
    stopCount: days.reduce((sum, day) => sum + day.stops.length, 0) + pool.length,
  }
}

/** 示例行程的快照（M1 的 demoTrip：3 天 + 待安排 3 个） */
export const demoSnapshot: TripSnapshot = snapshotFromDemo()

/* ───────── 在快照上做修改（纯函数） ───────── */

function groupOf(snapshot: TripSnapshot, stopId: string): string | null {
  for (const day of snapshot.days) if (day.stops.some((s) => s.id === stopId)) return day.id
  return snapshot.pool.some((s) => s.id === stopId) ? POOL : null
}

function stopsOf(snapshot: TripSnapshot, groupId: string): Stop[] | undefined {
  return groupId === POOL ? snapshot.pool : snapshot.days.find((d) => d.id === groupId)?.stops
}

function withGroup(
  snapshot: TripSnapshot,
  groupId: string,
  update: (stops: Stop[]) => Stop[],
): TripSnapshot {
  if (groupId === POOL) return { ...snapshot, pool: update(snapshot.pool) }
  return {
    ...snapshot,
    days: snapshot.days.map((day) =>
      day.id === groupId ? { ...day, stops: update(day.stops) } : day,
    ),
  }
}

function countStops(days: Day[], pool: Stop[]) {
  return days.reduce((sum, day) => sum + day.stops.length, 0) + pool.length
}

export function moveDemoStop(
  snapshot: TripSnapshot,
  stopId: string,
  target: { dayId: string; index: number },
): TripSnapshot {
  const from = groupOf(snapshot, stopId)
  const stop = from ? stopsOf(snapshot, from)?.find((s) => s.id === stopId) : undefined
  if (!from || !stop || !stopsOf(snapshot, target.dayId)) return snapshot
  const moved = from === target.dayId ? stop : { ...stop, dayId: target.dayId }
  const removed = withGroup(snapshot, from, (stops) => stops.filter((s) => s.id !== stopId))
  return withGroup(removed, target.dayId, (stops) => {
    const next = stops.slice()
    next.splice(Math.min(Math.max(target.index, 0), next.length), 0, moved)
    return next
  })
}

export function updateDemoDay(
  snapshot: TripSnapshot,
  dayId: string,
  patch: Partial<Pick<Day, "title" | "date" | "mode" | "lockStart" | "lockEnd">>,
): TripSnapshot {
  return {
    ...snapshot,
    days: snapshot.days.map((day) => (day.id === dayId ? { ...day, ...patch } : day)),
  }
}

export function updateDemoStop(
  snapshot: TripSnapshot,
  stopId: string,
  patch: Partial<Pick<Stop, "name" | "note">>,
): TripSnapshot {
  const groupId = groupOf(snapshot, stopId)
  if (!groupId) return snapshot
  return withGroup(snapshot, groupId, (stops) =>
    stops.map((stop) => (stop.id === stopId ? { ...stop, ...patch } : stop)),
  )
}

export function removeDemoStop(snapshot: TripSnapshot, stopId: string): TripSnapshot {
  const groupId = groupOf(snapshot, stopId)
  if (!groupId) return snapshot
  const next = withGroup(snapshot, groupId, (stops) => stops.filter((s) => s.id !== stopId))
  return { ...next, stopCount: countStops(next.days, next.pool) }
}

/** 删除一天：它的地方按原顺序接到待安排末尾 */
export function removeDemoDay(snapshot: TripSnapshot, dayId: string): TripSnapshot {
  const day = snapshot.days.find((d) => d.id === dayId)
  if (!day) return snapshot
  return {
    ...snapshot,
    days: snapshot.days.filter((d) => d.id !== dayId),
    pool: [...snapshot.pool, ...day.stops.map((stop) => ({ ...stop, dayId: POOL }))],
  }
}

let demoDaySeq = 0

/** 新的一天放在最后；颜色取未使用的最小色号，全部用过则按天数取模（PLAN.md §5.2） */
export function addDemoDay(snapshot: TripSnapshot, mode: TravelMode = "driving"): TripSnapshot {
  const used = new Set(snapshot.days.map((day) => day.color))
  let color = 0
  while (used.has(color) && color < DAY_COLOR_COUNT) color += 1
  if (color >= DAY_COLOR_COUNT) color = snapshot.days.length % DAY_COLOR_COUNT
  demoDaySeq += 1
  const day: Day = {
    id: `kit-day-${demoDaySeq}`,
    rank: rankOf(snapshot.days.length),
    title: "",
    date: null,
    mode,
    color,
    lockStart: false,
    lockEnd: false,
    stops: [],
  }
  return { ...snapshot, days: [...snapshot.days, day] }
}

/** 把上面的纯函数接成 TripActions（update 通常是 React 的 setState） */
export function createDemoActions(
  update: (recipe: (snapshot: TripSnapshot) => TripSnapshot) => void,
): TripActions {
  return {
    addDay: () => update((s) => addDemoDay(s)),
    renameDay: (dayId, title) => update((s) => updateDemoDay(s, dayId, { title })),
    setDayDate: (dayId, date) => update((s) => updateDemoDay(s, dayId, { date })),
    setDayMode: (dayId, mode) => update((s) => updateDemoDay(s, dayId, { mode })),
    setDayLock: (dayId, which, value) =>
      update((s) =>
        updateDemoDay(s, dayId, which === "start" ? { lockStart: value } : { lockEnd: value }),
      ),
    removeDay: (dayId) => update((s) => removeDemoDay(s, dayId)),
    renameStop: (stopId, name) => update((s) => updateDemoStop(s, stopId, { name })),
    setStopNote: (stopId, note) => update((s) => updateDemoStop(s, stopId, { note })),
    removeStop: (stopId) => update((s) => removeDemoStop(s, stopId)),
    moveStop: (stopId, target) => update((s) => moveDemoStop(s, stopId, target)),
    renameTrip: (title) => update((s) => ({ ...s, meta: { ...s.meta, title } })),
  }
}
