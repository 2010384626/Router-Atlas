import { formatLegSummary, type PathLeg, type TravelMode } from "@route-atlas/core"
import { memo } from "react"
import { useTranslation } from "react-i18next"
import { Skeleton } from "@/components/ui/skeleton"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { DotLine, leadClasses } from "./layout"
import { TransitDetails } from "./TransitDetails"
import { type LegView, MODE_ICONS } from "./types"

export interface LegConnectorProps {
  /** 路段数据（M6 起提供）。没有数据也不在加载时只画点线，不显示文字和骨架 */
  leg?: LegView | PathLeg
  stale?: boolean
  mode: TravelMode
  /** 路段数据加载中：出行方式图标 + 56px 骨架条 */
  loading?: boolean
  /** 卡片有手柄列（桌面、可编辑）。只读时传 false，让点线和文字对齐到没有手柄的卡片 */
  hasHandle?: boolean
  /** 上一张卡片是展开态：它的展开区已经把点线画到了底部，这里从顶部开始画，避免两段点线重叠 */
  fromExpanded?: boolean
  /** 上 / 下方是拖拽留下的虚线占位框：点线不探进框里 */
  fromPlaceholder?: boolean
  toPlaceholder?: boolean
  /** 拖拽时让位、放下后归位用的标识（data-flip） */
  flipKey?: string
  className?: string
}

/**
 * 路段连接（DESIGN.md §4.4）：至少 24px，线路与站名可换行。左侧与序号圆心对齐的 2px 点线（该天填充色 45%），
 * 有数据时文字 caption、--ink-3，左对齐于名称，前面是 12px 的出行方式图标；估算值前加"≈"；加载中是 56px 骨架条。
 * 放在 data-day 作用域内（DaySection 已提供）。
 */
export const LegConnector = memo(function LegConnector({
  leg,
  mode,
  loading = false,
  stale = false,
  hasHandle = true,
  fromExpanded = false,
  fromPlaceholder = false,
  toPlaceholder = false,
  flipKey,
  className,
}: LegConnectorProps) {
  const { t } = useTranslation()
  const lang = useLang()
  const Icon = MODE_ICONS[mode]
  const lead = leadClasses(hasHandle)
  const showInfo = loading || leg !== undefined
  const pathLeg = leg && "geometrySource" in leg ? leg : undefined
  const estimate =
    stale || pathLeg?.source === "estimate" || Boolean(leg && "estimate" in leg && leg.estimate)
  const schematic = pathLeg?.geometrySource === "unavailable"
  const transitSteps = mode === "transit" && !schematic ? pathLeg?.transitSteps : undefined
  const label = [
    stale && t("route.cached"),
    schematic && t("route.schematicShort"),
    mode === "transit" && pathLeg?.geometrySource === "mock" && t("route.mock"),
  ]
    .filter(Boolean)
    .join(" · ")
  return (
    <div
      data-testid="leg-connector"
      data-flip={flipKey}
      data-loading={loading || undefined}
      data-estimate={estimate || undefined}
      data-stale={stale || undefined}
      data-geometry={pathLeg?.geometrySource}
      data-empty={!showInfo || undefined}
      className={cn(
        "relative z-1 flex min-h-6 min-w-0 flex-wrap items-center gap-1 text-caption text-ink-3",
        lead.text,
        className,
      )}
    >
      {/* 向上下各探出 12px，接近相邻两张卡片的序号徽标 */}
      <DotLine
        className={cn(
          lead.line,
          fromExpanded || fromPlaceholder ? "top-0" : "-top-3",
          toPlaceholder ? "bottom-0" : "-bottom-3",
        )}
      />
      {showInfo && (
        <>
          <Icon aria-hidden="true" className="size-3 shrink-0" />
          <span className="sr-only">{t(`itinerary.mode.${mode}`)}</span>
          {/* 细骨架条：白天 --surface-2 在白色面板上几乎看不见，改用 --surface-sunken */}
          {!leg ? (
            <Skeleton className="h-2 w-14 rounded-full bg-surface-sunken dark:bg-surface-2" />
          ) : (
            <span>{formatLegSummary(lang, { ...leg, estimate })}</span>
          )}
          {label && <span className="rounded-full bg-surface-sunken px-2 text-ink-2">{label}</span>}
          {transitSteps && <TransitDetails steps={transitSteps} estimate={estimate} />}
        </>
      )}
    </div>
  )
})
