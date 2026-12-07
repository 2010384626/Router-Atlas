import { DndContext } from "@dnd-kit/core"
import { LIMITS, POOL, type TripSnapshot } from "@route-atlas/core"
import { useMemo, useRef } from "react"
import { useTranslation } from "react-i18next"
import { useOrderLayout, useOrderPreview } from "@/features/optimize/useOrderPreview"
import type { DayRoutesState } from "@/features/route/types"
import type { TripActions } from "@/features/trip/contracts"
import { useTripUi } from "@/features/trip/uiStore"
import { cn } from "@/lib/utils"
import { DaySection } from "./DaySection"
import { InsertionLine } from "./DragVisuals"
import { useItineraryDnd } from "./dnd/useItineraryDnd"
import { PoolSection } from "./PoolSection"
import type { ItineraryHandlers, MoveTarget, PeerMaps } from "./types"

export interface ItineraryListProps {
  snapshot: TripSnapshot
  actions: TripActions
  /** 只读角色：隐藏拖拽手柄、更多菜单、出行方式、智能排序、空分区的添加提示 */
  readOnly?: boolean
  /** 在场信息（M5 起）：他人选中 / 正在拖动的地方 */
  peers?: PeerMaps
  dayRoutes?: DayRoutesState
  onOptimize?: (dayId: string) => void
  onStartDay?: (dayId: string) => void
  className?: string
}

/**
 * 行程列表（行程面板与手机抽屉的内容）：所有天 + 待安排，分区之间 8px，不画分隔线。
 * 自带列表内边距（上 4、左右 8、下 8，与样张一致），外层只需要提供滚动容器（dnd-kit 的自动滚动会找到它）。
 *
 * 数据只读 snapshot，写操作只经 actions；选中、展开、聚焦、折叠来自 useTripUi。
 * 天的默认名称为 "Day N"（N = 排序后的序号）。路段与合计在 M6 接入。
 * 拖拽见 dnd/useItineraryDnd.ts：拖拽中不写文档，放下时调用一次 actions.moveStop。
 */
