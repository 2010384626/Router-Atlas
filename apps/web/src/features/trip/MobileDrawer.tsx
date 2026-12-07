import { Map as MapIcon } from "lucide-react"
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react"
import { type ReactNode, useCallback, useLayoutEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"
import {
  DRAWER_SNAPS,
  type DrawerSnap,
  drawerHeights,
  drawerKeySnap,
  drawerSnapAt,
  shouldDragDrawer,
} from "./editorLayout"
import { PanelScrollArea, ScrollFade } from "./PanelScrollArea"
import { useTripUi } from "./uiStore"

export interface MobileDrawerProps {
  summary: ReactNode
  children?: ReactNode
  footer?: ReactNode
  controls?: ReactNode
  snap?: DrawerSnap
  onSnapChange?: (snap: DrawerSnap) => void
  onViewMap?: () => void
  onDayStep?: (step: -1 | 1) => void
  /** Only the viewport editor owns the global toast offset, not /dev/kit previews. */
  trackToast?: boolean
  className?: string
}

type Gesture = {
  source: "header" | "list"
  id: number
  x: number
  y: number
  height: number
  scrollTop: number
  axis: "x" | "y" | null
  samples: { y: number; time: number }[]
}
const GESTURE_SLOP = 10
const SWIPE_DISTANCE = 48
const BLOCKED_TARGET =
  'button, a, input, textarea, select, [role="switch"], [contenteditable="true"]'

/** Motion drives one height value; native touch arbitration leaves ordinary scrolling to the browser. */
export function MobileDrawer({
  summary,
  children,
  footer,
  controls,
  snap = "half",
  onSnapChange,
  onViewMap,
  onDayStep,
  trackToast = false,
  className,
}: MobileDrawerProps) {
  const { t } = useTranslation()
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const surface = useRef<HTMLElement>(null)
  const handle = useRef<HTMLButtonElement>(null)
  const height = useMotionValue(0)
  const heights = useRef(drawerHeights(0))
  const gesture = useRef<Gesture | null>(null)
  const animation = useRef<ReturnType<typeof animate> | null>(null)
  const requestedSnap = useRef<DrawerSnap | null>(null)
  const suppressClick = useRef(false)
  const [scrolled, setScrolled] = useState(false)
  const [dragging, setDragging] = useState(false)
  const latest = useRef({ snap, reduced, onSnapChange, onDayStep })
  latest.current = { snap, reduced, onSnapChange, onDayStep }
  const showList = snap !== "collapsed" || dragging

  const markMoving = useCallback(() => {
    animation.current?.stop()
    if (root.current) root.current.dataset.moving = "true"
  }, [])

  const settled = useCallback((target: number) => {
    const element = root.current
    if (!element) return
    // Padding reads this stable value, not a bounding box from the last animation frame.
    element.dataset.settledHeight = String(target)
    element.style.height = `${target}px`
    element
      .closest<HTMLElement>('[data-testid="editor-shell"]')
      ?.style.setProperty("--map-pad-bottom", `${target}px`)
    delete element.dataset.moving
    setDragging(false)
  }, [])

  function settle(next: DrawerSnap, velocity = 0) {
    requestedSnap.current = next
    markMoving()
    if (next === "collapsed" && root.current?.contains(document.activeElement))
      handle.current?.focus({ preventScroll: true })
    latest.current.onSnapChange?.(next)
    const target = heights.current[next]
    if (latest.current.reduced || Math.abs(height.get() - target) < 0.5) {
      height.set(target)
      settled(target)
    } else {
      animation.current = animate(height, target, {
        ...spring.drawer,
        velocity,
        onComplete: () => settled(target),
      })
    }
  }
  const settleRef = useRef(settle)
  settleRef.current = settle

  useLayoutEffect(() => {
    const element = root.current
    const shell = element?.closest<HTMLElement>('[data-testid="editor-shell"]')
    if (!element || !shell) return
    const updateOffset = (value: number) => {
      shell.style.setProperty("--drawer-live-height", `${value}px`)
      if (trackToast) document.documentElement.style.setProperty("--ra-drawer-height", `${value}px`)
    }
    const unsubscribe = height.on("change", updateOffset)
    const measure = () => {
      const safeBottom =
        Number.parseFloat(getComputedStyle(surface.current ?? element).paddingBottom) || 0
      const top = shell.querySelector<HTMLElement>('[data-testid="editor-mobile-top"]')
      const safeTop = Math.max(0, (top?.getBoundingClientRect().height ?? 56) - 56)
      heights.current = drawerHeights(shell.clientHeight, safeTop, safeBottom)
      gesture.current = null
      animation.current?.stop()
      const value = heights.current[latest.current.snap]
      height.set(value)
      updateOffset(value)
      settled(value)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(shell)
    return () => {
      observer.disconnect()
      unsubscribe()
      animation.current?.stop()
      shell.style.removeProperty("--drawer-live-height")
      if (trackToast) document.documentElement.style.removeProperty("--ra-drawer-height")
    }
  }, [height, trackToast, settled])

  // External changes (card selection, marker reveal, keyboard, View map) use the same spring.
  useLayoutEffect(() => {
    if (requestedSnap.current !== snap) settleRef.current(snap)
  }, [snap])

  useLayoutEffect(() => {
    const element = root.current
    const list = scroll.current
    if (!element || !list) return

    const start = (source: Gesture["source"], id: number, x: number, y: number) => {
      if (useTripUi.getState().dragPreview) return
      gesture.current = {
        source,
        id,
        x,
        y,
        height: height.get(),
        scrollTop: list.scrollTop,
        axis: null,
        samples: [{ y, time: performance.now() }],
      }
    }
    const move = (x: number, y: number, event: Event) => {
      const session = gesture.current
      if (!session) return
      if (useTripUi.getState().dragPreview) {
        gesture.current = null
        return
      }
      const dx = x - session.x
      const dy = y - session.y
      if (!session.axis) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < GESTURE_SLOP) return
        if (Math.abs(dx) > Math.abs(dy)) {
          if (session.source !== "header" || latest.current.snap !== "collapsed") {
            gesture.current = null
            return
          }
          session.axis = "x"
        } else {
          if (
            session.source === "list" &&
            !shouldDragDrawer(latest.current.snap, list.scrollTop, dy)
          ) {
            // Rebase while native content scrolls. A subsequent pull at the top can take over.
            session.y = y
            session.height = height.get()
            session.scrollTop = list.scrollTop
            session.samples = [{ y, time: performance.now() }]
            return
          }
          session.axis = "y"
          markMoving()
          setDragging(true)
        }
      }
      if (event.cancelable) event.preventDefault()
      suppressClick.current = true
      const now = performance.now()
      session.samples.push({ y, time: now })
      session.samples = session.samples.filter((sample) => now - sample.time <= 120)
      if (session.axis === "y") {
        const desired = session.height - dy
        height.set(Math.max(heights.current.collapsed, Math.min(heights.current.full, desired)))
        // A continuous upward swipe first opens the sheet, then scrolls the remaining distance.
        if (session.source === "list")
          list.scrollTop = session.scrollTop + Math.max(0, desired - heights.current.full)
      }
    }
    const end = (x: number, cancelled: boolean) => {
      const session = gesture.current
      gesture.current = null
      if (!session?.axis) return
      if (session.axis === "x") {
        if (!cancelled && Math.abs(x - session.x) >= SWIPE_DISTANCE)
          latest.current.onDayStep?.(x < session.x ? 1 : -1)
        return
      }
      const now = performance.now()
      const first = session.samples.find((sample) => now - sample.time <= 120)
      const last = session.samples.at(-1)
      const velocity =
        first && last && now > first.time ? ((first.y - last.y) / (now - first.time)) * 1000 : 0
      const next = cancelled
        ? latest.current.snap
        : drawerSnapAt(height.get(), velocity, heights.current)
      settleRef.current(next, cancelled ? 0 : velocity)
    }
    const pointerMove = (event: PointerEvent) => {
      if (gesture.current?.source === "header" && gesture.current.id === event.pointerId)
        move(event.clientX, event.clientY, event)
    }
    const pointerEnd = (event: PointerEvent) => {
      if (gesture.current?.source === "header" && gesture.current.id === event.pointerId)
        end(event.clientX, event.type === "pointercancel")
    }
    const headerStart = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null
      const onHandle = target?.closest('[data-testid="drawer-handle"]')
      if (
        !onHandle &&
        (!target?.closest('[data-testid="drawer-summary"]') ||
          (target.closest(BLOCKED_TARGET) && !target.closest('[data-drawer-gesture="true"]')))
      )
        return
      if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return
      suppressClick.current = false
      start("header", event.pointerId, event.clientX, event.clientY)
      ;(onHandle ?? target)?.setPointerCapture(event.pointerId)
    }
    const touchStart = (event: TouchEvent) => {
      const target = event.target instanceof Element ? event.target : null
      if (
        event.touches.length !== 1 ||
        !target ||
        (target.closest(BLOCKED_TARGET) && !target.closest('[data-testid="stop-card-body"]'))
      )
        return
      const touch = event.touches[0]
      suppressClick.current = false
      start("list", touch.identifier, touch.clientX, touch.clientY)
    }
    const touchMove = (event: TouchEvent) => {
      if (gesture.current?.source !== "list") return
      if (event.touches.length !== 1) {
        end(0, true)
        return
      }
      const touch = event.touches[0]
      if (gesture.current.id === touch.identifier) move(touch.clientX, touch.clientY, event)
    }
    const touchEnd = (event: TouchEvent) => {
      if (gesture.current?.source === "list")
        end(event.changedTouches[0]?.clientX ?? 0, event.type === "touchcancel")
    }
    const wheel = (event: WheelEvent) => {
      if (useTripUi.getState().dragPreview || Math.abs(event.deltaY) < 1) return
      if (latest.current.snap === "half" && event.deltaY > 0) {
        event.preventDefault()
        settleRef.current("full")
      } else if (latest.current.snap === "full" && list.scrollTop <= 0 && event.deltaY < 0) {
        event.preventDefault()
        settleRef.current("half")
      }
    }
    element.addEventListener("pointerdown", headerStart)
    window.addEventListener("pointermove", pointerMove, { passive: false })
    window.addEventListener("pointerup", pointerEnd)
    window.addEventListener("pointercancel", pointerEnd)
    list.addEventListener("touchstart", touchStart, { passive: true })
    list.addEventListener("touchmove", touchMove, { passive: false })
    list.addEventListener("touchend", touchEnd)
    list.addEventListener("touchcancel", touchEnd)
    list.addEventListener("wheel", wheel, { passive: false })
    return () => {
      element.removeEventListener("pointerdown", headerStart)
      window.removeEventListener("pointermove", pointerMove)
      window.removeEventListener("pointerup", pointerEnd)
      window.removeEventListener("pointercancel", pointerEnd)
      list.removeEventListener("touchstart", touchStart)
      list.removeEventListener("touchmove", touchMove)
      list.removeEventListener("touchend", touchEnd)
      list.removeEventListener("touchcancel", touchEnd)
      list.removeEventListener("wheel", wheel)
    }
  }, [height, markMoving])

  const clickHandle = (event: { detail: number }) => {
    if (event.detail && suppressClick.current) return
    settle(snap === "collapsed" ? "half" : snap === "half" ? "full" : "half")
  }
  return (
    <motion.div
      ref={root}
      data-testid="mobile-drawer"
      data-snap={snap}
      className={cn("absolute inset-x-0 bottom-0 z-(--z-drawer)", className)}
      style={{ height }}
    >
      {controls != null && (snap !== "full" || dragging) && (
        <div
          data-testid="drawer-controls"
          className="absolute right-[max(12px,env(safe-area-inset-right))] bottom-full mb-3"
        >
          {controls}
        </div>
      )}
      <section
        ref={surface}
        className="flex h-full flex-col rounded-t-lg border border-b-0 border-float-line bg-surface pb-[env(safe-area-inset-bottom)] shadow-(--shadow-panel)"
      >
        <div className="relative flex h-11 shrink-0 justify-center">
          <button
            ref={handle}
            type="button"
            role="slider"
            aria-label={t("a11y.drawerHandle")}
            aria-description={t("a11y.drawerInstructions")}
            aria-orientation="vertical"
            aria-valuemin={0}
            aria-valuemax={2}
            aria-valuenow={DRAWER_SNAPS.indexOf(snap)}
            aria-valuetext={t(`trip.drawer.${snap}`)}
            data-testid="drawer-handle"
            onClick={clickHandle}
            onKeyDown={(event) => {
              const next = drawerKeySnap(snap, event.key)
              if (next) {
                event.preventDefault()
                settle(next)
              } else if (
                snap === "collapsed" &&
                (event.key === "ArrowLeft" || event.key === "ArrowRight")
              ) {
                event.preventDefault()
                onDayStep?.(event.key === "ArrowRight" ? 1 : -1)
              }
            }}
            className="absolute top-0 z-2 flex h-11 w-16 touch-none items-start justify-center rounded-full pt-2"
          >
            <span aria-hidden="true" className="h-1 w-9 rounded-full bg-line-strong" />
          </button>
        </div>
        {snap === "full" && (
          <div className="flex shrink-0 justify-center pt-3">
            <Button
              data-testid="drawer-view-map"
              variant="secondary"
              size="sm"
              onClick={() => {
                handle.current?.focus({ preventScroll: true })
                settle("half")
                onViewMap?.()
              }}
            >
              <MapIcon className="size-3.5" aria-hidden="true" />
              {t("trip.viewMap")}
            </Button>
          </div>
        )}
        <div
          data-testid="drawer-summary"
          className="relative z-1 shrink-0 touch-none select-none px-[max(16px,env(safe-area-inset-left))] pt-2 pb-1"
        >
          {summary}
          <ScrollFade visible={showList && scrolled} />
        </div>
        <div
          inert={!showList}
          className={cn("flex min-h-0 flex-1 flex-col", !showList && "hidden")}
        >
          <PanelScrollArea ref={scroll} onScrolledChange={setScrolled}>
            {children}
          </PanelScrollArea>
          {footer}
        </div>
      </section>
    </motion.div>
  )
}
