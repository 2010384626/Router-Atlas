import { type Day, POOL, type Stop, type TripSnapshot } from "@route-atlas/core"
import { RotateCcw } from "lucide-react"
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { createDemoActions, demoSnapshot } from "@/dev/fixtures/demoSnapshot"
import { demoTrip } from "@/dev/fixtures/demoTrip"
import { sampleDirectWalk, sampleTransitLeg } from "@/dev/fixtures/sampleTransit"
import { DayBadge } from "@/features/itinerary/DayBadge"
import { DaySection } from "@/features/itinerary/DaySection"
import { DragPlaceholder, InsertionLine } from "@/features/itinerary/DragVisuals"
import { ItineraryList } from "@/features/itinerary/ItineraryList"
import { LegConnector } from "@/features/itinerary/LegConnector"
import { PoolSection } from "@/features/itinerary/PoolSection"
import { StopCard, StopIndexBadge } from "@/features/itinerary/StopCard"
import type { ItineraryHandlers, MoveTarget, PeerMaps } from "@/features/itinerary/types"
import { OptimizeButton } from "@/features/optimize/OptimizeButton"
import { useTripUi } from "@/features/trip/uiStore"
import { cn } from "@/lib/utils"

/* 演示数据全部取自 dev/fixtures（地点名称、地址、备注属于用户内容，不进语言文件） */
const [day1, day2, day3] = demoSnapshot.days as [Day, Day, Day]
const d1 = day1.stops
const pool = demoSnapshot.pool
const allStops: Stop[] = [...day1.stops, ...day2.stops, ...day3.stops, ...pool]
const lin = demoTrip.peers[0] ?? { name: "", color: 0 }
const peer = { name: lin.name, color: lin.color }
/** 超过 400 字的备注（用示例备注重复拼出来），用来展示右下角的字数 */
const longNote = Array.from({ length: 21 }, () => d1[1]?.note ?? "").join("")
const DAY_COLORS = [0, 1, 2, 3, 4, 5, 6, 7] as const
const FAKE_OPTIMIZE_MS = 1200

/** 第 i 个示例地方（夹具里一定有，越界时退回第一个） */
function stopAt(stops: readonly Stop[], i: number): Stop {
  return (stops[i] ?? allStops[0]) as Stop
}

const kitDays: Record<"normal" | "focused" | "empty" | "drop" | "header", Day> = {
  normal: { ...day1, id: "kit-normal", color: 3, title: "", stops: d1.slice(0, 2) },
  focused: { ...day2, id: "kit-focused", color: 5, stops: day2.stops.slice(0, 3) },
  empty: { ...day1, id: "kit-empty", color: 6, title: "", date: null, stops: [] },
  drop: { ...day1, id: "kit-drop", color: 4, title: "", date: null, mode: "walking", stops: [] },
  header: { ...day2, id: "kit-header", color: 1 },
}

/** 完整列表里的在场信息：林夕正在看春熙路（M5 起来自 awareness） */
const kitPeers: PeerMaps = { selections: { "s-chunxi": peer } }

