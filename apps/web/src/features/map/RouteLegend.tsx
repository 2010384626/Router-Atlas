import { useTranslation } from "react-i18next"
import type { MapPadding, RouteSpec } from "./adapters/types"

export function RouteLegend({ routes, padding }: { routes: RouteSpec[]; padding: MapPadding }) {
  const { t } = useTranslation()
  const kinds = ["road", "mock", "schematic", "connector"] as const
  const visible = kinds.filter((kind) => routes.some((route) => route.kind === kind))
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
      {visible.map((kind) => {
        const route = routes.find((route) => route.kind === kind)
        return (
          <div key={kind} data-route-kind={kind} className="flex items-center gap-2">
            <svg width="32" height="8" viewBox="0 0 32 8" aria-hidden="true" className="shrink-0">
              {kind !== "connector" && (
                <path
                  d="M2 4H30"
                  fill="none"
                  stroke={route?.tone.edge}
                  strokeWidth={kind === "schematic" ? 6 : 7}
                  strokeDasharray={kind === "schematic" ? "8 8" : undefined}
                />
              )}
              <path
                d="M2 4H30"
                fill="none"
                stroke={kind === "connector" ? "var(--ink-3)" : route?.tone.fill}
                strokeWidth={kind === "connector" ? 2 : kind === "schematic" ? 4 : 5}
                strokeDasharray={
                  kind === "connector" ? "2 6" : kind === "schematic" ? "8 8" : undefined
                }
              />
            </svg>
            <span>{t(`route.${kind}`)}</span>
          </div>
        )
      })}
    </section>
  )
}
