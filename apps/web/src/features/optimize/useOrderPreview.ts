import type { Day, TripSnapshot } from "@route-atlas/core"
import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react"
import { cancelFlip, captureFlip, playFlip } from "@/features/itinerary/dnd/flip"
import { prefersReducedMotion } from "@/features/map/markerDom"
import { useTripUi } from "@/features/trip/uiStore"

/** DESIGN §5.3: cards at 100 ms, numbers at 300 ms, one document commit at 700 ms. */
export function useOrderPreview(snapshot: TripSnapshot) {
  const preview = useTripUi((state) => state.optimizePreview)
  const [stage, setStage] = useState<{ preview: typeof preview; numbers: boolean } | null>(null)
  useEffect(() => {
    if (!preview) {
      setStage(null)
      return
    }
    if (prefersReducedMotion()) {
      setStage({ preview, numbers: true })
      return
    }
    const cards = setTimeout(() => setStage({ preview, numbers: false }), 100)
    const numbers = setTimeout(() => setStage({ preview, numbers: true }), 300)
    return () => {
      clearTimeout(cards)
      clearTimeout(numbers)
    }
  }, [preview])
  const active = stage?.preview === preview ? stage : null
  const displayDay = (day: Day) => {
    if (!preview || !active || preview.dayId !== day.id) return day
    const stops = new Map(day.stops.map((stop) => [stop.id, stop]))
    // A concurrent edit invalidates the whole local preview, never resurrecting a removed stop.
    if (stops.size !== preview.order.length || preview.order.some((id) => !stops.has(id)))
      return day
    return { ...day, stops: preview.order.flatMap((id) => stops.get(id) ?? []) }
  }
  const oldNumbers =
    active && !active.numbers && preview
      ? Object.fromEntries(
          (snapshot.days.find((day) => day.id === preview.dayId)?.stops ?? []).map((stop, i) => [
            stop.id,
            i + 1,
          ]),
        )
      : undefined
  return { displayDay, oldNumbers }
}

/** Also animate remote reorder and undo; the drag controller owns its own layout transitions. */
export function useOrderLayout(
  root: RefObject<HTMLDivElement | null>,
  signature: string,
  dragging: boolean,
) {
  const previous = useRef<{
    signature: string
    positions: Map<string, number>
    dragging: boolean
  } | null>(null)
  const running = useRef(new Set<Animation>())
  useLayoutEffect(() => {
    const element = root.current
    if (!element) return
    const before = previous.current
    if (dragging && !before?.dragging) cancelFlip(running.current)
    // The drag controller owns measurement while dragging. Reading all 120 card/leg
    // rects here on every keyboard/pointer step forces a second layout for no benefit.
    if (dragging && before) {
      previous.current = { ...before, signature, dragging }
      return
    }
    if (before && before.signature !== signature && !dragging && !before.dragging) {
      playFlip(element, before.positions, running.current, {
        animate: !prefersReducedMotion(),
        stagger: Boolean(useTripUi.getState().optimizePreview),
      })
    }
    previous.current = { signature, positions: captureFlip(element), dragging }
  })
  useEffect(() => () => cancelFlip(running.current), [])
}
