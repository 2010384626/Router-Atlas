import type { OptimizeResponse } from "@route-atlas/core"

/** Compare only the single optimization matrix, never later path totals. */
export function savingsMessage(result: OptimizeResponse) {
  const distance = result.before.distanceM - result.after.distanceM
  const duration = result.before.durationS - result.after.durationS
  const estimated = result.source === "estimate"
  if (!Number.isFinite(duration) || duration <= 0)
    return { key: "optimize.reordered", distance: 0, duration: 0 } as const
  if (!Number.isFinite(distance) || distance <= 0)
    return {
      key: estimated ? "optimize.successTimeEstimate" : "optimize.successTime",
      distance: 0,
      duration,
    } as const
  return {
    key: estimated ? "optimize.successEstimate" : "optimize.success",
    distance,
    duration,
  } as const
}
