import type { TripSnapshot } from "@route-atlas/core"
import { onlineManager, useQueryClient } from "@tanstack/react-query"
import { useEffect, useMemo, useSyncExternalStore } from "react"
import { useTripUi } from "@/features/trip/uiStore"
import { DayRoutesController } from "./controller"
import type { DayRoutesState } from "./model"

export type { DayRoutesState } from "./model"

const subscribeOnline = (listener: () => void) => onlineManager.subscribe(listener)
const isOnline = () => onlineManager.isOnline()

export function useDayRoutes(tripId: string, snapshot: TripSnapshot): DayRoutesState {
  const client = useQueryClient()
  const controller = useMemo(() => new DayRoutesController(client), [client])
  const activeDayId = useTripUi((state) => state.activeDayId)
  const focusedDayId = useTripUi((state) => state.focusedDayId)
  const dragPreview = useTripUi((state) => state.dragPreview)
  const optimizePreview = useTripUi((state) => state.optimizePreview)
  const online = useSyncExternalStore(subscribeOnline, isOnline, () => true)
  const version = useSyncExternalStore(
    controller.subscribe,
    controller.getVersion,
    controller.getVersion,
  )
  const ui = useMemo(
    () => ({ activeDayId, focusedDayId, dragPreview, optimizePreview }),
    [activeDayId, focusedDayId, dragPreview, optimizePreview],
  )
  useEffect(() => {
    controller.update(tripId, snapshot, ui, online)
  }, [controller, tripId, snapshot, ui, online])
  useEffect(() => () => controller.dispose(), [controller])
  return useMemo(() => {
    void version
    return controller.read(tripId, snapshot, ui, online)
  }, [controller, tripId, snapshot, ui, online, version])
}
