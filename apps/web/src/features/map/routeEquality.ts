import type { LatLng } from "@route-atlas/core"
import type { RouteSpec } from "./adapters/types"

/** Query keeps immutable road arrays shared; unchanged paths cost O(1), with no JSON allocation. */
export function samePaths(a: LatLng[][], b: LatLng[][]): boolean {
  return (
    a === b ||
    (a.length === b.length &&
      a.every((path, index) => {
        const other = b[index]
        return (
          path === other ||
          (other?.length === path.length &&
            path.every((point, i) => point.lat === other[i]?.lat && point.lng === other[i]?.lng))
        )
      }))
  )
}

export function sameRoutes(a: RouteSpec[], b: RouteSpec[]): boolean {
  return (
    a === b ||
    (a.length === b.length &&
      a.every((route, index) => {
        const other = b[index]
        return (
          route === other ||
          Boolean(
            other &&
              route.id === other.id &&
              route.dayId === other.dayId &&
              route.kind === other.kind &&
              route.dimmed === other.dimmed &&
              route.arrows === other.arrows &&
              route.tone.fill === other.tone.fill &&
              route.tone.edge === other.tone.edge &&
              route.tone.on === other.tone.on &&
              samePaths(route.paths, other.paths),
          )
        )
      }))
  )
}
