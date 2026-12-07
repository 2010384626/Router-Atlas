import type { DayRouteState } from "./model"

/** Keep unaffected DaySection props stable while another day previews a different order. */
export function shareDayRoute(
  previous: DayRouteState | undefined,
  next: DayRouteState,
): DayRouteState {
  if (!previous || previous.stops !== next.stops) return next
  for (const key of [
    "dayId",
    "mode",
    "fingerprint",
    "status",
    "preview",
    "loading",
    "offline",
    "stale",
    "hasRoad",
    "hasMock",
    "hasConnectors",
    "canRetry",
    "retryAt",
  ] as const) {
    if (previous[key] !== next[key]) return next
  }
  if (
    previous.reasons.length !== next.reasons.length ||
    previous.reasons.some((reason, index) => reason !== next.reasons[index])
  )
    return next
  if (previous.legs.length !== next.legs.length) return next
  for (const [index, result] of next.legs.entries()) {
    const before = previous.legs[index]
    if (
      !before ||
      before.fromId !== result.fromId ||
      before.toId !== result.toId ||
      before.stale !== result.stale
    )
      return next
    if (before.leg === result.leg) continue
    const a = before.leg
    const b = result.leg
    if (
      a.geometrySource !== "unavailable" ||
      b.geometrySource !== "unavailable" ||
      a.reason !== b.reason ||
      a.source !== b.source ||
      a.distanceM !== b.distanceM ||
      a.durationS !== b.durationS
    )
      return next
  }
  return previous
}
