import { type Place, POOL, type TripSnapshot } from "@route-atlas/core"
import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { cssSpring } from "@/features/itinerary/springCss"
import type { PeerMaps } from "@/features/itinerary/types"
import { useTripUi } from "@/features/trip/uiStore"
import { useTheme } from "@/lib/theme"
import { createMapAdapter } from "./adapters"
import type { MapAdapter, MapEvents, MapPadding, RouteSpec } from "./adapters/types"
import { dayTone } from "./dayTone"
import { MapLoadError } from "./MapLoadError"
import { prefersReducedMotion } from "./markerDom"
import { observeMapPadding } from "./padding"
import { allStops, snapshotMapSpecs } from "./specs"

export interface MapCanvasProps {
  snapshot: TripSnapshot
  peers?: PeerMaps
  preview?: Place | null
  onMapClick?: (event: MapEvents["click"]) => void
  onRevealStop?: () => void
  onReady?: (adapter: MapAdapter | null) => void
}

export function MapCanvas({
  snapshot,
  peers,
  preview,
  onMapClick,
  onRevealStop,
  onReady,
}: MapCanvasProps) {
  const { t } = useTranslation()
  const theme = useTheme()
  const selectedStopId = useTripUi((s) => s.selectedStopId)
  const expandedStopId = useTripUi((s) => s.expandedStopId)
  const focusedDayId = useTripUi((s) => s.focusedDayId)
  const dragPreview = useTripUi((s) => s.dragPreview)
  const host = useRef<HTMLDivElement>(null)
  const [adapter, setAdapter] = useState<MapAdapter | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [hoveredStopId, setHoveredStopId] = useState<string | null>(null)
  const previousSnapshot = useRef(snapshot)
  const previousRoutes = useRef<RouteSpec[] | null>(null)
  const padding = useRef<MapPadding>({ top: 0, right: 0, bottom: 0, left: 0 })
  const previousSelection = useRef("")
  const previousFocus = useRef<string | null>(null)
  const latest = useRef({ snapshot, theme, onMapClick, onRevealStop })
  latest.current = { snapshot, theme, onMapClick, onRevealStop }

  useEffect(() => {
    const element = host.current
    if (!element) return
    // Retry is the only reason to replace a mounted adapter.
    void attempt
    const map = createMapAdapter()
    let disposed = false
    let stopPadding: (() => void) | undefined
    let scrollFrame = 0
    let scrollTimer = 0
    let highlightedCard: HTMLElement | null = null
    const shell = element.closest<HTMLElement>('[data-testid="editor-shell"]')
    const initial = latest.current
    previousSelection.current = ""
    previousFocus.current = null
    const card = (id: string) =>
      shell?.querySelector<HTMLElement>(`[data-stop-id="${CSS.escape(id)}"]`)
    const markerClick = ({ id }: MapEvents["markerClick"]) => {
      const stop = allStops(latest.current.snapshot).find((item) => item.id === id)
      if (!stop) return
      latest.current.onRevealStop?.()
      previousSelection.current = `${id}/${id}`
      const ui = useTripUi.getState()
      ui.setCollapsed(stop.dayId, false)
      ui.selectStop(id)
      if (stop.dayId !== POOL) ui.setActiveDay(stop.dayId)
      cancelAnimationFrame(scrollFrame)
      clearTimeout(scrollTimer)
      const scroll = () => {
        if (useTripUi.getState().selectedStopId !== id) return
        card(id)?.scrollIntoView({
          block: "center",
          behavior: prefersReducedMotion() ? "instant" : "smooth",
        })
      }
      scrollFrame = requestAnimationFrame(scroll)
      // A collapsed day and the card both animate open; centre again after their layout settles.
      if (!prefersReducedMotion())
        scrollTimer = window.setTimeout(scroll, cssSpring.smooth.duration)
    }
    const stopEvents = [
      map.on("click", (event) => latest.current.onMapClick?.(event)),
      map.on("markerClick", markerClick),
      map.on("dayTagClick", ({ dayId }) => {
        const ui = useTripUi.getState()
        ui.setActiveDay(dayId)
        ui.toggleFocusDay(dayId)
      }),
      map.on("markerHover", ({ id }) => {
        if (highlightedCard) delete highlightedCard.dataset.mapHovered
        highlightedCard = id ? (card(id) ?? null) : null
        if (highlightedCard) highlightedCard.dataset.mapHovered = "true"
        setHoveredStopId(id)
      }),
    ]
    const fromList = (target: EventTarget | null) =>
      target instanceof Element && target.closest('[data-testid="itinerary-list"]')
        ? target.closest<HTMLElement>("[data-stop-id]")
        : null
    const enter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      const target = fromList(event.target)
      if (target && !(event.relatedTarget instanceof Node && target.contains(event.relatedTarget)))
        setHoveredStopId(target.dataset.stopId ?? null)
    }
    const leave = (event: PointerEvent) => {
      const target = fromList(event.target)
      if (target && !(event.relatedTarget instanceof Node && target.contains(event.relatedTarget)))
        setHoveredStopId(null)
    }
    shell?.addEventListener("pointerover", enter)
    shell?.addEventListener("pointerout", leave)
    void map
      .mount(element, {
        center: { lat: initial.snapshot.meta.regionLat, lng: initial.snapshot.meta.regionLng },
        zoom: 12,
        theme: initial.theme,
      })
      .then(() => {
        if (disposed) return
        stopPadding = observeMapPadding(element, map, (value) => {
          padding.current = value
        })
        previousSnapshot.current = latest.current.snapshot
        const stops = allStops(latest.current.snapshot)
        if (stops.length) map.flyTo({ bounds: stops }, { duration: 0 })
        setAdapter(map)
        setFailed(false)
      })
      .catch(() => {
        if (disposed) return
        map.destroy()
        setAdapter(null)
        setFailed(true)
      })
    return () => {
      disposed = true
      cancelAnimationFrame(scrollFrame)
      clearTimeout(scrollTimer)
      stopPadding?.()
      for (const stop of stopEvents) stop()
      shell?.removeEventListener("pointerover", enter)
      shell?.removeEventListener("pointerout", leave)
      if (highlightedCard) delete highlightedCard.dataset.mapHovered
      map.destroy()
    }
  }, [attempt])

  useEffect(() => {
    if (!adapter) return
    onReady?.(adapter)
    return () => onReady?.(null)
  }, [adapter, onReady])

  useEffect(() => {
    if (!adapter) return
    adapter.setTheme(theme)
    const specs = snapshotMapSpecs(snapshot, {
      selectedStopId,
      focusedDayId,
      hoveredStopId,
      dragPreview,
      preview,
      peers,
      tone: dayTone,
      dayLabel: (n) => t("common.dayN", { n }),
      peerLabel: (name, dragging) => t(dragging ? "a11y.draggedBy" : "a11y.selectedBy", { name }),
    })
    adapter.setMarkers(specs.markers)
    const previous = previousRoutes.current
    const previousStopIds = new Set(allStops(previousSnapshot.current).map((stop) => stop.id))
    const added = allStops(snapshot).filter((stop) => !previousStopIds.has(stop.id))
    let revealLastSegment: string | undefined
    if (added.length === 1 && previous) {
      const addedStop = added[0]
      if (addedStop) {
        const day = snapshot.days.find((item) => item.id === addedStop.dayId)
        const isLastStop = day?.stops.at(-1)?.id === addedStop.id
        const previousDay = previousSnapshot.current.days.find(
          (item) => item.id === addedStop.dayId,
        )
        const followsPreviousStop = day?.stops.at(-2)?.id === previousDay?.stops.at(-1)?.id
        // A day with one place has no route yet; its first segment still grows on append.
        const oldPaths = previous.find((route) => route.id === addedStop.dayId)?.paths ?? []
        const newRoute = specs.routes.find((route) => route.id === addedStop.dayId)
        if (
          isLastStop &&
          followsPreviousStop &&
          newRoute &&
          newRoute.paths.length === oldPaths.length + 1 &&
          oldPaths.every(
            (path, index) => JSON.stringify(path) === JSON.stringify(newRoute.paths[index]),
          )
        )
          revealLastSegment = newRoute.id
      }
    }
    adapter.setRoutes(specs.routes, { revealLastSegment })
    previousRoutes.current = specs.routes.map((route) => structuredClone(route))
  }, [
    adapter,
    snapshot,
    theme,
    t,
    selectedStopId,
    focusedDayId,
    hoveredStopId,
    dragPreview,
    preview,
    peers,
  ])

  useEffect(() => {
    if (!adapter || !host.current) return
    const before = new Set(allStops(previousSnapshot.current).map((stop) => stop.id))
    previousSnapshot.current = snapshot
    const added = allStops(snapshot).filter((stop) => !before.has(stop.id))
    const last = added.at(-1)
    if (!last) return
    const shell = host.current.closest('[data-testid="editor-shell"]')
    const cards = added.flatMap((stop) => {
      const card = shell?.querySelector<HTMLElement>(`[data-stop-id="${CSS.escape(stop.id)}"]`)
      return card ? [card] : []
    })
    for (const card of cards) card.dataset.mapAdded = "true"
    const frame = requestAnimationFrame(() =>
      cards.at(-1)?.scrollIntoView({
        block: "nearest",
        behavior: prefersReducedMotion() ? "instant" : "smooth",
      }),
    )
    const clear = () => {
      for (const card of cards) delete card.dataset.mapAdded
    }
    const timer = window.setTimeout(clear, 800)
    const rect = host.current.getBoundingClientRect()
    const pad = padding.current
    const outside = added.some((stop) => {
      const p = adapter.project(stop)
      return (
        !p ||
        p.x < pad.left + 32 ||
        p.x > rect.width - pad.right - 32 ||
        p.y < pad.top + 32 ||
        p.y > rect.height - pad.bottom - 32
      )
    })
    if (outside) {
      const siblings = snapshot.days.find((day) => day.id === last.dayId)?.stops ?? []
      const previous = siblings.at(-2)
      adapter.flyTo(
        { bounds: previous && added.length === 1 ? [previous, last] : added },
        { duration: 600 },
      )
    }
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      clear()
    }
  }, [adapter, snapshot])

  useEffect(() => {
    if (!adapter) return
    const selection = `${selectedStopId ?? ""}/${expandedStopId ?? ""}`
    if (selection === previousSelection.current) return
    previousSelection.current = selection
    if (!selectedStopId || adapter.isInteracting() || useTripUi.getState().dragPreview) return
    const stop = allStops(latest.current.snapshot).find((item) => item.id === selectedStopId)
    if (stop)
      adapter.flyTo(
        { center: stop, zoom: adapter.getZoom() < 14 ? 15 : undefined },
        { duration: 600 },
      )
  }, [adapter, selectedStopId, expandedStopId])

  useEffect(() => {
    if (!adapter || focusedDayId === previousFocus.current) return
    previousFocus.current = focusedDayId
    if (!focusedDayId || adapter.isInteracting()) return
    const day = latest.current.snapshot.days.find((item) => item.id === focusedDayId)
    if (day?.stops.length) adapter.flyTo({ bounds: day.stops }, { duration: 600 })
  }, [adapter, focusedDayId])

  return (
    <div className="absolute inset-0" data-testid="map-canvas">
      <div ref={host} className="absolute inset-0" />
      {failed && (
        <MapLoadError
          onRetry={() => {
            setFailed(false)
            setAttempt((value) => value + 1)
          }}
        />
      )}
    </div>
  )
}
