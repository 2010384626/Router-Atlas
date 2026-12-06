import { useEffect, useMemo, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { notify } from "@/components/ui/toaster"
import type { DemoTrip, DemoUser } from "@/dev/fixtures/demoTrip"
import { cn } from "@/lib/utils"
import { DaySection } from "./DaySection"
import { PoolSection } from "./PoolSection"
import { type MoveTarget, type PeerInfo, POOL_ID } from "./types"

/** M1 假装排序的时长：流光跑一圈（1.2 秒）后结束 */
const FAKE_OPTIMIZE_MS = 1200

export interface ItineraryListProps {
  trip: DemoTrip
  /** 只读角色：隐藏拖拽手柄、更多菜单、出行方式、智能排序、空分区的添加提示 */
  readOnly?: boolean
  className?: string
}

/**
 * 行程列表（行程面板与手机抽屉的内容）：所有天 + 待安排，分区之间 8px，不画分隔线。
 * 自带列表内边距（上 4、左右 8、下 8，与样张一致），外层只需要提供滚动容器。
 * M1 是静态界面：选中、展开、折叠、聚焦、出行方式、固定起终点都只是本地状态；
 * 智能排序只播放"排序中"的流光再提示"当前顺序已经很顺了"。M2 起接入行程文档。
 */
export function ItineraryList({ trip, readOnly = false, className }: ItineraryListProps) {
  const { t } = useTranslation()
  const [selectedId, setSelectedId] = useState<string | null>(trip.selectedStopId || null)
  const [expandedId, setExpandedId] = useState<string | null>(trip.selectedStopId || null)
  const [collapsedDays, setCollapsedDays] = useState<ReadonlySet<string>>(
    () => new Set(trip.days.filter((day) => day.collapsed).map((day) => day.id)),
  )
  const [poolCollapsed, setPoolCollapsed] = useState(false)
  const [focusedDayId, setFocusedDayId] = useState<string | null>(null)
  const [optimizingDayId, setOptimizingDayId] = useState<string | null>(null)
  const optimizeTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(optimizeTimer.current), [])

  const { peerSelections, peerDragging } = useMemo(() => {
    const users = new Map<string, DemoUser>([trip.me, ...trip.peers].map((user) => [user.id, user]))
    const resolve = (record: Record<string, string>) => {
      const result: Record<string, PeerInfo> = {}
      for (const [stopId, userId] of Object.entries(record)) {
        const user = users.get(userId)
        if (user) result[stopId] = { name: user.name, color: user.color }
      }
      return result
    }
    return {
      peerSelections: resolve(trip.peerSelections),
      peerDragging: resolve(trip.peerDragging),
    }
  }, [trip.me, trip.peers, trip.peerSelections, trip.peerDragging])

  const moveTargets = useMemo<MoveTarget[]>(
    () => [
      ...trip.days.map((day, i) => ({
        id: day.id,
        label: t("common.dayN", { n: i + 1 }),
        color: day.color,
      })),
      { id: POOL_ID, label: t("itinerary.pool"), color: null },
    ],
    [trip.days, t],
  )

  /** 点卡片：选中并展开；再点已展开的卡片则收起（仍保持选中）。同一时间只展开一张 */
  const activateStop = (stopId: string) => {
    if (expandedId === stopId) {
      setExpandedId(null)
      return
    }
    setSelectedId(stopId)
    setExpandedId(stopId)
  }

  const toggleDay = (dayId: string) =>
    setCollapsedDays((prev) => {
      const next = new Set(prev)
      if (next.has(dayId)) next.delete(dayId)
      else next.add(dayId)
      return next
    })

  const optimize = (dayId: string) => {
    window.clearTimeout(optimizeTimer.current)
    setOptimizingDayId(dayId)
    optimizeTimer.current = window.setTimeout(() => {
      setOptimizingDayId(null)
      notify.message(t("optimize.noImprovement"))
    }, FAKE_OPTIMIZE_MS)
  }

  return (
    <div
      data-testid="itinerary-list"
      data-readonly={readOnly || undefined}
      className={cn("flex flex-col gap-2 px-2 pt-1 pb-2", className)}
    >
      {trip.days.map((day, i) => (
        <DaySection
          key={day.id}
          day={day}
          n={i + 1}
          focused={focusedDayId === day.id}
          collapsed={collapsedDays.has(day.id)}
          readOnly={readOnly}
          optimizing={optimizingDayId === day.id}
          selectedStopId={selectedId}
          expandedStopId={expandedId}
          peerSelections={peerSelections}
          peerDragging={peerDragging}
          moveTargets={moveTargets}
          onToggleFocus={() => setFocusedDayId((current) => (current === day.id ? null : day.id))}
          onToggleCollapse={() => toggleDay(day.id)}
          onOptimize={() => optimize(day.id)}
          onStopActivate={activateStop}
        />
      ))}
      <PoolSection
        stops={trip.pool}
        collapsed={poolCollapsed}
        readOnly={readOnly}
        selectedStopId={selectedId}
        expandedStopId={expandedId}
        peerSelections={peerSelections}
        peerDragging={peerDragging}
        moveTargets={moveTargets}
        onToggleCollapse={() => setPoolCollapsed((value) => !value)}
        onStopActivate={activateStop}
      />
    </div>
  )
}
