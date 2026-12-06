import { type ReactNode, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { type DemoDay, demoTrip } from "@/dev/fixtures/demoTrip"
import { DayBadge } from "@/features/itinerary/DayBadge"
import { DaySection } from "@/features/itinerary/DaySection"
import { DragPlaceholder, InsertionLine } from "@/features/itinerary/DragVisuals"
import { ItineraryList } from "@/features/itinerary/ItineraryList"
import { LegConnector } from "@/features/itinerary/LegConnector"
import { PoolSection } from "@/features/itinerary/PoolSection"
import { StopCard, StopIndexBadge } from "@/features/itinerary/StopCard"
import { type MoveTarget, POOL_ID, type StopView } from "@/features/itinerary/types"
import { OptimizeButton } from "@/features/optimize/OptimizeButton"
import { cn } from "@/lib/utils"

/* 演示数据全部取自 dev/fixtures（地点名称、地址、备注属于用户内容，不进语言文件） */
const [day1, day2, day3] = demoTrip.days
const d1 = day1.stops
const allStops: StopView[] = [...day1.stops, ...day2.stops, ...day3.stops, ...demoTrip.pool]
const peer = { name: demoTrip.peers[0].name, color: demoTrip.peers[0].color }
/** 超过 400 字的备注（用示例备注重复拼出来），用来展示右下角的字数 */
const longNote = Array.from({ length: 21 }, () => d1[1].note ?? "").join("")
const DAY_COLORS = [0, 1, 2, 3, 4, 5, 6, 7] as const
const FAKE_OPTIMIZE_MS = 1200

const kitDays: Record<"normal" | "focused" | "empty" | "drop", DemoDay> = {
  normal: {
    ...day1,
    id: "kit-normal",
    color: 3,
    stops: d1.slice(0, 2),
    legs: day1.legs.slice(0, 1),
  },
  focused: { ...day2, id: "kit-focused", color: 5, stops: day2.stops.slice(0, 3), legs: day2.legs },
  empty: { id: "kit-empty", color: 6, mode: "driving", stops: [], legs: [] },
  drop: { id: "kit-drop", color: 4, mode: "walking", stops: [], legs: [] },
}

/** /dev/kit 分区：行程面板（DaySection、PoolSection、StopCard、LegConnector、智能排序按钮） */
export function ItinerarySection() {
  const { t } = useTranslation()
  const targets: MoveTarget[] = [
    ...demoTrip.days.map((day, i) => ({
      id: day.id,
      label: t("common.dayN", { n: i + 1 }),
      color: day.color,
    })),
    { id: POOL_ID, label: t("itinerary.pool"), color: null },
  ]

  return (
    <div data-testid="kit-itinerary" className="flex flex-col gap-8">
      <KitGroup title={t("devkit.itineraryKit.stopCard")}>
        <KitGrid>
          <KitCell label={t("devkit.itineraryKit.collapsed")} testId="kit-stop-collapsed">
            <StopCard stop={d1[2]} index={3} color={0} moveTargets={targets} currentTargetId="d1" />
            <StopCard stop={d1[3]} index={4} color={0} moveTargets={targets} currentTargetId="d1" />
            <StopCard
              stop={demoTrip.pool[0]}
              pool
              moveTargets={targets}
              currentTargetId={POOL_ID}
            />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.expanded")} testId="kit-stop-expanded">
            <ExpandableCard
              stop={d1[0]}
              index={1}
              color={0}
              position="first"
              initialLocked
              targets={targets}
            />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.noteLimit")} testId="kit-stop-note-limit">
            <ExpandableCard
              stop={{ ...d1[3], note: longNote }}
              index={4}
              color={0}
              position="last"
              targets={targets}
            />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.selected")} testId="kit-stop-selected">
            <StopCard stop={day2.stops[1]} index={2} color={1} selected moveTargets={targets} />
            <StopCard stop={demoTrip.pool[1]} pool selected moveTargets={targets} />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.peerSelected")} testId="kit-stop-peer">
            <StopCard stop={d1[3]} index={4} color={0} peer={peer} moveTargets={targets} />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.peerDragging")} testId="kit-stop-peer-dragging">
            <StopCard
              stop={day2.stops[0]}
              index={1}
              color={1}
              draggingBy={peer}
              moveTargets={targets}
            />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.lifted")} testId="kit-stop-lifted">
            {/* 第 2 站被拿起：原位留下虚线占位；其他卡片让位，目标位置（3 和 4 之间）出现插入线 */}
            <div data-day={0}>
              <StopCard stop={d1[0]} index={1} color={0} />
              <DragPlaceholder />
              <StopCard stop={d1[2]} index={3} color={0} />
              <InsertionLine />
              <div className="pt-2 pb-1">
                <StopCard stop={d1[1]} index={2} color={0} lifted className="z-2" />
              </div>
              <StopCard stop={d1[3]} index={4} color={0} />
            </div>
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.readOnly")} testId="kit-stop-readonly">
            <div data-day={2}>
              <StopCard stop={day3.stops[0]} index={1} color={2} readOnly />
              <LegConnector leg={day3.legs[0]} mode={day3.mode} hasHandle={false} />
              <StopCard
                stop={{ ...day3.stops[1], note: d1[3].note }}
                index={2}
                color={2}
                readOnly
                selected
                expanded
              />
            </div>
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.legs")} testId="kit-legs">
            <div data-day={3}>
              <StopCard stop={allStops[4]} index={1} color={3} />
              <LegConnector leg={{ durationS: 780, distanceM: 1000 }} mode="walking" />
              <StopCard stop={allStops[5]} index={2} color={3} />
              <LegConnector
                leg={{ durationS: 4800, distanceM: 12600, estimate: true }}
                mode="driving"
              />
              <StopCard stop={allStops[6]} index={3} color={3} />
              <LegConnector mode="bicycling" loading />
              <StopCard stop={allStops[7]} index={4} color={3} />
            </div>
          </KitCell>
        </KitGrid>
      </KitGroup>

      <KitGroup title={t("devkit.itineraryKit.dayColors")}>
        <KitPanel className="flex flex-col gap-3 p-3" testId="kit-day-colors">
          <div className="flex flex-wrap items-center gap-2">
            {DAY_COLORS.map((color) => (
              <DayBadge key={color} n={color + 1} color={color} />
            ))}
            <DayBadge pool />
          </div>
          <div className="flex flex-wrap items-center gap-3 px-1">
            {DAY_COLORS.map((color) => (
              <span key={color} data-day={color} className="flex">
                <StopIndexBadge n={color + 1} locked={color === 0 ? "start" : null} />
              </span>
            ))}
            <StopIndexBadge pool />
          </div>
          <div className="grid gap-1 md:grid-cols-2 lg:grid-cols-4">
            {DAY_COLORS.map((color) => (
              <StopCard
                key={color}
                stop={allStops[color]}
                index={color + 1}
                color={color}
                selected
                moveTargets={targets}
              />
            ))}
          </div>
        </KitPanel>
      </KitGroup>

      <KitGroup title={t("devkit.itineraryKit.daySection")}>
        <KitGrid>
          <KitCell label={t("devkit.itineraryKit.dayDefault")} testId="kit-day-default">
            <KitDay day={kitDays.normal} n={1} targets={targets} />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.dayFocused")} testId="kit-day-focused">
            <KitDay day={kitDays.focused} n={2} focused targets={targets} />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.dayCollapsed")} testId="kit-day-collapsed">
            <KitDay day={day3} n={3} collapsed targets={targets} />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.dayEmpty")} testId="kit-day-empty">
            <KitDay day={kitDays.empty} n={4} targets={targets} />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.dayDropTarget")} testId="kit-day-drop-target">
            <KitDay day={kitDays.drop} n={5} dropTarget targets={targets} />
          </KitCell>
        </KitGrid>
      </KitGroup>

      <KitGroup title={t("devkit.itineraryKit.pool")}>
        <KitGrid>
          <KitCell label={t("devkit.itineraryKit.poolItems")} testId="kit-pool-items">
            <KitPool stops={demoTrip.pool} targets={targets} />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.poolEmpty")} testId="kit-pool-empty">
            <KitPool stops={[]} targets={targets} />
          </KitCell>
        </KitGrid>
      </KitGroup>

      <KitGroup title={t("devkit.itineraryKit.optimize")}>
        <KitPanel
          className="flex flex-wrap items-end gap-x-8 gap-y-4 px-5 py-4"
          testId="kit-optimize"
        >
          <KitOptimizeItem label={t("devkit.itineraryKit.optimizeIdle")}>
            <DemoOptimizeButton />
          </KitOptimizeItem>
          <KitOptimizeItem label={t("devkit.itineraryKit.optimizeDisabled")}>
            <OptimizeButton disabled />
          </KitOptimizeItem>
          <KitOptimizeItem label={t("devkit.itineraryKit.optimizeRunning")}>
            <OptimizeButton running />
          </KitOptimizeItem>
          <KitOptimizeItem label={t("devkit.itineraryKit.optimizeIconOnly")}>
            <div className="flex items-center gap-3">
              <DemoOptimizeButton iconOnly />
              <OptimizeButton iconOnly running />
            </div>
          </KitOptimizeItem>
        </KitPanel>
      </KitGroup>

      <KitGroup title={t("devkit.itineraryKit.fullList")}>
        <KitPanel className="w-full max-w-[380px] p-0" testId="kit-full-list">
          <ItineraryList trip={demoTrip} />
        </KitPanel>
      </KitGroup>
    </div>
  )
}

/* ───────── 陈列用的小容器 ───────── */

function KitGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-heading text-ink">{title}</h3>
      {children}
    </div>
  )
}

function KitGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] items-start gap-4">
      {children}
    </div>
  )
}

/** 一个状态：上方小标签 + 一块面板（实色 --surface、圆角 24、--shadow-panel，与行程面板相同） */
function KitCell({
  label,
  children,
  testId,
}: {
  label: string
  children: ReactNode
  testId?: string
}) {
  return (
    <div data-testid={testId} className="flex min-w-0 flex-col gap-2">
      <span className="text-caption text-ink-3">{label}</span>
      <KitPanel>{children}</KitPanel>
    </div>
  )
}

function KitPanel({
  children,
  className,
  testId,
}: {
  children: ReactNode
  className?: string
  testId?: string
}) {
  return (
    <div
      data-testid={testId}
      className={cn(
        "rounded-lg border border-float-line bg-surface p-2 shadow-(--shadow-panel)",
        className,
      )}
    >
      {children}
    </div>
  )
}

function KitOptimizeItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2">
      {children}
      <span className="text-caption text-ink-3">{label}</span>
    </div>
  )
}

/* ───────── 带本地状态的演示（点一点能切换） ───────── */

/** 可以点主体收起 / 展开、可以切换固定起终点的卡片 */
function ExpandableCard({
  stop,
  index,
  color,
  position,
  initialLocked = false,
  targets,
}: {
  stop: StopView
  index: number
  color: number
  position: "first" | "last"
  initialLocked?: boolean
  targets: MoveTarget[]
}) {
  const [expanded, setExpanded] = useState(true)
  const [locked, setLocked] = useState(initialLocked)
  return (
    <StopCard
      stop={stop}
      index={index}
      color={color}
      selected
      expanded={expanded}
      onActivate={() => setExpanded((value) => !value)}
      first={position === "first"}
      last={position === "last"}
      lockStart={position === "first" && locked}
      lockEnd={position === "last" && locked}
      onLockStartChange={setLocked}
      onLockEndChange={setLocked}
      moveTargets={targets}
      currentTargetId="d1"
    />
  )
}

