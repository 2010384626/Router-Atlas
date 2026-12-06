import { API_LIMITS, POOL, truncateCodePoints } from "@route-atlas/core"
import type { AddTarget } from "./AddTargetMenu"
import type { SearchTarget } from "./GeoClient"

/** Paste and direct dialog bindings share the same Unicode-safe limits as the service. */
export function normalizeBatchLines(lines: readonly string[]): string[] {
  return lines
    .map((line) => truncateCodePoints(line.trim(), API_LIMITS.resolveLineMax))
    .filter(Boolean)
    .slice(0, API_LIMITS.resolveLinesMax)
}

export function batchLinesFromPaste(text: string): string[] | null {
  return /[\r\n]/u.test(text) ? normalizeBatchLines(text.split(/\r\n|[\r\n]/u)) : null
}

/** Always offer Unscheduled, including when the trip has no days. */
export function addTargets(targets: readonly SearchTarget[]): AddTarget[] {
  return [
    ...targets
      .filter((target) => target.id !== POOL)
      .map((target): AddTarget => ({ kind: "day", ...target })),
    { kind: "pool", id: POOL },
  ]
}

/** Only the error code is surfaced. Never display an upstream error message. */
export function isGeoQuota(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false
  if ("code" in error && error.code === "GEO_QUOTA") return true
  return "error" in error && isGeoQuota(error.error)
}
