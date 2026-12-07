import type { TripSnapshot } from "@route-atlas/core"
import { onlineManager, useQueryClient } from "@tanstack/react-query"
import { useEffect, useMemo, useSyncExternalStore } from "react"
import { DayRoutesController } from "@/features/route/controller"
import type { RouteUi } from "@/features/route/model"

const subscribeOnline = (listener: () => void) => onlineManager.subscribe(listener)
const isOnline = () => onlineManager.isOnline()
export const goRouteUi: RouteUi = {
  activeDayId: null,
  focusedDayId: null,
  dragPreview: null,
  optimizePreview: null,
}

/** Filter before the controller's first-day fallback; missing/deleted days must never fetch another. */
export function goRouteSnapshot(snapshot: TripSnapshot, dayId: string | null): TripSnapshot {
  const day = snapshot.days.find((candidate) => candidate.id === dayId)
  return { ...snapshot, days: day ? [day] : [], pool: [], stopCount: day?.stops.length ?? 0 }
}

/** Reuse the route cache, TTL, cancellation and same-source totals, without subscribing to editor UI. */
export function useGoRoutes(tripId: string, snapshot: TripSnapshot, dayId: string | null) {
  const client = useQueryClient()
  const controller = useMemo(() => new DayRoutesController(client), [client])
  const selected = useMemo(() => goRouteSnapshot(snapshot, dayId), [snapshot, dayId])
  const online = useSyncExternalStore(subscribeOnline, isOnline, () => true)
  const version = useSyncExternalStore(
    controller.subscribe,
    controller.getVersion,
    controller.getVersion,
  )
  useEffect(() => {
    controller.update(tripId, selected, goRouteUi, online)
  }, [controller, tripId, selected, online])
  useEffect(() => () => controller.dispose(), [controller])
  return useMemo(() => {
    void version
    return controller.read(tripId, selected, goRouteUi, online)
  }, [controller, tripId, selected, online, version])
}
