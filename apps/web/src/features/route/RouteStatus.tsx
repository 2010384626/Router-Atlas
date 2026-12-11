import { AlertTriangle } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { DayRouteState } from "./types"

export interface RouteStatusProps {
  route?: DayRouteState | null
  compact?: boolean
  announce?: boolean
  onRetry?: () => void
  className?: string
}

export function RouteStatus({
  route,
  compact = false,
  announce = true,
  onRetry,
  className,
}: RouteStatusProps) {
  const { t } = useTranslation()
  if (!route || route.status === "empty") return null
  const warning =
    route.stale || route.offline || route.status === "schematic" || route.status === "partial"
  const isTransit = route.mode === "transit"
  const titleKey =
    compact && (route.status === "partial" || route.status === "schematic")
      ? "schematicShort"
      : isTransit && route.status === "road"
        ? "transit"
        : route.status
  const details = [
    route.offline ? t("route.offline") : null,
    route.reasons.includes("quota") ? t("route.quota") : null,
    route.reasons.includes("no_route") ? t("route.noRoute") : null,
    route.reasons.includes("upstream") ? t("route.unavailable") : null,
    route.stale && route.status !== "stale" ? t("route.stale") : null,
    route.hasMock && route.status !== "mock" ? t("route.mock") : null,
    route.hasRoad ? t("route.planningHint") : null,
    route.hasConnectors
      ? t(isTransit ? "route.transitConnectorHint" : "route.connectorHint")
      : null,
  ]
    .filter(Boolean)
    .join(" ")
  return (
    <div
      data-testid={compact ? "route-status-compact" : "route-status"}
      data-route-state={route.status}
      data-route-day={route.dayId}
      className={cn(
        "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-caption text-ink-2",
        className,
      )}
    >
      <div
        role={announce ? "status" : undefined}
        aria-live={announce ? "polite" : "off"}
        aria-atomic="true"
        className="flex min-w-0 items-start gap-2"
      >
        {warning && (
          <AlertTriangle aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-warning" />
        )}
        <span>
          {t(`route.${titleKey}`)}
          {!compact && details ? <span className="block">{details}</span> : null}
        </span>
      </div>
      {!compact && onRetry && warning && (
        <Button
          size="sm"
          variant="text"
          data-testid="route-retry"
          disabled={!route.canRetry}
          onClick={onRetry}
        >
          {t("route.retry")}
        </Button>
      )}
    </div>
  )
}