/** /dev/kit 分区：行程面板（DaySection、PoolSection、StopCard、LegConnector、智能排序按钮） */
export function ItinerarySection() {
  const { t } = useTranslation()
  const targets = useMemo<MoveTarget[]>(
    () => [
      ...demoSnapshot.days.map((day, i) => ({
        id: day.id,
        label: day.title || t("common.dayN", { n: i + 1 }),
        color: day.color,
      })),
      { id: POOL, label: t("itinerary.pool"), color: null },
    ],
    [t],
  )

  return (
    <div data-testid="kit-itinerary" className="flex flex-col gap-8">
      <KitGroup title={t("devkit.itineraryKit.stopCard")}>
        <KitGrid>
          <KitCell label={t("devkit.itineraryKit.collapsed")} testId="kit-stop-collapsed">
            <StopCard stop={stopAt(d1, 2)} index={3} color={0} groupId="d1" moveTargets={targets} />
            <StopCard stop={stopAt(d1, 3)} index={4} color={0} groupId="d1" moveTargets={targets} />
            <StopCard stop={stopAt(pool, 0)} pool groupId={POOL} moveTargets={targets} />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.expanded")} testId="kit-stop-expanded">
            <ExpandableCard
              stop={stopAt(d1, 0)}
              index={1}
              position="first"
              initialLocked
              targets={targets}
            />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.noteLimit")} testId="kit-stop-note-limit">
            <ExpandableCard
              stop={{ ...stopAt(d1, 3), note: longNote }}
              index={4}
              position="last"
              targets={targets}
            />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.selected")} testId="kit-stop-selected">
            <StopCard
              stop={stopAt(day2.stops, 1)}
              index={2}
              color={1}
              groupId="d2"
              selected
              moveTargets={targets}
            />
            <StopCard stop={stopAt(pool, 1)} pool groupId={POOL} selected moveTargets={targets} />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.peerSelected")} testId="kit-stop-peer">
            <StopCard
              stop={stopAt(d1, 3)}
              index={4}
              color={0}
              groupId="d1"
              peer={peer}
              moveTargets={targets}
            />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.peerDragging")} testId="kit-stop-peer-dragging">
            <StopCard
              stop={stopAt(day2.stops, 0)}
              index={1}
              color={1}
              groupId="d2"
              draggingBy={peer}
              moveTargets={targets}
            />
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.lifted")} testId="kit-stop-lifted">
            {/*
              第 2 站被拿起往下拖：原位留下同高的虚线框；第 3 站之后的卡片让出位置，
              空位中间是插入线，被拿起的卡片悬在空位上（真实拖拽时浮层跟着指针，通常盖住插入线）
            */}
            <div data-day={0}>
              <StopCard stop={stopAt(d1, 0)} index={1} color={0} groupId="d1" />
              <LegConnector mode="walking" toPlaceholder />
              <DragPlaceholder />
              <LegConnector mode="walking" fromPlaceholder />
              <StopCard stop={stopAt(d1, 2)} index={3} color={0} groupId="d1" />
              <LegConnector mode="walking" />
              <div className="relative h-20">
                <InsertionLine className="absolute inset-x-0 top-7" />
                <div className="absolute inset-x-0 top-9 z-2">
                  <StopCard stop={stopAt(d1, 1)} index={2} color={0} groupId="d1" lifted />
                </div>
              </div>
              <StopCard stop={stopAt(d1, 3)} index={4} color={0} groupId="d1" />
            </div>
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.readOnly")} testId="kit-stop-readonly">
            <div data-day={2}>
              <StopCard stop={stopAt(day3.stops, 0)} index={1} color={2} groupId="d3" readOnly />
              <LegConnector mode={day3.mode} hasHandle={false} />
              <StopCard
                stop={{ ...stopAt(day3.stops, 1), note: stopAt(d1, 3).note }}
                index={2}
                color={2}
                groupId="d3"
                readOnly
                selected
                expanded
              />
            </div>
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.legs")} testId="kit-legs">
            <div data-day={3}>
              <StopCard stop={stopAt(allStops, 4)} index={1} color={3} />
              <LegConnector leg={{ durationS: 780, distanceM: 1000 }} mode="walking" />
              <StopCard stop={stopAt(allStops, 5)} index={2} color={3} />
              <LegConnector
                leg={{ durationS: 4800, distanceM: 12600, estimate: true }}
                mode="driving"
              />
              <StopCard stop={stopAt(allStops, 6)} index={3} color={3} />
              <LegConnector mode="bicycling" loading />
              <StopCard stop={stopAt(allStops, 7)} index={4} color={3} />
              <LegConnector mode="bicycling" />
              <StopCard stop={stopAt(allStops, 8)} index={5} color={3} />
            </div>
          </KitCell>
          <KitCell label={t("route.transit")} testId="kit-transit-legs">
            <div data-day={3}>
              <StopCard stop={stopAt(d1, 0)} index={1} color={3} mode="transit" />
              <LegConnector mode="transit" leg={sampleTransitLeg} />
              <StopCard stop={stopAt(d1, 3)} index={2} color={3} mode="transit" />
              <LegConnector mode="transit" leg={sampleDirectWalk} />
              <StopCard stop={stopAt(d1, 2)} index={3} color={3} mode="transit" />
            </div>
          </KitCell>
          <KitCell label={t("devkit.itineraryKit.numberRoll")} testId="kit-number-roll">
            <NumberRollDemo />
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
                stop={stopAt(allStops, color)}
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
            <KitDay day={kitDays.drop} n={5} dropTarget="empty" targets={targets} />
          </KitCell>
          <KitCell
            label={t("devkit.itineraryKit.dayHeaderDropTarget")}
            testId="kit-day-header-drop-target"
          >
            <KitDay day={kitDays.header} n={6} collapsed dropTarget="header" targets={targets} />
          </KitCell>
        </KitGrid>
      </KitGroup>

      <KitGroup title={t("devkit.itineraryKit.pool")}>
        <KitGrid>
          <KitCell label={t("devkit.itineraryKit.poolItems")} testId="kit-pool-items">
            <KitPool stops={pool} targets={targets} />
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
        <FullListDemo />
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

/** 可以点主体收起 / 展开、改名、写备注、切换固定起终点的卡片 */
function ExpandableCard({
  stop: initialStop,
  index,
  position,
  initialLocked = false,
  targets,
}: {
  stop: Stop
  index: number
  position: "first" | "last"
  initialLocked?: boolean
  targets: MoveTarget[]
}) {
  const [stop, setStop] = useState(initialStop)
  const [expanded, setExpanded] = useState(true)
  const [locked, setLocked] = useState(initialLocked)
  const handlers = useMemo<ItineraryHandlers>(
    () => ({
      activateStop: () => setExpanded((value) => !value),
      setDayLock: (_dayId, _which, value) => setLocked(value),
      renameStop: (_id, name) => setStop((current) => ({ ...current, name })),
      setStopNote: (_id, note) => setStop((current) => ({ ...current, note })),
    }),
    [],
  )
  return (
    <StopCard
      stop={stop}
      index={index}
      color={0}
      groupId="d1"
      selected
      expanded={expanded}
      first={position === "first"}
      last={position === "last"}
      lockStart={position === "first" && locked}
      lockEnd={position === "last" && locked}
      moveTargets={targets}
      handlers={handlers}
    />
  )
}

/** 序号滚动：点按钮换一组序号，每个徽标上的数字上下滚动到新值 */
function NumberRollDemo() {
  const { t } = useTranslation()
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5])
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-2 py-2">
      <div className="flex items-center gap-2">
        {numbers.map((n, i) => (
          <span key={DAY_COLORS[i]} data-day={DAY_COLORS[i]} className="flex">
            <StopIndexBadge n={n} />
          </span>
        ))}
      </div>
      <Button
        size="sm"
        variant="secondary"
        data-testid="kit-roll-numbers"
        onClick={() => setNumbers((current) => [...current.slice(1), current[0] ?? 1])}
      >
        {t("devkit.itineraryKit.rollNumbers")}
      </Button>
    </div>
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

/** 单独一个天分区：聚焦、折叠、选中 / 展开、改名、设日期、出行方式、固定起终点都只改本地状态 */
function KitDay({
  day: initialDay,
  n,
  focused: initialFocused = false,
  collapsed: initialCollapsed = false,
  dropTarget = null,
  targets,
}: {
  day: Day
  n: number
  focused?: boolean
  collapsed?: boolean
  dropTarget?: "header" | "empty" | null
  targets: MoveTarget[]
}) {
  const [day, setDay] = useState(initialDay)
  const [focused, setFocused] = useState(initialFocused)
  const [collapsed, setCollapsed] = useState(initialCollapsed)
  const [selected, setSelected] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  const handlers = useMemo<ItineraryHandlers>(() => {
    const patchStop = (stopId: string, patch: Partial<Stop>) =>
      setDay((current) => ({
        ...current,
        stops: current.stops.map((stop) => (stop.id === stopId ? { ...stop, ...patch } : stop)),
      }))
    return {
      toggleFocus: () => setFocused((value) => !value),
      toggleCollapse: () => setCollapsed((value) => !value),
      activateStop: (stopId) => {
        setSelected(stopId)
        setExpanded((current) => (current === stopId ? null : stopId))
      },
      renameDay: (_id, title) => setDay((current) => ({ ...current, title })),
      setDayDate: (_id, date) => setDay((current) => ({ ...current, date })),
      setDayMode: (_id, mode) => setDay((current) => ({ ...current, mode })),
      setDayLock: (_id, which, value) =>
        setDay((current) =>
          which === "start" ? { ...current, lockStart: value } : { ...current, lockEnd: value },
        ),
      renameStop: (stopId, name) => patchStop(stopId, { name }),
      setStopNote: (stopId, note) => patchStop(stopId, { note }),
      removeStop: (stopId) =>
        setDay((current) => ({ ...current, stops: current.stops.filter((s) => s.id !== stopId) })),
      removeDay: () => setDay(initialDay),
    }
  }, [initialDay])
  return (
    <DaySection
      day={day}
      n={n}
      focused={focused}
      collapsed={collapsed}
      dropTarget={dropTarget}
      selectedStopId={selected}
      expandedStopId={expanded}
      moveTargets={targets}
      handlers={handlers}
    />
  )
}

function KitPool({ stops, targets }: { stops: Stop[]; targets: MoveTarget[] }) {
  const [collapsed, setCollapsed] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  const handlers = useMemo<ItineraryHandlers>(
    () => ({
      toggleCollapse: () => setCollapsed((value) => !value),
      activateStop: (stopId) => {
        setSelected(stopId)
        setExpanded((current) => (current === stopId ? null : stopId))
      },
    }),
    [],
  )
  return (
    <PoolSection
      stops={stops}
      collapsed={collapsed}
      selectedStopId={selected}
      expandedStopId={expanded}
      moveTargets={targets}
      handlers={handlers}
    />
  )
}

/**
 * 完整的行程列表：380px 宽、固定高度的滚动面板（与真实面板一样，拖到上下边缘 48px 内会自动滚动）。
 * 数据是页面内存里的快照，可以拖动、跨天、拖进拖出待安排、改名、删除；"恢复示例数据"回到初始状态。
 * 选中、展开、折叠用的是编辑器同一个 useTripUi（第 2、3 天开始时折叠着，可以试"拖到折叠的天上"）。
 */
function FullListDemo() {
  const { t } = useTranslation()
  const [snapshot, setSnapshot] = useState<TripSnapshot>(demoSnapshot)
  const actions = useMemo(() => createDemoActions((recipe) => setSnapshot(recipe)), [])

  useEffect(() => {
    resetKitUi()
    return () => useTripUi.getState().reset()
  }, [])

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <p className="min-w-0 max-w-[560px] flex-1 text-caption text-ink-2">
          {t("devkit.itineraryKit.fullListHint")}
        </p>
        <Button
          size="sm"
          variant="secondary"
          data-testid="kit-full-list-reset"
          onClick={() => {
            setSnapshot(demoSnapshot)
            resetKitUi()
          }}
        >
          <RotateCcw aria-hidden="true" />
          {t("devkit.itineraryKit.resetList")}
        </Button>
      </div>
      <KitPanel className="w-full max-w-[380px] overflow-hidden p-0" testId="kit-full-list">
        <div
          data-testid="kit-full-list-scroll"
          className="h-[560px] overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ItineraryList snapshot={snapshot} actions={actions} peers={kitPeers} />
        </div>
      </KitPanel>
    </div>
  )
}

/** 完整列表的初始界面状态：选中人民公园，第 2、3 天折叠 */
function resetKitUi() {
  const ui = useTripUi.getState()
  ui.reset()
  for (const day of demoTrip.days) if (day.collapsed) ui.setCollapsed(day.id, true)
  if (demoTrip.selectedStopId) ui.selectStop(demoTrip.selectedStopId)
}
