import { useTranslation } from "react-i18next"
import type { MapPadding, RouteSpec } from "./adapters/types"
import { routeStroke } from "./routeStroke"

type LegendKind = RouteSpec["kind"] | "transitRide" | "transitWalk" | "transitNode"
interface LegendRow {
  kind: LegendKind
  route: RouteSpec
  captionOnly?: boolean
}

function legendRows(routes: RouteSpec[]) {
  // Prefer the foreground colour if other days also use this line type.
  const representative = (matches: RouteSpec[]) => matches.find((r) => !r.dimmed) ?? matches[0]
  const rows: LegendRow[] = []
  for (const kind of ["road", "mock", "schematic", "connector"] as const) {
    const group = routes.filter((r) => r.kind === kind)
    const plain = representative(group.filter((r) => !r.transitKind))
    if (plain) rows.push({ kind, route: plain })
    else if (kind === "mock" && group[0]) {
      // A sample-only transit group needs a source label, not a fictitious extra road stroke.
      rows.push({ kind, route: group[0], captionOnly: true })
    }
    for (const step of ["ride", "walk"] as const) {
      const route = representative(group.filter((r) => r.transitKind === step))
      if (route) rows.push({ kind: step === "ride" ? "transitRide" : "transitWalk", route })
    }
    const node = representative(group.filter((r) => r.transitNodes?.length))
    if (node) rows.push({ kind: "transitNode", route: node })
  }
  return rows
}

function LegendSample({ kind, route }: LegendRow) {
  if (kind === "transitNode") {
    return (
      <svg width="32" height="14" viewBox="0 0 32 14" aria-hidden="true" className="shrink-0">
        <circle
          cx="16"
          cy="7"
          r="6"
          fill="var(--on-brand)"
          stroke={route.tone.edge}
          strokeWidth="2"
        />
      </svg>
    )
  }
  const stroke = routeStroke(route)
  return (
    <svg
      width="32"
      height="8"
      viewBox="0 0 32 8"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
      strokeLinecap={stroke.lineCap}
      strokeDasharray={stroke.dashArray[0] ? stroke.dashArray.join(" ") : undefined}
    >
      {stroke.borderWidth > 0 && (
        <path
          d="M4 4H28"
          stroke={stroke.borderColor}
          strokeWidth={stroke.width + 2 * stroke.borderWidth}
        />
      )}
      <path d="M4 4H28" stroke={stroke.color} strokeWidth={stroke.width} />
    </svg>
  )
}

export function RouteLegend({ routes, padding }: { routes: RouteSpec[]; padding: MapPadding }) {
  const { t } = useTranslation()
  const visible = legendRows(routes)
  if (!visible.length) return null
  return (
    <section
      data-testid="route-legend"
      aria-label={t("route.legend")}
      className="pointer-events-none absolute z-map-ui flex max-w-full flex-col gap-1 rounded-sm border border-line bg-surface p-2 text-caption text-ink-2"
      style={{
        left: padding.left + 12,
        bottom: `calc(var(--drawer-live-height, ${padding.bottom}px) + 12px)`,
        maxWidth: `calc(100% - ${padding.left + padding.right + 80}px)`,
      }}
    >
      {visible.map((row) => (
        <div
          key={`${row.route.kind}:${row.kind}`}
          data-route-kind={row.kind}
          data-route-source={row.route.kind}
          className="flex items-center gap-2"
        >
          {!row.captionOnly && <LegendSample {...row} />}
          <span>{t(`route.${row.kind}`)}</span>
        </div>
      ))}
    </section>
  )
}
