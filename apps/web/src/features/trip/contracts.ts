import type { Day, Stop, TravelMode, TripSnapshot } from "@route-atlas/core"

/**
 * 行程编辑器里"数据层 → 界面"的合约（M2）。
 * - 数据层（features/trip：useTripDoc / useTripActions）实现 TripActions；
 * - 行程面板（features/itinerary）只通过 props 拿到 snapshot 与 actions，不直接碰 Y.Doc。
 * 这样面板可以用假快照在 /dev/kit 里单独展示。
 */

/** 拖拽、"移到…"菜单的落点：某一天或候选池（POOL）里的位置（不计被移动站点本身，0 起） */
export interface StopTarget {
  dayId: string
  index: number
}

export interface TripActions {
  addDay(): void
  renameDay(dayId: string, title: string): void
  /** YYYY-MM-DD；null 清除 */
  setDayDate(dayId: string, date: string | null): void
  setDayMode(dayId: string, mode: TravelMode): void
  setDayLock(dayId: string, which: "start" | "end", value: boolean): void
  /** 已经过确认框：站点移入候选池 */
  removeDay(dayId: string): void
  renameStop(stopId: string, name: string): void
  setStopNote(stopId: string, note: string): void
  /** 删除并给出"已删除「名称」"带撤销的提示 */
  removeStop(stopId: string): void
  moveStop(stopId: string, target: StopTarget): void
  /** owner 改标题（M2 直接写文档 meta.title；M4/M5 起经服务端） */
  renameTrip(title: string): void
}

/** 列表渲染需要的只读数据 */
export interface TripView {
  snapshot: TripSnapshot
  /** viewer：隐藏所有编辑入口 */
  readOnly: boolean
}

export type { Day, Stop, TripSnapshot }
