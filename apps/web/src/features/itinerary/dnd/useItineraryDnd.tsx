import {
  type Announcements,
  type CollisionDetection,
  type DragOverEvent,
  DragOverlay,
  type DragStartEvent,
  type DropAnimationFunction,
  getScrollableAncestors,
  type KeyboardCoordinateGetter,
  KeyboardSensor,
  type Modifier,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core"
import { isKeyboardEvent } from "@dnd-kit/utilities"
import { LIMITS, POOL, type Stop, type TripSnapshot } from "@route-atlas/core"
import { useReducedMotion } from "motion/react"
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { createPortal } from "react-dom"
import { useTranslation } from "react-i18next"
import { notify } from "@/components/ui/toaster"
import type { TripActions } from "@/features/trip/contracts"
import { useTripUi } from "@/features/trip/uiStore"
import { dur, ease } from "@/lib/motion"
import { StopCard } from "../StopCard"
import { cssSpring, cssTransition } from "../springCss"
import { applyShift, cancelFlip, captureFlip, playFlip, prepareShift } from "./flip"
import {
  baseGroups,
  CARD_H,
  createDragModel,
  type DragModel,
  type Gap,
  type Geometry,
  gapFor,
  keyboardTarget,
  measureGeometry,
  NO_RESOLUTION,
  previewGroups,
  type Resolution,
  resolutionFor,
  resolvePointer,
  restingTop,
  sameResolution,
  sameTarget,
} from "./geometry"

/** 拖到折叠的天的标题上停留多久自动展开（DESIGN.md §5.2） */
const AUTO_EXPAND_MS = 500
/** 拖到列表上下边缘多少像素之内自动滚动（DESIGN.md §5.2） */
const AUTO_SCROLL_EDGE = 48
/** 放进折叠分组时，看不见的占位节点最多留多久（放下动画没跑起来时的兜底） */
const GHOST_MAX_MS = 1500
/** 放进折叠分组：浮层飞到标题行中间（标题行高 48 的一半 + 卡片高的一半） */
const HEADER_PULL = 24 + CARD_H / 2
/** "移到…"、删除之后的归位动画：记下位置后多久之内的那次提交才算数 */
const FLIP_MAX_AGE_MS = 600

/** 桌面端按住手柄移动 4px 即拿起（手柄之外的地方不能拖） */
const POINTER_OPTIONS = { activationConstraint: { distance: 4 } }
/** TouchSensor can cancel native scrolling after activation; PointerSensor cannot. */
export const TOUCH_OPTIONS = { activationConstraint: { delay: 250, tolerance: 8 } }
/** 浮层：层级 --z-drag；高度随内容（展开的卡片被拿起时也只显示收起态的那一行） */
const OVERLAY_STYLE: CSSProperties = { zIndex: "var(--z-drag)", height: "auto" }
const FADE = `opacity ${dur.fast * 1000}ms cubic-bezier(${ease.join(", ")})`

type Translate = ReturnType<typeof useTranslation>["t"]

/** 分组的显示名：天用它的名字，没有名字时为 "Day N"；候选池为"待安排" */
export function groupLabel(snapshot: TripSnapshot, groupId: string, t: Translate): string {
  if (groupId === POOL) return t("itinerary.pool")
  const index = snapshot.days.findIndex((day) => day.id === groupId)
  const day = snapshot.days[index]
  if (!day) return ""
  return day.title || t("common.dayN", { n: index + 1 })
}

export function findStop(snapshot: TripSnapshot, stopId: string): Stop | undefined {
  for (const day of snapshot.days) {
    const stop = day.stops.find((s) => s.id === stopId)
    if (stop) return stop
  }
  return snapshot.pool.find((s) => s.id === stopId)
}

/** 碰撞结果的 id：落点变了 id 就变，dnd-kit 才会触发 onDragOver（和读屏播报） */
function resolutionKey({ target, blocked }: Resolution) {
  if (target) return `target:${target.groupId}:${target.index}`
  return blocked ? `blocked:${blocked}` : "outside"
}

/** 列表的可见区域（视口坐标）：最近的滚动容器，没有时为视口 */
function visibleSpan(scrollEl: Element | null) {
  const viewport = { top: 0, bottom: window.innerHeight }
  if (!scrollEl || scrollEl === document.scrollingElement || scrollEl === document.body) {
    return viewport
  }
  const rect = scrollEl.getBoundingClientRect()
  return { top: Math.max(rect.top, 0), bottom: Math.min(rect.bottom, window.innerHeight) }
}

/** 一次拖拽的过程状态（不进 React 状态：指针每动一下都要读写） */
interface Session {
  model: DragModel
  /** model 依据的快照：拖拽中文档变了（撤销、M5 起还有协作者）就按新快照重建 */
  snapshot: TripSnapshot
  stop: Stop
  keyboard: boolean
  /** 被拖卡片开始时的视口 top（浮层的基准位置） */
  initialTop: number
  scrollEl: Element | null
  geometry: Geometry
  /** 各分组除被拖动的地方之外的顺序 */
  base: Record<string, string[]>
  resolution: Resolution
  gap: Gap | null
  /** 键盘拖动时浮层停靠的位置（相对列表） */
  restTop: number | null
  lastPointer: { x: number; y: number } | null
  expandGroup: string | null
  expandTimer: number | undefined
  /** 自动展开的高度动画进行到什么时候（performance.now）：之前不让位，免得卡片在还在长高的区域里被裁掉 */
  settleUntil: number
  settleTimer: number | undefined
  /** 最近一次播报的落点（resolutionKey）：同一个位置不重复播报，拿起后的第一次也不盖掉"已拿起" */
  announced: string
}

export interface ActiveDrag {
  stopId: string
  /** 来源分组 */
  groupId: string
  /** 开始时的序号（从 1 开始）与每日色号；待安排里的地方 color 为 null */
  index: number
  color: number | null
}

export interface UseItineraryDndOptions {
  snapshot: TripSnapshot
  actions: TripActions
  /** useTripUi 的 collapsed（天与 POOL） */
  collapsed: Record<string, true>
}

/**
 * 行程面板的拖拽（PLAN.md §11 M2、DESIGN.md §5.2），基于 dnd-kit 的 DndContext + DragOverlay：
 *
 * - 拿起：手柄上按住移动 4px（PointerSensor），或聚焦手柄按空格（KeyboardSensor）。卡片原位留下同高的虚线框，
 *   浮层显示被拿起的卡片（放大 1.02、旋转 1°、--shadow-drag）。
 * - 移动：落点按指针对着"基准布局"算（dnd/geometry.ts）；落点之后的元素整体下移让出空位（spring.smooth），
 *   空位中间是品牌色插入线。折叠的天：标题行变成该天的 tint，停 500ms 自动展开；空的天：虚线框变 tint。
 *   上下方向键在各位置之间一格一格走，跨天、进出待安排都可以。列表上下边缘 48px 内自动滚动。
 * - 放下：只在这时调用一次 actions.moveStop（位置没变就不调用）；浮层用 spring.snappy 落到位，原位的虚线框收起，
 *   其他卡片归位（FLIP）。Esc、或在面板外放开：取消，浮层飞回原位。
 * - 拖拽中不写文档：「假如现在放下」的顺序发布到 useTripUi.dragPreview（M3 的地图据此重画），放下 / 取消时清空。
 */
export function useItineraryDnd({ snapshot, actions, collapsed }: UseItineraryDndOptions) {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion() ?? false

  const listRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const spacerRef = useRef<HTMLDivElement>(null)
  const remeasureRef = useRef<() => void>(() => {})
  const session = useRef<Session | null>(null)
  const latest = useRef({ snapshot, actions, collapsed, reduceMotion, t })
  latest.current = { snapshot, actions, collapsed, reduceMotion, t }
  const flipRunning = useRef(new Set<Animation>())
  const pendingFlip = useRef<{
    before: Map<string, number>
    exclude: string | null
    at: number
  } | null>(null)
  const lastDrop = useRef<string | null>(null)
  const ghostTimer = useRef<number | undefined>(undefined)

  const [active, setActive] = useState<ActiveDrag | null>(null)
  const [hover, setHover] = useState<Resolution["hover"]>(null)
  const [ghost, setGhost] = useState<{ stopId: string; groupId: string } | null>(null)
  const [scrollThreshold, setScrollThreshold] = useState(0.1)
  const [, setTick] = useState(0)

  const isCollapsed = useCallback(
    (groupId: string) => Boolean(latest.current.collapsed[groupId]),
    [],
  )

  /**
   * 插入线放在空位的竖直中间（刚出现时只淡入，之后跟着空位滑动）；
   * 列表末尾的占位块同步长高，列表后面的内容也跟着让开（让位只用 transform，不改布局）。
   */
  const positionLine = useCallback((gap: Gap | null) => {
    const spacer = spacerRef.current
    if (spacer) {
      spacer.style.transition = latest.current.reduceMotion
        ? ""
        : cssTransition("height", cssSpring.smooth)
      spacer.style.height = `${gap?.shift ?? 0}px`
    }
    const line = lineRef.current
    if (!line) return
    if (!gap) {
      line.style.opacity = "0"
      return
    }
    const visible = line.style.opacity === "1"
    line.style.transition =
      visible && !latest.current.reduceMotion
        ? `${cssTransition("transform", cssSpring.smooth)}, ${FADE}`
        : FADE
    line.style.transform = `translate3d(0, ${gap.slotTop + CARD_H / 2}px, 0)`
    line.style.opacity = "1"
  }, [])

  const autoExpand = useCallback((groupId: string) => {
    const s = session.current
    if (!s || s.expandGroup !== groupId) return
    s.expandTimer = undefined
    // 展开的高度动画（Collapse，spring.smooth）结束之后再让位，然后按最终布局重新测量一次
    const settle = latest.current.reduceMotion ? 0 : cssSpring.smooth.duration
    s.settleUntil = performance.now() + settle
    window.clearTimeout(s.settleTimer)
    s.settleTimer = window.setTimeout(() => remeasureRef.current(), settle + 30)
    useTripUi.getState().setCollapsed(groupId, false)
  }, [])

  /** 采用新的落点：让位、插入线、高亮、自动展开计时、发布预览 */
  const applyResolution = useCallback(
    (next: Resolution, force = false) => {
      const s = session.current
      if (!s) return
      const changed = !sameResolution(s.resolution, next)
      if (!changed && !force) return
      s.resolution = next
      const previousRest = s.restTop
      const gap =
        performance.now() < s.settleUntil ? null : gapFor(s.model, s.geometry, next.target)
      s.gap = gap
      applyShift(s.geometry.flip, gap ? gap.anchor : Number.POSITIVE_INFINITY, gap?.shift ?? 0)
      s.restTop = restingTop(s.model, s.geometry, next.target, gap)
      positionLine(gap)
      if (changed) {
        setHover((current) =>
          current?.groupId === next.hover?.groupId && current?.kind === next.hover?.kind
            ? current
            : next.hover,
        )
        const header = next.hover?.kind === "header" ? next.hover.groupId : null
        if (header !== s.expandGroup) {
          window.clearTimeout(s.expandTimer)
          s.expandGroup = header
          s.expandTimer = header
            ? window.setTimeout(() => autoExpand(header), AUTO_EXPAND_MS)
            : undefined
        }
        useTripUi.getState().setDragPreview({
          stopId: s.model.stopId,
          groups: previewGroups(s.base, s.model.stopId, next.target ?? s.model.origin),
        })
      }
      // 键盘拖动：浮层停靠的位置由修饰器读出，需要重渲染一次
      if (s.keyboard && (changed || s.restTop !== previousRest)) setTick((n) => n + 1)
    },
    [autoExpand, positionLine],
  )

  /** 布局变了（展开 / 收起动画、列表重渲染）：重新量基准布局，落点按新布局再算一遍 */
  const remeasure = useCallback(() => {
    const s = session.current
    const root = listRef.current
    if (!s || !root) return
    const current = latest.current.snapshot
    if (s.snapshot !== current) {
      // 地方本身没了就沿用旧的（放下时会再检查一次）
      const model = createDragModel(current, s.model.stopId, isCollapsed)
      if (model) {
        s.model = model
        s.base = baseGroups(current, s.model.stopId)
      }
      s.snapshot = current
    }
    s.geometry = measureGeometry(root)
    if (!latest.current.reduceMotion) prepareShift(s.geometry.flip)
    let next = s.resolution
    if (!s.keyboard && s.lastPointer) {
      next = resolvePointer(
        s.model,
        s.geometry,
        s.lastPointer,
        root.getBoundingClientRect(),
        visibleSpan(s.scrollEl),
      )
    } else if (s.resolution.target) {
      next = resolutionFor(s.model, s.resolution.target)
    }
    applyResolution(next, true)
  }, [applyResolution, isCollapsed])
  remeasureRef.current = remeasure

  const collisionDetection = useCallback<CollisionDetection>(({ pointerCoordinates }) => {
    const s = session.current
    const root = listRef.current
    if (!s || !root) return []
    let resolution = s.resolution
    // 键盘拖动时没有指针坐标：落点由方向键决定（coordinateGetter），这里原样报告
    if (!s.keyboard && pointerCoordinates) {
      s.lastPointer = { x: pointerCoordinates.x, y: pointerCoordinates.y }
      resolution = resolvePointer(
        s.model,
        s.geometry,
        s.lastPointer,
        root.getBoundingClientRect(),
        visibleSpan(s.scrollEl),
      )
    }
    return [{ id: resolutionKey(resolution), data: { resolution } }]
  }, [])

  const onDragStart = useCallback(
    ({ active: dragged, activatorEvent }: DragStartEvent) => {
      const root = listRef.current
      const { snapshot: current, reduceMotion: reduce } = latest.current
      const stopId = String(dragged.id)
      const model = createDragModel(current, stopId, isCollapsed)
      const stop = findStop(current, stopId)
      if (!root || !model || !stop) return

      cancelFlip(flipRunning.current)
      pendingFlip.current = null
      window.clearTimeout(ghostTimer.current)
      setGhost(null)

      // 被拖的卡片保持选中（地图上的标记也是，DESIGN.md §5.2）；展开着的先收起
      const ui = useTripUi.getState()
      if (ui.expandedStopId === stopId) ui.toggleExpanded(stopId)
      else ui.selectStop(stopId, { expand: false })

      const keyboard = isKeyboardEvent(activatorEvent)
      if (activatorEvent.type === "touchstart") {
        try {
          navigator.vibrate?.(10)
        } catch {
          // Haptics are optional; unsupported/restricted devices keep the same drag behavior.
        }
      }
      const node = root.querySelector<HTMLElement>(`[data-dnd-stop="${CSS.escape(stopId)}"]`)
      const scrollEl = getScrollableAncestors(root, 1)[0] ?? null
      const geometry = measureGeometry(root)
      if (!reduce) prepareShift(geometry.flip)
      const base = baseGroups(current, stopId)
      session.current = {
        model,
        snapshot: current,
        stop,
        keyboard,
        initialTop: node?.getBoundingClientRect().top ?? 0,
        scrollEl,
        geometry,
        base,
        resolution: resolutionFor(model, model.origin),
        gap: null,
        restTop: restingTop(model, geometry, model.origin, null),
        lastPointer: null,
        expandGroup: null,
        expandTimer: undefined,
        settleUntil: 0,
        settleTimer: undefined,
        announced: resolutionKey(resolutionFor(model, model.origin)),
      }

      const day = current.days.find((d) => d.id === model.origin.groupId)
      setActive({
        stopId,
        groupId: model.origin.groupId,
        index: model.origin.index + 1,
        color: day ? day.color : null,
      })
      // dnd-kit 的自动滚动阈值是滚动容器高度的比例：换算成 48px
      const height =
        !scrollEl || scrollEl === document.scrollingElement
          ? window.innerHeight
          : scrollEl.clientHeight
      setScrollThreshold(Math.min(0.4, Math.max(0.02, AUTO_SCROLL_EDGE / Math.max(height, 1))))
      ui.setDragPreview({ stopId, groups: previewGroups(base, stopId, model.origin) })
      if (!keyboard) document.body.style.cursor = "grabbing"
    },
    [isCollapsed],
  )

  const onDragOver = useCallback(
    ({ collisions }: DragOverEvent) => {
      const resolution = collisions?.[0]?.data?.resolution as Resolution | undefined
      applyResolution(resolution ?? NO_RESOLUTION)
    },
    [applyResolution],
  )

  /** 放下（commit）或取消：只在放下且位置变了时写一次文档 */
  const finish = useCallback(
    (commit: boolean) => {
      const s = session.current
      if (!s) return
      session.current = null
      window.clearTimeout(s.expandTimer)
      window.clearTimeout(s.settleTimer)
      const root = listRef.current
      const { snapshot: current, actions: act, t: translate } = latest.current
      const { stopId, origin } = s.model
      const target = s.resolution.target
      const groupExists =
        target !== null &&
        (target.groupId === POOL || current.days.some((day) => day.id === target.groupId))
      const landed = commit && target !== null && groupExists && !!findStop(current, stopId)

      if (root) {
        pendingFlip.current = {
          before: captureFlip(root),
          exclude: `stop:${stopId}`,
          at: performance.now(),
        }
      }
      lastDrop.current =
        landed && target
          ? translate("a11y.moved", {
              day: groupLabel(current, target.groupId, translate),
              index: target.index + 1,
            })
          : translate("a11y.dragCancel", { name: s.stop.name })

      if (landed && target && !sameTarget(target, origin)) {
        if (isCollapsed(target.groupId)) {
          setGhost({ stopId, groupId: target.groupId })
          window.clearTimeout(ghostTimer.current)
          ghostTimer.current = window.setTimeout(() => setGhost(null), GHOST_MAX_MS)
        }
        act.moveStop(stopId, { dayId: target.groupId, index: target.index })
      } else if (commit && s.resolution.blocked) {
        notify.message(translate("itinerary.limitPerDay", { max: LIMITS.stopsPerDayMax }))
      }

      setActive(null)
      setHover(null)
      positionLine(null)
      useTripUi.getState().setDragPreview(null)
      document.body.style.cursor = ""
    },
    [isCollapsed, positionLine],
  )

  const onDragEnd = useCallback(() => finish(true), [finish])
  const onDragCancel = useCallback(() => finish(false), [finish])

  /** 方向键：按"位置"一格一格移动（geometry.keyboardTarget），浮层停到新的空位 */
  const coordinateGetter = useCallback<KeyboardCoordinateGetter>(
    (event, { currentCoordinates }) => {
      const s = session.current
      if (!s) return undefined
      if (event.code === "ArrowLeft" || event.code === "ArrowRight") event.preventDefault()
      const step = event.code === "ArrowDown" ? 1 : event.code === "ArrowUp" ? -1 : 0
      if (step === 0) return undefined
      event.preventDefault()
      const next = keyboardTarget(s.model, s.resolution.target ?? s.model.origin, step)
      if (!next) return undefined
      applyResolution(next)
      const root = listRef.current
      if (!root || s.restTop === null) return currentCoordinates
      // 返回空位的位置：KeyboardSensor 据此在需要时滚动列表
      return { x: currentCoordinates.x, y: root.getBoundingClientRect().top + s.restTop }
    },
    [applyResolution],
  )

  const keyboardOptions = useMemo(
    () => ({
      coordinateGetter,
      scrollBehavior: (reduceMotion ? "auto" : "smooth") as ScrollBehavior,
    }),
    [coordinateGetter, reduceMotion],
  )
  const sensors = useSensors(
    useSensor(MouseSensor, POINTER_OPTIONS),
    useSensor(TouchSensor, TOUCH_OPTIONS),
    useSensor(KeyboardSensor, keyboardOptions),
  )

  /** 键盘拖动：浮层停在空位上（指针拖动时跟着指针） */
  const overlayModifiers = useMemo<Modifier[]>(
    () => [
      ({ transform }) => {
        const s = session.current
        const root = listRef.current
        if (!s?.keyboard || s.restTop === null || !root) return transform
        return {
          ...transform,
          x: 0,
          y: root.getBoundingClientRect().top + s.restTop - s.initialTop,
        }
      },
    ],
    [],
  )
  const overlayTransition = useCallback(
    (activatorEvent: Event | null) =>
      isKeyboardEvent(activatorEvent) && !reduceMotion
        ? cssTransition("transform", cssSpring.snappy)
        : undefined,
    [reduceMotion],
  )

  /**
   * 放下动画：浮层用 spring.snappy 落到卡片的新位置，同时转正、缩回、阴影恢复（data-dropping）；
   * 落地前真实的卡片先隐藏。放进折叠的分组时朝标题行缩小淡出。取消时同样飞回原位。
   */
  const dropAnimation = useCallback<DropAnimationFunction>(
    ({ active: dropped, dragOverlay, transform }) => {
      const node = dropped.node
      const intoCollapsed = node.dataset.ghost === "true"
      const done = () => {
        node.style.opacity = ""
        if (intoCollapsed) {
          window.clearTimeout(ghostTimer.current)
          setGhost(null)
        }
      }
      if (latest.current.reduceMotion) {
        done()
        return
      }
      node.style.opacity = "0"
      dragOverlay.node.setAttribute("data-dropping", "")
      const x = transform.x + dropped.rect.left - dragOverlay.rect.left
      const y = transform.y + dropped.rect.top - dragOverlay.rect.top
      const from = `translate3d(${transform.x}px, ${transform.y}px, 0)`
      const keyframes: Keyframe[] = intoCollapsed
        ? [
            { transform: from, opacity: 1 },
            { transform: `translate3d(${x}px, ${y - HEADER_PULL}px, 0) scale(0.92)`, opacity: 0 },
          ]
        : [{ transform: from }, { transform: `translate3d(${x}px, ${y}px, 0)` }]
      const animation = dragOverlay.node.animate(keyframes, {
        duration: cssSpring.snappy.duration,
        easing: cssSpring.snappy.easing,
        fill: "forwards",
      })
      return animation.finished.then(done, done)
    },
    [],
  )

  /** 读屏播报（aria-live）与操作说明，随界面语言变化 */
  const accessibility = useMemo(() => {
    const label = (groupId: string) => groupLabel(latest.current.snapshot, groupId, t)
    const announcements: Announcements = {
      onDragStart: () => {
        const s = session.current
        if (!s) return undefined
        return t("a11y.dragStart", {
          name: s.stop.name,
          day: label(s.model.origin.groupId),
          index: s.model.origin.index + 1,
        })
      },
      onDragOver: () => {
        const s = session.current
        if (!s) return undefined
        const key = resolutionKey(s.resolution)
        if (key === s.announced) return undefined
        s.announced = key
        const { target, blocked } = s.resolution
        if (target)
          return t("a11y.dragOver", { day: label(target.groupId), index: target.index + 1 })
        if (blocked) return t("itinerary.limitPerDay", { max: LIMITS.stopsPerDayMax })
        return t("a11y.dragOutside")
      },
      onDragEnd: () => lastDrop.current ?? undefined,
      onDragCancel: () => lastDrop.current ?? undefined,
    }
    return { announcements, screenReaderInstructions: { draggable: t("a11y.dragInstructions") } }
  }, [t])

  const autoScroll = useMemo(() => ({ threshold: { x: 0, y: scrollThreshold } }), [scrollThreshold])

  /** "移到…"、删除等之前调用：记下位置，文档变化后其他卡片从旧位置归位 */
  const capture = useCallback((exclude?: string) => {
    const root = listRef.current
    if (!root || session.current) return
    pendingFlip.current = {
      before: captureFlip(root),
      exclude: exclude ? `stop:${exclude}` : null,
      at: performance.now(),
    }
  }, [])

  // 每次提交之后：播放待播的归位动画；拖拽中重新测量（列表重渲染可能改变了布局）
  useLayoutEffect(() => {
    const root = listRef.current
    const flip = pendingFlip.current
    if (root && flip) {
      pendingFlip.current = null
      if (performance.now() - flip.at < FLIP_MAX_AGE_MS) {
        playFlip(root, flip.before, flipRunning.current, {
          exclude: flip.exclude,
          animate: !latest.current.reduceMotion,
        })
      }
    }
    if (session.current) remeasure()
  })

  // 拖拽中列表高度变化（自动展开、收起被拖卡片的展开区）时逐帧重新测量
  useEffect(() => {
    if (!active) return
    const root = listRef.current
    if (!root || typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(() => remeasure())
    observer.observe(root)
    return () => observer.disconnect()
  }, [active, remeasure])

  // 卸载时如果还在拖：清掉全局的光标与预览
  useEffect(
    () => () => {
      window.clearTimeout(ghostTimer.current)
      const s = session.current
      if (!s) return
      window.clearTimeout(s.expandTimer)
      window.clearTimeout(s.settleTimer)
      session.current = null
      document.body.style.cursor = ""
      useTripUi.getState().setDragPreview(null)
    },
    [],
  )

  const overlayStop = active
    ? (findStop(snapshot, active.stopId) ?? session.current?.stop)
    : undefined
  const overlay = createPortal(
    <DragOverlay
      dropAnimation={dropAnimation}
      modifiers={overlayModifiers}
      transition={overlayTransition}
      className="group/drag-overlay"
      style={OVERLAY_STYLE}
    >
      {active && overlayStop ? (
        <div inert className="pointer-events-none">
          <StopCard
            stop={overlayStop}
            index={active.index}
            color={active.color ?? undefined}
            pool={active.color === null}
            groupId={active.groupId}
            lifted
          />
        </div>
      ) : null}
    </DragOverlay>,
    document.body,
  )

  return {
    listRef,
    lineRef,
    spacerRef,
    active,
    hover,
    ghost,
    capture,
    overlay,
    contextProps: {
      sensors,
      collisionDetection,
      onDragStart,
      onDragOver,
      onDragEnd,
      onDragCancel,
      accessibility,
      autoScroll,
    },
  }
}
