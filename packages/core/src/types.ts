/**
 * 领域类型（PLAN.md §5）。坐标一律 GCJ-02，字段名 lat / lng，存 6 位小数。
 * 纯 TypeScript：不依赖 DOM，也不依赖 Node 专有 API（将来小程序端复用）。
 */

export interface LatLng {
  lat: number
  lng: number
}

export type TravelMode = "driving" | "walking" | "bicycling"

export const TRAVEL_MODES: readonly TravelMode[] = ["driving", "walking", "bicycling"]

/** 候选池（"待安排"）在文档里的 dayId 字面量 */
export const POOL = "pool"
export type PoolId = typeof POOL

/** 每日色板的色号数量（DESIGN.md §2.4），color 取 0..DAY_COLOR_COUNT-1 */
export const DAY_COLOR_COUNT = 8

/** 协作者色的色号数量（DESIGN.md §2.5 的 --peer-0 … --peer-7），users.color 取 0..PEER_COLOR_COUNT-1 */
export const PEER_COLOR_COUNT = 8

/** 地理服务返回的地点（PLAN.md §6.3） */
export interface Place {
  id: string
  name: string
  address: string
  lat: number
  lng: number
  category?: string
  /** 例 "tencent" / "mock" */
  source: string
}

/** 文档 meta（PLAN.md §5.1） */
export interface TripMeta {
  schemaVersion: number
  title: string
  regionName: string
  regionLat: number
  regionLng: number
  createdAt: number
}

/** 快照里的站点。dayId 已经过派生规则处理：指向存在的天，或者是 POOL */
export interface Stop {
  id: string
  dayId: string
  rank: string
  name: string
  address: string
  lat: number
  lng: number
  poiId: string | null
  poiSource: string | null
  category: string | null
  note: string
  createdBy: string
  createdAt: number
}

/** 快照里的一天，stops 已按 (rank, id) 排好 */
export interface Day {
  id: string
  rank: string
  /** 用户起的名字；空字符串时界面显示 "Day N" */
  title: string
  /** YYYY-MM-DD 或 null */
  date: string | null
  mode: TravelMode
  /** 0–7 */
  color: number
  lockStart: boolean
  lockEnd: boolean
  stops: Stop[]
}

/**
 * 界面只读这个快照（PLAN.md §5.2）。toSnapshot(doc, prev) 会复用没有变化的 Day / Stop 对象
 * （引用相等），React 可以据此跳过重渲染。
 */
export interface TripSnapshot {
  meta: TripMeta
  /** 按 (rank, id) 升序 */
  days: Day[]
  /** 候选池，按 (rank, id) 升序 */
  pool: Stop[]
  /** 全部有效站点数（含候选池） */
  stopCount: number
}
