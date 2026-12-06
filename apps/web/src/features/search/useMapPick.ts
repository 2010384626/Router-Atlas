import { useCallback, useEffect, useRef, useState } from "react"
import { notify } from "@/components/ui/toaster"
import type { MapEvents } from "@/features/map/adapters/types"
import { useTripUi } from "@/features/trip/uiStore"
import { i18n } from "@/lib/i18n"
import type { GeoClient } from "./GeoClient"
import { type MapPickState, resolveMapPick } from "./mapPick"

export function useMapPick(client: GeoClient) {
  const [picked, setPicked] = useState<MapPickState | null>(null)
  const cancel = useRef<(() => void) | null>(null)
  useEffect(() => () => cancel.current?.(), [])

  const close = useCallback(() => {
    cancel.current?.()
    cancel.current = null
    setPicked(null)
    useTripUi.getState().setFocusDay(null)
  }, [])

  const pick = useCallback(
    (event: MapEvents["click"]) => {
      cancel.current?.()
      cancel.current = resolveMapPick(client, event, (state) => {
        setPicked(state)
        if (state.error)
          notify.message(i18n.t(state.error === "quota" ? "search.quota" : "search.error"))
      })
    },
    [client],
  )

  return { picked, pick, close }
}