/** 点一下智能排序：流光跑一圈后恢复 */
function useFakeOptimize() {
  const [running, setRunning] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const start = () => {
    window.clearTimeout(timer.current)
    setRunning(true)
    timer.current = window.setTimeout(() => setRunning(false), FAKE_OPTIMIZE_MS)
  }
  return { running, start }
}

function DemoOptimizeButton({ iconOnly = false }: { iconOnly?: boolean }) {
  const { running, start } = useFakeOptimize()
  return <OptimizeButton iconOnly={iconOnly} running={running} onClick={start} />
}

function KitDay({
  day,
  n,
  focused: initialFocused = false,
  collapsed: initialCollapsed = false,
  dropTarget = false,
  targets,
}: {
  day: DemoDay
  n: number
  focused?: boolean
  collapsed?: boolean
  dropTarget?: boolean
  targets: MoveTarget[]
}) {
  const [focused, setFocused] = useState(initialFocused)
  const [collapsed, setCollapsed] = useState(initialCollapsed)
  const [selected, setSelected] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  const { running, start } = useFakeOptimize()
  return (
    <DaySection
      day={day}
      n={n}
      focused={focused}
      collapsed={collapsed}
      dropTarget={dropTarget}
      optimizing={running}
      selectedStopId={selected}
      expandedStopId={expanded}
      moveTargets={targets}
      onToggleFocus={() => setFocused((value) => !value)}
      onToggleCollapse={() => setCollapsed((value) => !value)}
      onOptimize={start}
      onStopActivate={(stopId) => {
        if (expanded === stopId) {
          setExpanded(null)
          return
        }
        setSelected(stopId)
        setExpanded(stopId)
      }}
    />
  )
}

function KitPool({ stops, targets }: { stops: StopView[]; targets: MoveTarget[] }) {
  const [collapsed, setCollapsed] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  return (
    <PoolSection
      stops={stops}
      collapsed={collapsed}
      selectedStopId={selected}
      expandedStopId={expanded}
      moveTargets={targets}
      onToggleCollapse={() => setCollapsed((value) => !value)}
      onStopActivate={(stopId) => {
        if (expanded === stopId) {
          setExpanded(null)
          return
        }
        setSelected(stopId)
        setExpanded(stopId)
      }}
    />
  )
}
