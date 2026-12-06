import { formatLegSummary } from "@route-atlas/core"
import { useTranslation } from "react-i18next"
import { Skeleton } from "@/components/ui/skeleton"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { DotLine, leadClasses } from "./layout"
import { type LegView, MODE_ICONS, type TravelMode } from "./types"

export interface LegConnectorProps {
  /** 路段数据；不传或 loading 时显示骨架条 */
  leg?: LegView
  mode: TravelMode
  loading?: boolean
  /** 卡片有手柄列（桌面、可编辑）。只读时传 false，让点线和文字对齐到没有手柄的卡片 */
  hasHandle?: boolean
  /** 上一张卡片是展开态：它的展开区已经把点线画到了底部，这里从顶部开始画，避免两段点线重叠 */
  fromExpanded?: boolean
  className?: string
}

/**
 * 路段连接（DESIGN.md §4.4）：高 24px。左侧与序号圆心对齐的 2px 点线（该天填充色 45%），
 * 文字 caption、--ink-3，左对齐于名称，前面是 12px 的出行方式图标；估算值前加"≈"；加载中是 56px 骨架条。
 * 放在 data-day 作用域内（DaySection 已提供）。
 */
export function LegConnector({
  leg,
  mode,
  loading = false,
  hasHandle = true,
  fromExpanded = false,
  className,
}: LegConnectorProps) {
  const { t } = useTranslation()
  const lang = useLang()
  const Icon = MODE_ICONS[mode]
  const lead = leadClasses(hasHandle)
  const pending = loading || !leg
  return (
    <div
      data-testid="leg-connector"
      data-loading={pending || undefined}
      data-estimate={leg?.estimate || undefined}
      className={cn(
        "relative z-1 flex h-6 items-center gap-1 text-caption text-ink-3",
        lead.text,
        className,
      )}
    >
      {/* 向上下各探出 12px，接近相邻两张卡片的序号徽标 */}
      <DotLine className={cn(lead.line, fromExpanded ? "top-0" : "-top-3", "-bottom-3")} />
      <Icon aria-hidden="true" className="size-3 shrink-0" />
      <span className="sr-only">{t(`itinerary.mode.${mode}`)}</span>
      {/* 细骨架条：白天 --surface-2 在白色面板上几乎看不见，改用 --surface-sunken */}
      {pending ? (
        <Skeleton className="h-2 w-14 rounded-full bg-surface-sunken dark:bg-surface-2" />
      ) : (
        <span className="whitespace-nowrap">{formatLegSummary(lang, leg)}</span>
      )}
    </div>
  )
}
