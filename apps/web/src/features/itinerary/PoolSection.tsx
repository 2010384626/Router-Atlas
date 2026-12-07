import { POOL, type Stop } from "@route-atlas/core"
import { memo } from "react"
import { useTranslation } from "react-i18next"
import { cn } from "@/lib/utils"
import { Collapse } from "./Collapse"
import { DayBadge } from "./DayBadge"
import { DragGhost } from "./DragGhost"
import { CollapseChevron, EmptyDropZone, SECTION_HEADER_CLASS } from "./SectionParts"
import { DraggableStopCard, StopCard } from "./StopCard"
import type { ItineraryHandlers, MoveTarget, PeerMaps } from "./types"

export interface PoolSectionProps {
  stops: Stop[]
  collapsed?: boolean
  readOnly?: boolean
  /** 卡片可以拖动（必须在 ItineraryList 的 DndContext 里） */
  draggable?: boolean
  selectedStopId?: string | null
  expandedStopId?: string | null
  peers?: PeerMaps
  moveTargets?: MoveTarget[]
  handlers?: ItineraryHandlers
  /** 拖拽经过：header = 折叠的待安排的标题行；empty = 空的待安排的虚线框（底色都变为 --brand-tint） */
  dropTarget?: "header" | "empty" | null
  /** 刚放进折叠的待安排的地方：放下动画期间留一个看不见的节点 */
  ghost?: Stop | null
  className?: string
}

/**
 * 待安排分区（DESIGN.md §4.3）：结构同天分区。中性的"待安排"徽标，右侧是数量；
 * 没有合计、出行方式和智能排序；卡片之间没有路段连接。位于所有天之后。
 * 没有"聚焦"，整行就是折叠开关。
 */
export const PoolSection = memo(function PoolSection({
  stops,
  collapsed = false,
  readOnly = false,
  draggable = false,
  selectedStopId = null,
  expandedStopId = null,
  peers,
  moveTargets,
  handlers,
  dropTarget = null,
  ghost = null,
  className,
}: PoolSectionProps) {
  const { t } = useTranslation()
  const Card = draggable ? DraggableStopCard : StopCard
  return (
    <section
      data-testid="pool-section"
      data-day-id={POOL}
      data-dnd-group={POOL}
      data-collapsed={collapsed || undefined}
      className={className}
    >
      <button
        type="button"
        data-testid="pool-section-header"
        data-dnd-header={POOL}
        data-flip={`header:${POOL}`}
        data-drop-target={dropTarget === "header" || undefined}
        aria-expanded={!collapsed}
        onClick={() => handlers?.toggleCollapse?.(POOL)}
        className={cn(
          SECTION_HEADER_CLASS,
          "w-full text-left",
          dropTarget === "header" ? "bg-brand-tint" : "hover:bg-surface-2",
        )}
      >
        <DayBadge pool />
        <span className="min-w-0 flex-1" />
        <span
          aria-hidden="true"
          data-testid="pool-section-count"
          className="text-caption text-ink-2"
        >
          {stops.length}
        </span>
        <span className="sr-only">{t("itinerary.placeCount", { count: stops.length })}</span>
        {/* 与天分区标题行的折叠按钮同位、同尺寸 */}
        <span className="grid size-7 shrink-0 place-items-center text-ink-2 [&_svg]:size-4">
          <CollapseChevron collapsed={collapsed} />
        </span>
      </button>

      {collapsed && ghost && <DragGhost stop={ghost} />}

      <Collapse open={!collapsed}>
        {stops.length === 0
          ? !readOnly && (
              <EmptyDropZone
                tone="pool"
                groupId={POOL}
                dropTarget={dropTarget === "empty"}
                testId="pool-empty"
                className="mt-1"
              >
                {t("itinerary.emptyPool")}
              </EmptyDropZone>
            )
          : stops.map((stop) => (
              <Card
                key={stop.id}
                stop={stop}
                pool
                groupId={POOL}
                selected={stop.id === selectedStopId}
                expanded={stop.id === expandedStopId}
                peer={peers?.dragging?.[stop.id] ?? peers?.selections?.[stop.id]}
                draggingBy={peers?.dragging?.[stop.id]}
                readOnly={readOnly}
                moveTargets={moveTargets}
                handlers={handlers}
              />
            ))}
      </Collapse>
    </section>
  )
})
