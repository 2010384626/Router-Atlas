import { useCallback, useEffect, useRef } from "react"
import type * as Y from "yjs"
import { notify } from "@/components/ui/toaster"
import { cssSpring } from "@/features/itinerary/springCss"
import type { MapAdapter } from "@/features/map/adapters/types"
import { prefersReducedMotion } from "@/features/map/markerDom"
import { routeBounds } from "@/features/route/model"
import type { DayRoutesState } from "@/features/route/types"
import { useTripUi } from "@/features/trip/uiStore"
import { offerUndo } from "@/features/trip/useTripActions"
import { getTripSnapshot } from "@/features/trip/useTripSnapshot"
import { getUndoManager } from "@/features/trip/useUndoRedo"
import { api, errorCode } from "@/lib/api"
import { i18n } from "@/lib/i18n"
import { dur } from "@/lib/motion"
import { OptimizedMessage } from "./OptimizedMessage"
import { createOrderOptimizer } from "./optimizer"

export function useOptimizeDay(
  tripId: string,
  doc: Y.Doc,
  readOnly: boolean,
  adapter: MapAdapter | null,
  routes?: DayRoutesState,
) {
  const latest = useRef({ readOnly, adapter, routes })
  latest.current = { readOnly, adapter, routes }
  const optimizer = useRef<ReturnType<typeof createOrderOptimizer> | null>(null)
  useEffect(() => {
    const toastTimers = new Set<ReturnType<typeof setTimeout>>()
    const canWrite = () => !latest.current.readOnly
    const controller = createOrderOptimizer({
      tripId,
      doc,
      undoManager: getUndoManager(doc),
      canWrite,
      request: (body, signal) =>
        api("/route/optimize", {
          method: "POST",
          body: JSON.stringify(body),
          signal: AbortSignal.any([signal, AbortSignal.timeout(65_000)]),
        }),
      previewMs: () => (prefersReducedMotion() ? 0 : dur.route * 1000),
      focus: (dayId) => {
        const ui = useTripUi.getState()
        ui.setActiveDay(dayId)
        ui.setFocusDay(dayId)
        ui.setCollapsed(dayId, false)
      },
      running: (dayId) => useTripUi.setState({ optimizingDayId: dayId }),
      preview: (preview) => useTripUi.setState({ optimizePreview: preview }),
      changed: () => notify.message(i18n.t("optimize.changed")),
      unchanged: (mode) =>
        notify.message(
          i18n.t(mode === "transit" ? "optimize.noTransitImprovement" : "optimize.noImprovement"),
        ),
      failed: (error) => notify.message(i18n.t(`errors.${errorCode(error)}`)),
      committed: (result, step) => {
        const announce = () =>
          offerUndo(doc, step, <OptimizedMessage result={result} />, canWrite, true)
        if (prefersReducedMotion()) announce()
        else {
          const timer = setTimeout(() => {
            toastTimers.delete(timer)
            announce()
          }, 50)
          toastTimers.add(timer)
        }
        const dayId = useTripUi.getState().focusedDayId
        const day = getTripSnapshot(doc).days.find((item) => item.id === dayId)
        const map = latest.current.adapter
        if (day && !prefersReducedMotion()) {
          const tag = document.querySelector<HTMLElement>(
            `[data-testid="map-day-tag"][data-day-id="${CSS.escape(day.id)}"]`,
          )
          tag?.animate([{ scale: "1" }, { scale: "1.12" }, { scale: "1" }], {
            duration: cssSpring.snappy.duration,
            easing: cssSpring.snappy.easing,
          })
        }
        // Do not reclaim the camera if the user moved to another day while solving.
        if (
          day &&
          result.order.every((id, index) => id === day.stops[index]?.id) &&
          !map?.isInteracting()
        ) {
          useTripUi.getState().setActiveDay(day.id)
          map?.flyTo(
            { bounds: routeBounds(getTripSnapshot(doc), latest.current.routes, day.id) },
            { duration: 600 },
          )
        }
      },
    })
    optimizer.current = controller
    const stopUi = useTripUi.subscribe((state, previous) => {
      if (state.dragPreview && !previous.dragPreview) controller.cancel()
    })
    return () => {
      stopUi()
      for (const timer of toastTimers) clearTimeout(timer)
      controller.dispose()
      if (optimizer.current === controller) optimizer.current = null
    }
  }, [tripId, doc])
  useEffect(() => {
    if (readOnly) optimizer.current?.cancel()
  }, [readOnly])
  return useCallback((dayId: string) => {
    if (!useTripUi.getState().dragPreview) void optimizer.current?.optimize(dayId)
  }, [])
}
