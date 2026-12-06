import type { TripSnapshot } from "@route-atlas/core"
import { useTripUi } from "./uiStore"

/**
 * 在快照里解析一天的 id：存在就用它；否则退回第一天；行程一天都没有时为 null。
 * 用于"活动的天"（PLAN.md §10.2：最近一次操作过的天，没有时为第一天）——
 * uiStore 里记的那一天可能从没设过，也可能已经被删除或被撤销掉。
 */
export function resolveDayId(snapshot: TripSnapshot, dayId: string | null): string | null {
  if (dayId !== null && snapshot.days.some((day) => day.id === dayId)) return dayId
  return snapshot.days[0]?.id ?? null
}

/** 活动的天：新加地方的默认去处 */
export function useActiveDayId(snapshot: TripSnapshot): string | null {
  const activeDayId = useTripUi((s) => s.activeDayId)
  return resolveDayId(snapshot, activeDayId)
}
