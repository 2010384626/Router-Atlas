import type { RouteSpec } from "./adapters/types"

const solid: [number, number] = [0, 0]
const schematicDash: [number, number] = [8, 8]
const walkDash: [number, number] = [4, 4]
const locationDots: [number, number] = [2, 6]

/** Shared screen-pixel style for SVG, Tencent GL and the legend. */
export function routeStroke(route: RouteSpec, connectorColor = "var(--ink-3)") {
  const connector = route.kind === "connector"
  const schematic = route.kind === "schematic"
  const walk = route.transitKind === "walk"
  return {
    color: connector ? connectorColor : route.tone.fill,
    width: connector ? 2 : walk ? 3 : schematic || route.dimmed ? 4 : 5,
    borderWidth: connector || walk ? 0 : 1,
    borderColor: route.tone.edge,
    dashArray: connector ? locationDots : schematic ? schematicDash : walk ? walkDash : solid,
    lineCap: walk ? ("butt" as const) : ("round" as const),
    showArrow: !connector && !schematic && !walk && !route.dimmed && Boolean(route.arrows),
  }
}
