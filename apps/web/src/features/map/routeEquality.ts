import type { LatLng } from "@route-atlas/core"
import type { RouteSpec } from "./adapters/types"

function samePoints(a: LatLng[] | undefined, b: LatLng[] | undefined): boolean {
  return (
    a === b ||
    Boolean(
      a &&
        b &&
        a.length === b.length &&
        a.every((point, i) => point.lat === b[i]?.lat && point.lng === b[i]?.lng),
    )
  )
}

/** Query keeps immutable road arrays shared; unchanged paths cost O(1), with no JSON allocation. */
export function samePaths(a: LatLng[][], b: LatLng[][]): boolean {
  return a === b || (a.length === b.length && a.every((path, i) => samePoints(path, b[i])))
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
              route.transitKind === other.transitKind &&
              samePoints(route.transitNodes, other.transitNodes) &&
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
