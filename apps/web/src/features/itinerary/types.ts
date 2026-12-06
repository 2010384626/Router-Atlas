import { Bike, Car, Footprints, type LucideIcon } from "lucide-react"

/**
 * 行程面板组件的视图类型。M1 用 dev/fixtures 的假数据（结构兼容），
 * M2 起由 packages/core 的 TripSnapshot 提供同样形状的数据。
 */

export type TravelMode = "driving" | "walking" | "bicycling"

export const TRAVEL_MODES: readonly TravelMode[] = ["driving", "walking", "bicycling"]

/** 出行方式的图标：驾车 / 步行 / 骑行 */
export const MODE_ICONS: Record<TravelMode, LucideIcon> = {
  driving: Car,
  walking: Footprints,
  bicycling: Bike,
}

/** 候选池的 id（文档里 stop.dayId 的字面量 "pool"，PLAN.md §5.1） */
export const POOL_ID = "pool"

export interface StopView {
  id: string
  name: string
  address: string
  note?: string
}

export interface LegView {
  /** 秒 */
  durationS: number
  /** 米 */
  distanceM: number
  /** 估算值：文字前加"≈" */
  estimate?: boolean
}

export interface DayView {
  id: string
  /** 每日色号 0–7 */
  color: number
  /** 用户给这一天起的名字 */
  title?: string
  /** YYYY-MM-DD */
  date?: string
  mode: TravelMode
  lockStart?: boolean
  lockEnd?: boolean
  stops: StopView[]
  /** legs[i] 是 stops[i] → stops[i+1] */
  legs: LegView[]
}

/** 协作者（只用于"谁选中了 / 谁在拖"） */
export interface PeerInfo {
  name: string
  /** 协作者色号 0–7 */
  color: number
}

/** "移到…"子菜单的一项：某一天，或待安排（color 为 null） */
export interface MoveTarget {
  id: string
  label: string
  color: number | null
}
