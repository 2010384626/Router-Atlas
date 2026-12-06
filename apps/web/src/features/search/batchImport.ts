import type { Place } from "@route-atlas/core"
import type { GeoClient } from "./GeoClient"
import { isGeoQuota } from "./searchUtils"

export interface BatchRowData {
  line: string
  candidates: Place[]
}

export type BatchState =
  | { status: "loading"; rows: BatchRowData[] }
  | { status: "ready"; rows: BatchRowData[] }
  | { status: "error" | "quota"; rows: BatchRowData[] }

/** Resolves all lines together; cancellation guards against late responses and ignored signals. */
export function resolveBatch(
  client: GeoClient,
  lines: string[],
  region: string,
  onState: (state: BatchState) => void,
): () => void {
  const controller = new AbortController()
  const emptyRows = lines.map((line) => ({ line, candidates: [] }))
  onState({ status: "loading", rows: emptyRows })
  Promise.resolve()
    .then(() => {
      if (controller.signal.aborted) return []
      return client.resolveBatch(lines, region, { signal: controller.signal })
    })
    .then((response) => {
      if (controller.signal.aborted) return
      onState({
        status: "ready",
        rows: lines.map((line, index) => ({
          line,
          candidates: (response[index]?.line === line
            ? response[index].candidates
            : (response.find((row) => row.line === line)?.candidates ?? [])
          ).slice(0, 3),
        })),
      })
    })
    .catch((error) => {
      if (!controller.signal.aborted) {
        onState({ status: isGeoQuota(error) ? "quota" : "error", rows: emptyRows })
      }
    })
  return () => controller.abort()
}

/** A choice is a candidate index, or -1 for Skip. This also handles repeated input lines. */
export function selectedBatchPlaces(
  rows: readonly BatchRowData[],
  choices: readonly number[],
): Place[] {
  return rows.flatMap((row, index) => {
    const candidate = row.candidates[choices[index] ?? -1]
    return candidate ? [candidate] : []
  })
}

/** Prevent double activation even before React commits the disabled button state. */
// biome-ignore lint/suspicious/noConfusingVoidType: false rejects an import; void retains the static caller contract.
export function confirmOnce(onConfirm: (places: Place[]) => boolean | void) {
  let confirmed = false
  return (places: Place[]): boolean => {
    if (confirmed || places.length === 0) return false
    confirmed = true
    try {
      if (onConfirm(places) === false) confirmed = false
      return confirmed
    } catch (error) {
      confirmed = false
      throw error
    }
  }
}
