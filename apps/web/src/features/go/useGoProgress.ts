import type { Stop } from "@route-atlas/core"
import { useEffect, useMemo, useRef, useState } from "react"
import { goProgressStore, reconcileGoProgress, stepGoProgress } from "./progress"

/** The owning day view is keyed by trip/day, so loading cannot write into another day's slot. */
export function useGoProgress(tripId: string, dayId: string, stops: readonly Stop[]) {
  const [saved, setSaved] = useState(() => goProgressStore.read(tripId, dayId))
  const ids = useMemo(() => stops.map((stop) => stop.id), [stops])
  const progress = useMemo(() => reconcileGoProgress(saved.progress, ids), [saved.progress, ids])
  const latest = useRef({ ids, progress })
  latest.current = { ids, progress }

  useEffect(() => {
    // An empty intermediate snapshot should not erase the last known position (e.g. delete/undo).
    if (!ids.length) return
    const persistent = goProgressStore.save(tripId, dayId, progress)
    setSaved((previous) =>
      previous.progress === progress && previous.persistent === persistent
        ? previous
        : { progress, persistent },
    )
  }, [tripId, dayId, ids, progress])

  const step = (direction: -1 | 1, expectedStopId?: string | null) => {
    const current = latest.current
    const next = stepGoProgress(current.progress, current.ids, direction, expectedStopId)
    if (next === current.progress) return
    // Update the ref before another click and persist before a browser navigation/pagehide.
    latest.current = { ids: current.ids, progress: next }
    const persistent = goProgressStore.save(tripId, dayId, next)
    setSaved({ progress: next, persistent })
  }
  return { progress, persistent: saved.persistent, step }
}
