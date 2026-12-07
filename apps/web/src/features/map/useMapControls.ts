import type { TripSnapshot } from "@route-atlas/core"
import { useEffect, useRef } from "react"
import { notify } from "@/components/ui/toaster"
import { routeBounds } from "@/features/route/model"
import type { DayRoutesState } from "@/features/route/types"
import { useTripUi } from "@/features/trip/uiStore"
import { i18n } from "@/lib/i18n"
import { browserPositionToGcj02 } from "./adapters/geolocation"
import type { MapAdapter } from "./adapters/types"

export function useMapControls(
  adapter: MapAdapter | null,
  snapshot: TripSnapshot,
  dayRoutes?: DayRoutesState,
) {
  const generation = useRef(0)
  useEffect(() => {
    if (!adapter) return
    return () => {
      generation.current++
    }
  }, [adapter])
  return {
    onZoomIn: () => adapter?.flyTo({ zoom: adapter.getZoom() + 1 }, { duration: 600 }),
    onZoomOut: () => adapter?.flyTo({ zoom: adapter.getZoom() - 1 }, { duration: 600 }),
    onFitAll: () => {
      useTripUi.getState().setFocusDay(null)
      const bounds = routeBounds(snapshot, dayRoutes)
      if (bounds.length) adapter?.flyTo({ bounds }, { duration: 600 })
    },
    onLocate: () => {
      if (!adapter) return
      const request = ++generation.current
      const fail = () => {
        if (generation.current === request) notify.message(i18n.t("map.locateFailed"))
      }
      if (!navigator.geolocation) return fail()
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          if (generation.current !== request) return
          try {
            const center = browserPositionToGcj02(coords.latitude, coords.longitude)
            adapter.flyTo({ center, zoom: Math.max(15, adapter.getZoom()) }, { duration: 600 })
          } catch {
            fail()
          }
        },
        fail,
        { enableHighAccuracy: true, timeout: 10_000, maximumAge: 60_000 },
      )
    },
  }
}
