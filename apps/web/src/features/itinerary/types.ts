import type { Stop, TravelMode } from "@route-atlas/core"
import { Bike, BusFront, Car, Footprints, type LucideIcon } from "lucide-react"

/**
 * 行程面板组件的视图类型。数据本身用 packages/core 的 Stop / Day / TripSnapshot（POOL、TRAVEL_MODES、
 * TravelMode 也直接从 core 取）；这里只放界面自己的类型。
 */

export const MODE_ICONS: Record<TravelMode, LucideIcon> = {
  driving: Car,
  walking: Footprints,
  bicycling: Bike,
  transit: BusFront,
}

/** 智能排序至少需要的地方数（DESIGN.md §4.3） */
export const MIN_STOPS_TO_OPTIMIZE = 3

/** 卡片显示用到的字段（Stop 的子集；/dev/kit 的静态样张只给这几项也行） */
export type StopCardData = Pick<Stop, "id" | "name" | "address" | "note"> &
  Partial<Pick<Stop, "lat" | "lng">>

/** 一段路程（M6 起由路段数据提供；M2 还没有） */
export interface LegView {
  /** 秒 */
  durationS: number
  /** 米 */
  distanceM: number
  /** 估算值：文字前加"≈" */
  estimate?: boolean
}

/** 协作者（只用于"谁选中了 / 谁在拖"） */
export interface PeerInfo {
  name: string
  /** 协作者色号 0–7 */
  color: number
}

/** 在场信息（M5 起来自 awareness）：站点 id → 协作者 */
export interface PeerMaps {
  /** 被他人选中的地方 */
  selections?: Record<string, PeerInfo>
  /** 正被他人拖动的地方 */
  dragging?: Record<string, PeerInfo>
}

/** "移到…"子菜单的一项：某一天（color 为色号），或待安排（color 为 null） */
export interface MoveTarget {
  id: string
  label: string
  color: number | null
  /** 这一天已经放满（PLAN.md §5.4 每天 40 个） */
  disabled?: boolean
}

/**
 * 面板里所有交互的回调。ItineraryList 把它们接到 TripActions 与界面状态上（引用稳定，卡片可以被 memo）；
 * /dev/kit 单独陈列分区或卡片时可以只给其中一部分。
 */
export interface ItineraryHandlers {
  /** 点卡片主体：选中并展开；再点已展开的那张则收起（仍保持选中） */
  activateStop?: (stopId: string, groupId: string) => void
  /** 折叠 / 展开一天（或 POOL） */
  toggleCollapse?: (groupId: string) => void
  /** 点天标题的空白处：聚焦该天，再点一次取消 */
  toggleFocus?: (dayId: string) => void
  /** 空字符串：恢复成默认的 "Day N" */
  renameDay?: (dayId: string, title: string) => void
  /** YYYY-MM-DD；null 清除 */
  setDayDate?: (dayId: string, date: string | null) => void
  setDayMode?: (dayId: string, mode: TravelMode) => void
  setDayLock?: (dayId: string, which: "start" | "end", value: boolean) => void
  /** 已经过确认框 */
  removeDay?: (dayId: string) => void
  /** 智能排序（M6 接上；M2 不做任何事） */
  optimizeDay?: (dayId: string) => void
  /** Personal execution progress; available to viewers and never a document action. */
  startDay?: (dayId: string) => void
  renameStop?: (stopId: string, name: string) => void
  setStopNote?: (stopId: string, note: string) => void
  removeStop?: (stopId: string) => void
  /** "移到…"：放到目标那一天（或 POOL）的末尾 */
  moveStopTo?: (stopId: string, groupId: string) => void
}