export function ItineraryList({
  snapshot,
  actions,
  readOnly = false,
  peers,
  dayRoutes,
  onOptimize,
  onStartDay,
  className,
}: ItineraryListProps) {
  const { t } = useTranslation()
  const selectedStopId = useTripUi((s) => s.selectedStopId)
  const expandedStopId = useTripUi((s) => s.expandedStopId)
  const focusedDayId = useTripUi((s) => s.focusedDayId)
  const collapsed = useTripUi((s) => s.collapsed)
  const optimizingDayId = useTripUi((s) => s.optimizingDayId)
  const optimizePreview = useTripUi((s) => s.optimizePreview)
  const { displayDay, oldNumbers } = useOrderPreview(snapshot)
  const displayDays = snapshot.days.map(displayDay)

  const dnd = useItineraryDnd({ snapshot, actions, collapsed })
  const { capture } = dnd

  useOrderLayout(
    dnd.listRef,
    displayDays.map((day) => day.stops.map((stop) => stop.id).join(",")).join(";"),
    Boolean(dnd.active),
  )
  const latest = useRef({ snapshot, actions, onOptimize, onStartDay })
  latest.current = { snapshot, actions, onOptimize, onStartDay }

  /** 引用稳定的回调：卡片与分区都被 memo，回调不变它们就不用重渲染 */
  const handlers = useMemo<ItineraryHandlers>(() => {
    const act = () => latest.current.actions
    return {
      activateStop: (stopId, groupId) => {
        const ui = useTripUi.getState()
        ui.toggleExpanded(stopId)
        if (ui.drawerSnap === "full") ui.setDrawerSnap("half")
        if (groupId && groupId !== POOL) ui.setActiveDay(groupId)
      },
      toggleCollapse: (groupId) => useTripUi.getState().toggleCollapsed(groupId),
      toggleFocus: (dayId) => {
        const ui = useTripUi.getState()
        ui.toggleFocusDay(dayId)
        ui.setActiveDay(dayId)
      },
      renameDay: (dayId, title) => act().renameDay(dayId, title),
      setDayDate: (dayId, date) => act().setDayDate(dayId, date),
      setDayMode: (dayId, mode) => act().setDayMode(dayId, mode),
      setDayLock: (dayId, which, value) => act().setDayLock(dayId, which, value),
      removeDay: (dayId) => {
        capture()
        act().removeDay(dayId)
      },
      optimizeDay: (dayId) => latest.current.onOptimize?.(dayId),
      startDay: onStartDay ? (dayId) => latest.current.onStartDay?.(dayId) : undefined,
      renameStop: (stopId, name) => act().renameStop(stopId, name),
      setStopNote: (stopId, note) => act().setStopNote(stopId, note),
      removeStop: (stopId) => {
        capture()
        act().removeStop(stopId)
      },
      moveStopTo: (stopId, groupId) => {
        const { snapshot: current } = latest.current
        const stops =
          groupId === POOL ? current.pool : current.days.find((day) => day.id === groupId)?.stops
        if (!stops) return
        // 放到目标分组的末尾（同一分组时不计它自己）
        const index = stops.filter((stop) => stop.id !== stopId).length
        capture(stopId)
        act().moveStop(stopId, { dayId: groupId, index })
      },
    }
  }, [capture, onStartDay])

  /** "移到…"的目标：各天（色点 + 名字或 "Day N"）与待安排；放满的天禁用 */
  const moveTargetsRef = useRef<MoveTarget[]>([])
  const moveTargets = useMemo<MoveTarget[]>(() => {
    const next: MoveTarget[] = [
      ...snapshot.days.map((day, i) => ({
        id: day.id,
        label: day.title || t("common.dayN", { n: i + 1 }),
        color: day.color,
        disabled: day.stops.length >= LIMITS.stopsPerDayMax || optimizePreview?.dayId === day.id,
      })),
      { id: POOL, label: t("itinerary.pool"), color: null },
    ]
    // 内容没变就沿用上一份：每张卡片都拿着它，换了引用就会让所有卡片重渲染（拖完一次就是 120 张）
    const previous = moveTargetsRef.current
    const same =
      previous.length === next.length &&
      next.every((target, i) => {
        const old = previous[i]
        return (
          old !== undefined &&
          old.id === target.id &&
          old.label === target.label &&
          old.color === target.color &&
          old.disabled === target.disabled
        )
      })
    if (same) return previous
    moveTargetsRef.current = next
    return next
  }, [snapshot.days, t, optimizePreview?.dayId])

  /** 地方 → 所在分组：选中 / 展开只传给相关的分区，其他分区保持 memo */
  const groupOf = useMemo(() => {
    const map = new Map<string, string>()
    for (const day of snapshot.days) for (const stop of day.stops) map.set(stop.id, day.id)
    for (const stop of snapshot.pool) map.set(stop.id, POOL)
    return map
  }, [snapshot])
  const inGroup = (stopId: string | null, groupId: string) =>
    stopId !== null && groupOf.get(stopId) === groupId ? stopId : null

  const ghostFor = (groupId: string, stops: TripSnapshot["pool"]) =>
    dnd.ghost?.groupId === groupId
      ? (stops.find((stop) => stop.id === dnd.ghost?.stopId) ?? null)
      : null

  return (
    <DndContext {...dnd.contextProps}>
      <div
        ref={dnd.listRef}
        data-testid="itinerary-list"
        data-readonly={readOnly || undefined}
        data-dragging={dnd.active ? "" : undefined}
        className={cn("relative flex flex-col gap-2 px-2 pt-1 pb-2", className)}
      >
        {displayDays.map((day, i) => (
          <DaySection
            key={day.id}
            day={day}
            route={dayRoutes?.days[day.id]}
            onRetryRoute={dayRoutes?.targetDayId === day.id ? dayRoutes.retry : undefined}
            optimizing={optimizingDayId === day.id}
            optimizeDisabled={Boolean(optimizingDayId || dnd.active)}
            structureLocked={optimizePreview?.dayId === day.id}
            previewNumbers={optimizePreview?.dayId === day.id ? oldNumbers : undefined}
            n={i + 1}
            focused={focusedDayId === day.id}
            collapsed={Boolean(collapsed[day.id])}
            readOnly={readOnly}
            draggable={!readOnly}
            selectedStopId={inGroup(selectedStopId, day.id)}
            expandedStopId={inGroup(expandedStopId, day.id)}
            peers={peers}
            moveTargets={moveTargets}
            handlers={handlers}
            dropTarget={dnd.hover?.groupId === day.id ? dnd.hover.kind : null}
            draggingStopId={dnd.active?.groupId === day.id ? dnd.active.stopId : null}
            ghost={ghostFor(day.id, day.stops)}
          />
        ))}
        <PoolSection
          stops={snapshot.pool}
          collapsed={Boolean(collapsed[POOL])}
          readOnly={readOnly}
          draggable={!readOnly}
          selectedStopId={inGroup(selectedStopId, POOL)}
          expandedStopId={inGroup(expandedStopId, POOL)}
          peers={peers}
          moveTargets={moveTargets}
          handlers={handlers}
          dropTarget={dnd.hover?.groupId === POOL ? dnd.hover.kind : null}
          ghost={ghostFor(POOL, snapshot.pool)}
        />
        {/* 拖拽时目标位置的插入线：由 useItineraryDnd 直接定位到其他卡片让出的空位中间 */}
        <InsertionLine
          ref={dnd.lineRef}
          className="pointer-events-none absolute inset-x-0 top-0 opacity-0"
        />
        {/* 拖拽让位时同步长高的占位块：列表后面的内容跟着让开（-mt-2 抵消分区间距，平时不占高度） */}
        <div
          ref={dnd.spacerRef}
          aria-hidden="true"
          className="pointer-events-none -mt-2 h-0 shrink-0"
        />
      </div>
      {dnd.overlay}
    </DndContext>
  )
}
