import { formatDate, formatLegSummary } from "@route-atlas/core"
import { CalendarDays, Ellipsis, PencilLine, Trash2, WandSparkles } from "lucide-react"
import { Fragment, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { IconButton } from "@/components/ui/icon-button"
import { SegmentedControl } from "@/components/ui/segmented-control"
import { Skeleton } from "@/components/ui/skeleton"
import { OptimizeButton } from "@/features/optimize/OptimizeButton"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { Collapse } from "./Collapse"
import { DayBadge } from "./DayBadge"
import { LegConnector } from "./LegConnector"
import { CollapseChevron, EmptyDropZone, SECTION_HEADER_CLASS } from "./SectionParts"
import { StopCard } from "./StopCard"
import {
  type DayView,
  MODE_ICONS,
  type MoveTarget,
  type PeerInfo,
  TRAVEL_MODES,
  type TravelMode,
} from "./types"

/** 智能排序至少需要的地方数（DESIGN.md §4.3） */
export const MIN_STOPS_TO_OPTIMIZE = 3

export interface DaySectionProps {
  day: DayView
  /** Day N 的 N（从 1 开始，按天的顺序） */
  n: number
  /** 聚焦态：标题行 --day-N-tint 底，合计文字 --day-N-text */
  focused?: boolean
  collapsed?: boolean
  readOnly?: boolean
  /** 空的一天被拖拽经过（虚线框底色变为该天的 tint）。M1 只在 /dev/kit 展示 */
  dropTarget?: boolean
  /** 这一天正在智能排序 */
  optimizing?: boolean
  /** 路段数据加载中：路段和合计显示骨架 */
  legsLoading?: boolean
  selectedStopId?: string | null
  expandedStopId?: string | null
  /** 站点 id → 选中它的协作者 */
  peerSelections?: Record<string, PeerInfo>
  /** 站点 id → 正在拖它的协作者 */
  peerDragging?: Record<string, PeerInfo>
  moveTargets?: MoveTarget[]
  onToggleFocus?: () => void
  onToggleCollapse?: () => void
  /** 出行方式变化（分段控件或菜单）。M1 由组件内部保存，同时通知外部 */
  onModeChange?: (mode: TravelMode) => void
  onLockChange?: (which: "start" | "end", value: boolean) => void
  onOptimize?: () => void
  onStopActivate?: (stopId: string) => void
  onRename?: () => void
  onSetDate?: () => void
  onDelete?: () => void
  className?: string
}

/**
 * 天分区（DESIGN.md §4.3）：48px 标题行（Day 徽标、名字与日期、合计、更多菜单、折叠箭头）；
 * 下面是站点卡片与路段连接；有站点时末尾一行是出行方式分段控件 + 智能排序按钮。
 * 根元素带 data-day，内部所有 bg-day / text-day-text 等都取这一天的颜色。
 */
export function DaySection({
  day,
  n,
  focused = false,
  collapsed = false,
  readOnly = false,
  dropTarget = false,
  optimizing = false,
  legsLoading = false,
  selectedStopId = null,
  expandedStopId = null,
  peerSelections,
  peerDragging,
  moveTargets,
  onToggleFocus,
  onToggleCollapse,
  onModeChange,
  onLockChange,
  onOptimize,
  onStopActivate,
  onRename,
  onSetDate,
  onDelete,
  className,
}: DaySectionProps) {
  const { t } = useTranslation()
  const lang = useLang()
  const [mode, setMode] = useState<TravelMode>(day.mode)
  const [lockStart, setLockStart] = useState(Boolean(day.lockStart))
  const [lockEnd, setLockEnd] = useState(Boolean(day.lockEnd))

  const dayLabel = t("common.dayN", { n })
  const stopCount = day.stops.length
  const canOptimize = stopCount >= MIN_STOPS_TO_OPTIMIZE
  const date = day.date ? formatDate(lang, day.date) : null
  const totals =
    day.legs.length > 0
      ? formatLegSummary(lang, {
          durationS: day.legs.reduce((sum, leg) => sum + leg.durationS, 0),
          distanceM: day.legs.reduce((sum, leg) => sum + leg.distanceM, 0),
          estimate: day.legs.some((leg) => leg.estimate),
        })
      : null

  const changeMode = (next: TravelMode) => {
    setMode(next)
    onModeChange?.(next)
  }
  const changeLock = (which: "start" | "end", value: boolean) => {
    if (which === "start") setLockStart(value)
    else setLockEnd(value)
    onLockChange?.(which, value)
  }
  const optimize = () => {
    if (canOptimize && !optimizing) onOptimize?.()
  }

  return (
    <section
      data-testid="day-section"
      data-day-id={day.id}
      data-day={day.color}
      data-focused={focused || undefined}
      data-collapsed={collapsed || undefined}
      className={className}
    >
      <div
        data-testid="day-section-header"
        className={cn(SECTION_HEADER_CLASS, focused ? "bg-day-tint" : "hover:bg-surface-2")}
      >
        {/* 点标题行（非按钮区域）：聚焦该天；再点一次取消 */}
        <button
          type="button"
          data-testid="day-section-focus"
          aria-pressed={focused}
          onClick={onToggleFocus}
          className="flex min-w-0 flex-1 items-center gap-2 self-stretch rounded-sm text-left"
        >
          <DayBadge n={n} />
          {(day.title || date) && (
            <span className="flex min-w-0 flex-col">
              {day.title && <span className="ellipsis text-heading text-ink">{day.title}</span>}
              {date && <span className="ellipsis text-caption text-ink-3">{date}</span>}
            </span>
          )}
          <span className="min-w-0 flex-1" />
          {legsLoading && stopCount > 1 ? (
            <Skeleton className="h-2 w-14 shrink-0 rounded-full bg-surface-sunken dark:bg-surface-2" />
          ) : (
            totals && (
              <span
                data-testid="day-section-totals"
                className={cn(
                  "shrink-0 whitespace-nowrap text-caption transition-colors duration-120 ease-ra",
                  focused ? "text-day-text" : "text-ink-2",
                )}
              >
                {totals}
              </span>
            )
          )}
        </button>
        <div className="flex shrink-0 items-center">
          {!readOnly && (
            <DayMenu
              mode={mode}
              canOptimize={canOptimize && !optimizing}
              onModeChange={changeMode}
              onOptimize={optimize}
              onRename={onRename}
              onSetDate={onSetDate}
              onDelete={onDelete}
            />
          )}
          <IconButton
            label={
              collapsed
                ? t("a11y.expandDay", { day: dayLabel })
                : t("a11y.collapseDay", { day: dayLabel })
            }
            size="sm"
            aria-expanded={!collapsed}
            data-testid="day-section-collapse"
            onClick={onToggleCollapse}
          >
            <CollapseChevron collapsed={collapsed} />
          </IconButton>
        </div>
      </div>

      <Collapse open={!collapsed}>
        {stopCount === 0 ? (
          !readOnly && (
            <EmptyDropZone tone="day" dropTarget={dropTarget} testId="day-empty" className="mt-1">
              {t("itinerary.emptyDay")}
            </EmptyDropZone>
          )
        ) : (
          <>
            <div data-testid="day-section-stops">
              {day.stops.map((stop, i) => {
                const prev = day.stops[i - 1]
                return (
                  <Fragment key={stop.id}>
                    {prev && (
                      <LegConnector
                        leg={day.legs[i - 1]}
                        mode={mode}
                        loading={legsLoading}
                        hasHandle={!readOnly}
                        fromExpanded={prev.id === expandedStopId}
                      />
                    )}
                    <StopCard
                      stop={stop}
                      index={i + 1}
                      selected={stop.id === selectedStopId}
                      expanded={stop.id === expandedStopId}
                      peer={peerSelections?.[stop.id]}
                      draggingBy={peerDragging?.[stop.id]}
                      readOnly={readOnly}
                      first={i === 0}
                      last={i === stopCount - 1}
                      lockStart={lockStart}
                      lockEnd={lockEnd}
                      onLockStartChange={(value) => changeLock("start", value)}
                      onLockEndChange={(value) => changeLock("end", value)}
                      connectBelow={i < stopCount - 1}
                      moveTargets={moveTargets}
                      currentTargetId={day.id}
                      onActivate={() => onStopActivate?.(stop.id)}
                    />
                  </Fragment>
                )
              })}
            </div>
            {!readOnly && (
              <div
                data-testid="day-section-footer"
                className="flex items-center justify-between gap-2 pt-2 pr-2 pb-1 pl-9 max-md:pl-3"
              >
                <SegmentedControl
                  size="sm"
                  value={mode}
                  onValueChange={changeMode}
                  aria-label={t("a11y.travelMode")}
                  options={TRAVEL_MODES.map((value) => {
                    const Icon = MODE_ICONS[value]
                    return {
                      value,
                      icon: <Icon aria-hidden="true" className="size-3.5" />,
                      ariaLabel: t(`itinerary.mode.${value}`),
                      testId: `day-mode-${value}`,
                    }
                  })}
                />
                <OptimizeButton running={optimizing} disabled={!canOptimize} onClick={optimize} />
              </div>
            )}
          </>
        )}
      </Collapse>
    </section>
  )
}

/** 天的更多菜单：重命名、设置日期、出行方式（单选）、智能排序、删除这一天 */
function DayMenu({
  mode,
  canOptimize,
  onModeChange,
  onOptimize,
  onRename,
  onSetDate,
  onDelete,
}: {
  mode: TravelMode
  canOptimize: boolean
  onModeChange: (mode: TravelMode) => void
  onOptimize: () => void
  onRename?: () => void
  onSetDate?: () => void
  onDelete?: () => void
}) {
  const { t } = useTranslation()
  const ModeIcon = MODE_ICONS[mode]
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <IconButton label={t("a11y.moreActions")} size="sm" data-testid="day-section-more">
            <Ellipsis />
          </IconButton>
        }
      />
      <DropdownMenuContent align="end">
        <DropdownMenuItem data-testid="day-menu-rename" icon={<PencilLine />} onClick={onRename}>
          {t("itinerary.dayMenu.rename")}
        </DropdownMenuItem>
        <DropdownMenuItem
          data-testid="day-menu-set-date"
          icon={<CalendarDays />}
          onClick={onSetDate}
        >
          {t("itinerary.dayMenu.setDate")}
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger data-testid="day-menu-travel-mode" icon={<ModeIcon />}>
            {t("itinerary.dayMenu.travelMode")}
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuRadioGroup
              value={mode}
              onValueChange={(value: TravelMode) => onModeChange(value)}
            >
              {TRAVEL_MODES.map((value) => {
                const Icon = MODE_ICONS[value]
                return (
                  <DropdownMenuRadioItem
                    key={value}
                    value={value}
                    data-testid={`day-menu-mode-${value}`}
                    icon={<Icon />}
                  >
                    {t(`itinerary.mode.${value}`)}
                  </DropdownMenuRadioItem>
                )
              })}
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem
          data-testid="day-menu-optimize"
          icon={<WandSparkles />}
          disabled={!canOptimize}
          onClick={onOptimize}
        >
          {t("itinerary.dayMenu.optimize")}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          data-testid="day-menu-delete"
          icon={<Trash2 />}
          variant="danger"
          onClick={onDelete}
        >
          {t("itinerary.dayMenu.delete")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
