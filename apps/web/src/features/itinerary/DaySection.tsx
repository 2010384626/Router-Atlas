import {
  type Day,
  formatDate,
  formatLegSummary,
  LIMITS,
  type Stop,
  TRAVEL_MODES,
  type TravelMode,
} from "@route-atlas/core"
import { estimateLeg } from "@route-atlas/core/geo"
import { CalendarDays, Ellipsis, PencilLine, Play, Trash2, WandSparkles } from "lucide-react"
import { Fragment, memo, type ReactNode, type RefObject, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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
import { OptimizeButton } from "@/features/optimize/OptimizeButton"
import { RouteStatus } from "@/features/route/RouteStatus"
import type { DayRouteState } from "@/features/route/types"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { Collapse } from "./Collapse"
import { DayBadge } from "./DayBadge"
import { DragGhost } from "./DragGhost"
import { InlineDateInput, InlineTextInput } from "./InlineEdit"
import { LegConnector } from "./LegConnector"
import { CollapseChevron, EmptyDropZone, SECTION_HEADER_CLASS } from "./SectionParts"
import { DraggableStopCard, StopCard } from "./StopCard"
import {
  type ItineraryHandlers,
  MIN_STOPS_TO_OPTIMIZE,
  MODE_ICONS,
  type MoveTarget,
  type PeerMaps,
} from "./types"

export interface DaySectionProps {
  day: Day
  route?: DayRouteState
  onRetryRoute?: () => void
  optimizing?: boolean
  optimizeDisabled?: boolean
  structureLocked?: boolean
  previewNumbers?: Record<string, number>
  /** Day N 的 N（从 1 开始，按天的顺序） */
  n: number
  /** 聚焦态：标题行 --day-N-tint 底 */
  focused?: boolean
  collapsed?: boolean
  /** 只读角色：没有编辑操作；仍可进入个人执行模式。空的一天不显示添加提示。 */
  readOnly?: boolean
  /** 卡片可以拖动（必须在 ItineraryList 的 DndContext 里） */
  draggable?: boolean
  selectedStopId?: string | null
  expandedStopId?: string | null
  peers?: PeerMaps
  moveTargets?: MoveTarget[]
  handlers?: ItineraryHandlers
  /**
   * 拖拽经过：header = 折叠的一天的标题行（底色变为该天的 tint，放下即加到末尾）；
   * empty = 空的一天的虚线框（底色变为该天的 tint）
   */
  dropTarget?: "header" | "empty" | null
  /** 正从这一天被拖出去的地方：它两侧的点线不探进虚线占位框 */
  draggingStopId?: string | null
  /** 刚放进这一天（已折叠）的地方：浮层飞进标题行期间留一个看不见的节点给放下动画定位 */
  ghost?: Stop | null
  className?: string
}

/**
 * 天分区（DESIGN.md §4.3）：48px 标题行（Day 徽标、名字与日期、更多菜单、折叠箭头）；
 * 下面是站点卡片与路段连接；有站点时末尾一行是出行方式分段控件 + 智能排序按钮。
 * 根元素带 data-day，内部所有 bg-day / text-day-text 等都取这一天的颜色。
 * M6 的路径与路段合计由 route 传入；没有 binding 时保留 /dev/kit 静态外观。
 */
export const DaySection = memo(function DaySection({
  day,
  route,
  onRetryRoute,
  optimizing = false,
  optimizeDisabled = false,
  structureLocked = false,
  previewNumbers,
  n,
  focused = false,
  collapsed = false,
  readOnly = false,
  draggable = false,
  selectedStopId = null,
  expandedStopId = null,
  peers,
  moveTargets,
  handlers,
  dropTarget = null,
  draggingStopId = null,
  ghost = null,
  className,
}: DaySectionProps) {
  const { t } = useTranslation()
  const lang = useLang()
  const [editing, setEditing] = useState<"title" | "date" | null>(null)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const moreRef = useRef<HTMLButtonElement>(null)

  const dayN = t("common.dayN", { n })
  const label = day.title || dayN
  const stopCount = day.stops.length
  const canOptimize = stopCount >= MIN_STOPS_TO_OPTIMIZE && !optimizeDisabled && !structureLocked
  const date = day.date ? formatDate(lang, day.date) : null
  const Card = draggable ? DraggableStopCard : StopCard

  const changeMode = (mode: TravelMode) => {
    if (!structureLocked && mode !== day.mode) handlers?.setDayMode?.(day.id, mode)
  }

  let headerMain: ReactNode
  if (editing === "title" && !readOnly) {
    headerMain = (
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <DayBadge n={n} />
        <InlineTextInput
          initial={day.title}
          placeholder={dayN}
          maxLength={LIMITS.titleMax}
          ariaLabel={t("itinerary.dayTitleLabel")}
          testId="day-title-input"
          onCommit={(value) => {
            setEditing(null)
            const title = value.trim()
            if (title !== day.title) handlers?.renameDay?.(day.id, title)
          }}
          onCancel={() => setEditing(null)}
        />
      </div>
    )
  } else if (editing === "date" && !readOnly) {
    headerMain = (
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <DayBadge n={n} />
        <InlineDateInput
          initial={day.date}
          onCommit={(next) => {
            setEditing(null)
            if (next !== day.date) handlers?.setDayDate?.(day.id, next)
          }}
          onCancel={() => setEditing(null)}
        />
      </div>
    )
  } else {
    headerMain = (
      // 点标题行（非按钮区域）：聚焦该天；再点一次取消
      <button
        type="button"
        data-testid="day-section-focus"
        aria-pressed={focused}
        onClick={() => handlers?.toggleFocus?.(day.id)}
        className="flex min-w-0 flex-1 items-center gap-2 self-stretch rounded-sm text-left"
      >
        <DayBadge n={n} />
        {(day.title || date) && (
          <span className="flex min-w-0 flex-col">
            {day.title && (
              <span data-testid="day-section-title" className="ellipsis text-heading text-ink">
                {day.title}
              </span>
            )}
            {date && (
              <span data-testid="day-section-date" className="ellipsis text-caption text-ink-3">
                {date}
              </span>
            )}
          </span>
        )}
        <span className="min-w-0 flex-1" />
        {route && stopCount > 1 && (
          <span
            data-testid="day-route-total"
            className={cn("text-right text-caption", focused ? "text-day-text" : "text-ink-2")}
          >
            {formatLegSummary(lang, route.total)}
          </span>
        )}
      </button>
    )
  }

  return (
    <section
      data-testid="day-section"
      data-day-id={day.id}
      data-dnd-group={day.id}
      data-day={day.color}
      data-focused={focused || undefined}
      data-collapsed={collapsed || undefined}
      className={className}
    >
      <div
        data-testid="day-section-header"
        data-dnd-header={day.id}
        data-flip={`header:${day.id}`}
        data-drop-target={dropTarget === "header" || undefined}
        className={cn(
          SECTION_HEADER_CLASS,
          focused || dropTarget === "header" ? "bg-day-tint" : "hover:bg-surface-2",
        )}
      >
        {headerMain}
        <div className="flex shrink-0 items-center">
          {(!readOnly || handlers?.startDay) && (
            <DayMenu
              triggerRef={moreRef}
              readOnly={readOnly}
              onStartDay={handlers?.startDay ? () => handlers.startDay?.(day.id) : undefined}
              canStart={stopCount > 0 && !structureLocked}
              mode={day.mode}
              structureLocked={structureLocked}
              canOptimize={canOptimize}
              onModeChange={changeMode}
              onOptimize={() => handlers?.optimizeDay?.(day.id)}
              onRename={() => setEditing("title")}
              onSetDate={() => setEditing("date")}
              onDelete={() => setConfirmOpen(true)}
            />
          )}
          <IconButton
            label={
              collapsed
                ? t("a11y.expandDay", { day: label })
                : t("a11y.collapseDay", { day: label })
            }
            size="sm"
            aria-expanded={!collapsed}
            data-testid="day-section-collapse"
            onClick={() => handlers?.toggleCollapse?.(day.id)}
          >
            <CollapseChevron collapsed={collapsed} />
          </IconButton>
        </div>
      </div>

      {collapsed && ghost && <DragGhost stop={ghost} />}

      <Collapse open={!collapsed}>
        {stopCount === 0 ? (
          !readOnly && (
            <EmptyDropZone
              tone="day"
              groupId={day.id}
              dropTarget={dropTarget === "empty"}
              testId="day-empty"
              className="mt-1"
            >
              {t("itinerary.emptyDay")}
            </EmptyDropZone>
          )
        ) : (
          <>
            <RouteStatus route={route} onRetry={onRetryRoute} />
            <div data-testid="day-section-stops">
              {day.stops.map((stop, i) => {
                const prev = day.stops[i - 1]
                const isLast = i === stopCount - 1
                const segment = route?.legs.find(
                  (item) => item.fromId === prev?.id && item.toId === stop.id,
                )
                const leg =
                  segment?.leg ??
                  (route?.preview && prev
                    ? { ...estimateLeg(day.mode, prev, stop), estimate: true }
                    : undefined)
                return (
                  <Fragment key={stop.id}>
                    {prev && (
                      <LegConnector
                        mode={day.mode}
                        leg={leg}
                        stale={segment?.stale}
                        hasHandle={!readOnly}
                        flipKey={`leg:${stop.id}`}
                        fromExpanded={prev.id === expandedStopId}
                        fromPlaceholder={prev.id === draggingStopId}
                        toPlaceholder={stop.id === draggingStopId}
                      />
                    )}
                    <Card
                      stop={stop}
                      mode={day.mode}
                      index={previewNumbers?.[stop.id] ?? i + 1}
                      groupId={day.id}
                      selected={stop.id === selectedStopId}
                      expanded={stop.id === expandedStopId}
                      peer={peers?.dragging?.[stop.id] ?? peers?.selections?.[stop.id]}
                      draggingBy={peers?.dragging?.[stop.id]}
                      readOnly={readOnly}
                      structureLocked={structureLocked}
                      first={i === 0}
                      last={isLast}
                      lockStart={i === 0 && day.lockStart}
                      lockEnd={isLast && day.lockEnd}
                      connectBelow={!isLast}
                      moveTargets={moveTargets}
                      handlers={handlers}
                    />
                  </Fragment>
                )
              })}
            </div>
            {!readOnly && (
              <div
                data-testid="day-section-footer"
                data-flip={`footer:${day.id}`}
                data-dnd-end={day.id}
                className="flex flex-wrap items-center justify-between gap-x-2 gap-y-4 pt-2 pr-2 pb-1 pl-9 max-md:pl-3"
              >
                <SegmentedControl
                  size="sm"
                  disabled={structureLocked}
                  value={day.mode}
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
                <OptimizeButton
                  className="ms-auto"
                  running={optimizing}
                  disabled={!canOptimize}
                  onClick={() => handlers?.optimizeDay?.(day.id)}
                />
              </div>
            )}
          </>
        )}
      </Collapse>

      {!readOnly && (
        <DeleteDayDialog
          open={confirmOpen}
          onOpenChange={setConfirmOpen}
          dayLabel={label}
          count={stopCount}
          returnFocus={moreRef}
          onConfirm={() => {
            setConfirmOpen(false)
            handlers?.removeDay?.(day.id)
          }}
        />
      )}
    </section>
  )
})

/** 天的更多菜单：重命名、设置日期、出行方式（单选）、智能排序、删除这一天 */
function DayMenu({
  triggerRef,
  readOnly,
  onStartDay,
  canStart,
  mode,
  structureLocked,
  canOptimize,
  onModeChange,
  onOptimize,
  onRename,
  onSetDate,
  onDelete,
}: {
  triggerRef: RefObject<HTMLButtonElement | null>
  readOnly: boolean
  onStartDay?: () => void
  canStart: boolean
  mode: TravelMode
  structureLocked: boolean
  canOptimize: boolean
  onModeChange: (mode: TravelMode) => void
  onOptimize: () => void
  onRename: () => void
  onSetDate: () => void
  onDelete: () => void
}) {
  const { t } = useTranslation()
  const ModeIcon = MODE_ICONS[mode]
  // 重命名 / 设置日期在标题行里原地出现输入框，删除会打开确认框：菜单关闭后焦点交给它们，不还给触发按钮
  const keepFocus = useRef(false)
  const handOff = (action: () => void) => () => {
    keepFocus.current = true
    action()
  }
  return (
    <DropdownMenu
      onOpenChange={(open) => {
        if (open) keepFocus.current = false
      }}
    >
      <DropdownMenuTrigger
        render={
          <IconButton
            ref={triggerRef}
            label={t("a11y.moreActions")}
            size="sm"
            data-testid="day-section-more"
          >
            <Ellipsis />
          </IconButton>
        }
      />
      <DropdownMenuContent align="end" finalFocus={() => !keepFocus.current}>
        {onStartDay && (
          <DropdownMenuItem
            data-testid="day-menu-go"
            icon={<Play />}
            disabled={!canStart}
            onClick={handOff(onStartDay)}
          >
            {t("go.start")}
          </DropdownMenuItem>
        )}
        {!readOnly && (
          <>
            <DropdownMenuItem
              data-testid="day-menu-rename"
              icon={<PencilLine />}
              onClick={handOff(onRename)}
            >
              {t("itinerary.dayMenu.rename")}
            </DropdownMenuItem>
            <DropdownMenuItem
              data-testid="day-menu-set-date"
              icon={<CalendarDays />}
              onClick={handOff(onSetDate)}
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
                        disabled={structureLocked}
                        // 选了出行方式就完成了：关掉整个菜单（Base UI 的单选项默认不关）
                        closeOnClick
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
              disabled={structureLocked}
              icon={<Trash2 />}
              variant="danger"
              onClick={handOff(onDelete)}
            >
              {t("itinerary.dayMenu.delete")}
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * 删除一天的确认框（DESIGN.md §7）：标题"删除这一天"，说明"删除 Day 2？这一天的 3 个地方会移到待安排。"，
 * 按钮"取消"与危险样式的"删除"。这一天还没有地方时只问"删除 Day 2？"。
 */
function DeleteDayDialog({
  open,
  onOpenChange,
  dayLabel,
  count,
  returnFocus,
  onConfirm,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  dayLabel: string
  count: number
  returnFocus: RefObject<HTMLButtonElement | null>
  onConfirm: () => void
}) {
  const { t } = useTranslation()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        width={400}
        showClose={false}
        data-testid="confirm-dialog"
        finalFocus={returnFocus}
      >
        <DialogHeader className="pe-0">
          <DialogTitle>{t("itinerary.dayMenu.delete")}</DialogTitle>
          <DialogDescription>
            {count > 0
              ? t("itinerary.deleteDayConfirm", { day: dayLabel, count })
              : t("itinerary.deleteDayConfirmEmpty", { day: dayLabel })}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" data-testid="confirm-dialog-cancel" />}>
            {t("common.cancel")}
          </DialogClose>
          <Button variant="danger" data-testid="confirm-dialog-confirm" onClick={onConfirm}>
            {t("common.delete")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
