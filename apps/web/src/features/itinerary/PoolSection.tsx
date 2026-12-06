import { useTranslation } from "react-i18next"
import { cn } from "@/lib/utils"
import { Collapse } from "./Collapse"
import { DayBadge } from "./DayBadge"
import { CollapseChevron, EmptyDropZone, SECTION_HEADER_CLASS } from "./SectionParts"
import { StopCard } from "./StopCard"
import { type MoveTarget, type PeerInfo, POOL_ID, type StopView } from "./types"

export interface PoolSectionProps {
  stops: StopView[]
  collapsed?: boolean
  readOnly?: boolean
  /** 空的待安排被拖拽经过。M1 只在 /dev/kit 展示 */
  dropTarget?: boolean
  selectedStopId?: string | null
  expandedStopId?: string | null
  peerSelections?: Record<string, PeerInfo>
  peerDragging?: Record<string, PeerInfo>
  moveTargets?: MoveTarget[]
  onToggleCollapse?: () => void
  onStopActivate?: (stopId: string) => void
  className?: string
}

/**
 * 待安排分区（DESIGN.md §4.3）：结构同天分区。中性的"待安排"徽标，右侧是数量；
 * 没有合计、出行方式和智能排序；卡片之间没有路段连接。位于所有天之后。
 * 没有"聚焦"，整行就是折叠开关。
 */
export function PoolSection({
  stops,
  collapsed = false,
  readOnly = false,
  dropTarget = false,
  selectedStopId = null,
  expandedStopId = null,
  peerSelections,
  peerDragging,
  moveTargets,
  onToggleCollapse,
  onStopActivate,
  className,
}: PoolSectionProps) {
  const { t } = useTranslation()
  return (
    <section
      data-testid="pool-section"
      data-collapsed={collapsed || undefined}
      className={className}
    >
      <button
        type="button"
        data-testid="pool-section-header"
        aria-expanded={!collapsed}
        onClick={onToggleCollapse}
        className={cn(SECTION_HEADER_CLASS, "w-full text-left hover:bg-surface-2")}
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

      <Collapse open={!collapsed}>
        {stops.length === 0
          ? !readOnly && (
              <EmptyDropZone
                tone="pool"
                dropTarget={dropTarget}
                testId="pool-empty"
                className="mt-1"
              >
                {t("itinerary.emptyPool")}
              </EmptyDropZone>
            )
          : stops.map((stop) => (
              <StopCard
                key={stop.id}
                stop={stop}
                pool
                selected={stop.id === selectedStopId}
                expanded={stop.id === expandedStopId}
                peer={peerSelections?.[stop.id]}
                draggingBy={peerDragging?.[stop.id]}
                readOnly={readOnly}
                moveTargets={moveTargets}
                currentTargetId={POOL_ID}
                onActivate={() => onStopActivate?.(stop.id)}
              />
            ))}
      </Collapse>
    </section>
  )
}
