import { create } from "zustand"
import type { DrawerSnap } from "./editorLayout"

/**
 * 行程编辑器的界面状态（PLAN.md §10.2）：选中、展开、活动的天、聚焦的天、折叠、拖拽预览。
 * 不进文档、不持久化；切换行程时 reset()。
 */
export interface DragPreview {
  /** 正在被拖动的站点 */
  stopId: string
  /** "假如现在放下"的各分组顺序：dayId（或 POOL）→ 站点 id 列表。地图（M3）据此实时重画路线 */
  groups: Record<string, string[]>
}

export interface TripUiState {
  drawerSnap: DrawerSnap
  setDrawerSnap: (snap: DrawerSnap) => void
  selectedStopId: string | null
  /** 同一时间只展开一张卡片（DESIGN.md §4.4） */
  expandedStopId: string | null
  /** 新加站点的默认去处：最近一次操作过的天；没有时为第一天（PLAN.md §10.2） */
  activeDayId: string | null
  /** 聚焦的天（DESIGN.md §5.4）：地图框选该天，其他天变淡 */
  focusedDayId: string | null
  /** 折叠的天（以及 POOL） */
  collapsed: Record<string, true>
  dragPreview: DragPreview | null
  /** M6 local-only order preview; never written into awareness or the document. */
  optimizePreview: { dayId: string; order: string[] } | null
  optimizingDayId: string | null
  /** One-shot local add effects; remote/IndexedDB additions never enqueue camera movement. */
  pendingAddedStopIds: string[]

  /** 选中并展开（再点同一张则收起但保持选中） */
  selectStop: (stopId: string | null, opts?: { expand?: boolean }) => void
  toggleExpanded: (stopId: string) => void
  setActiveDay: (dayId: string | null) => void
  toggleFocusDay: (dayId: string) => void
  setFocusDay: (dayId: string | null) => void
  setCollapsed: (id: string, collapsed: boolean) => void
  toggleCollapsed: (id: string) => void
  setDragPreview: (preview: DragPreview | null) => void
  reset: () => void
}

const initial = {
  drawerSnap: "half" as DrawerSnap,
  selectedStopId: null,
  expandedStopId: null,
  activeDayId: null,
  focusedDayId: null,
  collapsed: {},
  dragPreview: null,
  optimizePreview: null,
  optimizingDayId: null,
  pendingAddedStopIds: [],
} satisfies Partial<TripUiState>

export const useTripUi = create<TripUiState>((set) => ({
  ...initial,
  setDrawerSnap: (drawerSnap) => set({ drawerSnap }),
  selectStop: (stopId, opts) =>
    set((s) => ({
      selectedStopId: stopId,
      expandedStopId: stopId === null ? null : opts?.expand === false ? s.expandedStopId : stopId,
    })),
  toggleExpanded: (stopId) =>
    set((s) => ({
      selectedStopId: stopId,
      expandedStopId: s.expandedStopId === stopId ? null : stopId,
    })),
  setActiveDay: (dayId) => set({ activeDayId: dayId }),
  toggleFocusDay: (dayId) =>
    set((s) => ({ focusedDayId: s.focusedDayId === dayId ? null : dayId })),
  setFocusDay: (dayId) => set({ focusedDayId: dayId }),
  setCollapsed: (id, collapsed) =>
    set((s) => {
      const next = { ...s.collapsed }
      if (collapsed) next[id] = true
      else delete next[id]
      return { collapsed: next }
    }),
  toggleCollapsed: (id) =>
    set((s) => {
      const next = { ...s.collapsed }
      if (next[id]) delete next[id]
      else next[id] = true
      return { collapsed: next }
    }),
  setDragPreview: (preview) => set({ dragPreview: preview }),
  reset: () => set({ ...initial, collapsed: {} }),
}))
