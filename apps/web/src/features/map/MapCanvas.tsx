import { formatDistance, type Place, POOL, type TripSnapshot } from "@route-atlas/core"
import { useEffect, useMemo, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { cssSpring } from "@/features/itinerary/springCss"
import type { PeerMaps } from "@/features/itinerary/types"
import { routeBounds } from "@/features/route/model"
import type { DayRoutesState } from "@/features/route/types"
import { useTripUi } from "@/features/trip/uiStore"
import { useLang } from "@/lib/i18n"
import { useTheme } from "@/lib/theme"
import { createMapAdapter } from "./adapters"
import type { MapAdapter, MapEvents, MapPadding, RouteSpec } from "./adapters/types"
import { dayTone, transitPalette } from "./dayTone"
import { useLayerPreferences } from "./layerPreferences"
import { MapLoadError } from "./MapLoadError"
import { prefersReducedMotion } from "./markerDom"
import { crossDayPaths, selectedWalkRing } from "./overlays"
import { observeMapPadding } from "./padding"
import { RouteLegend } from "./RouteLegend"
import { RoutePresentation } from "./routePresentation"
import { allStops, snapshotMapSpecs } from "./specs"

export interface MapCanvasProps {
  snapshot: TripSnapshot
  dayRoutes?: DayRoutesState
  peers?: PeerMaps
  preview?: Place | null
  onMapClick?: (event: MapEvents["click"]) => void
  onRevealStop?: () => void
  onReady?: (adapter: MapAdapter | null) => void
}

export function MapCanvas({
  snapshot,
  dayRoutes,
  peers,
  preview,
  onMapClick,
  onRevealStop,
  onReady,
}: MapCanvasProps) {
  const { t } = useTranslation()
  const lang = useLang()
  const theme = useTheme()
  const { walkRing, traffic, crossDayArcs } = useLayerPreferences()
  const dayArcs = useMemo(
    () => (crossDayArcs ? crossDayPaths(snapshot.days) : []),
    [crossDayArcs, snapshot.days],
  )
  const selectedStopId = useTripUi((s) => s.selectedStopId)
  const expandedStopId = useTripUi((s) => s.expandedStopId)
  const focusedDayId = useTripUi((s) => s.focusedDayId)
  const dragPreview = useTripUi((s) => s.dragPreview)
  const activeDayId = useTripUi((s) => s.activeDayId)
  const optimizePreview = useTripUi((s) => s.optimizePreview)
  const [numberedPreview, setNumberedPreview] = useState<typeof optimizePreview>(null)
  const [showDistance, setShowDistance] = useState(false)
  const host = useRef<HTMLDivElement>(null)
  const [adapter, setAdapter] = useState<MapAdapter | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [hoveredStopId, setHoveredStopId] = useState<string | null>(null)
  const previousSnapshot = useRef(snapshot)
  const previousRoutes = useRef<RouteSpec[] | null>(null)
  const padding = useRef<MapPadding>({ top: 0, right: 0, bottom: 0, left: 0 })
  const [legendPadding, setLegendPadding] = useState(padding.current)
  const previousSelection = useRef("")
  const previousFocus = useRef<string | null>(null)
  const latest = useRef({ snapshot, dayRoutes, theme, onMapClick, onRevealStop })
  latest.current = { snapshot, dayRoutes, theme, onMapClick, onRevealStop }
  const presentation = useMemo(() => (adapter ? new RoutePresentation(adapter) : null), [adapter])
  const specOptions = useMemo(
    () => ({
      selectedStopId,
      focusedDayId,
      activeDayId,
      hoveredStopId,
      dragPreview,
      optimizePreview,
      previewNumbers: numberedPreview === optimizePreview || prefersReducedMotion(),
      dayRoutes,
      showDistance,
      preview,
      peers,
      tone: dayTone,
      transitPalette: transitPalette(),
      dayLabel: (n: number) => t("common.dayN", { n }),
      dayDistanceLabel: (label: string, total: { distanceM: number; estimate: boolean }) => {
        const distance = formatDistance(lang, total.distanceM)
        return t("route.dayDistance", {
          day: label,
          distance: total.estimate ? t("route.approximateDistance", { distance }) : distance,
        })
      },
      peerLabel: (name: string, dragging: boolean) =>
        t(dragging ? "a11y.draggedBy" : "a11y.selectedBy", { name }),
      // Theme is a dependency because tones read the current CSS variables.
      theme,
    }),
    [
      selectedStopId,
      focusedDayId,
      activeDayId,
      hoveredStopId,
      dragPreview,
      optimizePreview,
      numberedPreview,
      dayRoutes,
      showDistance,
      preview,
      peers,
      theme,
      t,
      lang,
    ],
  )
  const specs = useMemo(() => snapshotMapSpecs(snapshot, specOptions), [snapshot, specOptions])

  useEffect(() => {
    if (!optimizePreview) return
    const timer = setTimeout(
      () => setNumberedPreview(optimizePreview),
      prefersReducedMotion() ? 0 : 300,
    )
    return () => clearTimeout(timer)
  }, [optimizePreview])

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
      map.on("viewChange", () => setShowDistance(map.getZoom() >= 13)),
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
          setLegendPadding(value)
        })
        previousSnapshot.current = latest.current.snapshot
        previousRoutes.current = null
        const bounds = routeBounds(latest.current.snapshot, latest.current.dayRoutes)
        if (bounds.length) map.flyTo({ bounds }, { duration: 0 })
        setShowDistance(map.getZoom() >= 13)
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
    const style = getComputedStyle(document.documentElement)
    adapter.setOverlays({
      walkRingCenter: walkRing
        ? selectedWalkRing(snapshot, selectedStopId, (n) =>
            style.getPropertyValue(n === null ? "--brand" : `--day-${n}`).trim(),
          )
        : null,
      showTraffic: traffic,
      crossDayArcs: dayArcs,
      arcColor: style.getPropertyValue("--ink-3").trim(),
    })
  }, [adapter, theme, walkRing, traffic, dayArcs, selectedStopId, snapshot])

  useEffect(() => {
    if (!adapter || !presentation) return
    adapter.setMarkers(specs.markers)
    const previousStopIds = new Set(allStops(previousSnapshot.current).map((stop) => stop.id))
    const added = allStops(snapshot).filter((stop) => !previousStopIds.has(stop.id))
    const addedStop = added.length === 1 ? added[0] : undefined
    const day = snapshot.days.find((item) => item.id === addedStop?.dayId)
    const previousDay = previousSnapshot.current.days.find((item) => item.id === day?.id)
    const appended =
      day &&
      previousDay &&
      addedStop &&
      previousRoutes.current &&
      day.stops.length === previousDay.stops.length + 1 &&
      day.stops.at(-1)?.id === addedStop.id &&
      previousDay.stops.length >= 1 &&
      previousDay.stops.every((stop, index) => stop.id === day.stops[index]?.id)
    presentation.update(specs.routes, {
      preview: optimizePreview,
      reduced: prefersReducedMotion(),
      revealLastSegment: appended ? day.id : undefined,
      oldPreview: () =>
        snapshotMapSpecs(snapshot, {
          ...specOptions,
          optimizePreview: optimizePreview
            ? {
                dayId: optimizePreview.dayId,
                order:
                  snapshot.days
                    .find((item) => item.id === optimizePreview.dayId)
                    ?.stops.map((stop) => stop.id) ?? [],
              }
            : null,
        }).routes,
    })
    previousRoutes.current = specs.routes
  }, [adapter, presentation, snapshot, specs, specOptions, optimizePreview])

  useEffect(() => {
    if (!adapter || !host.current) return
    const before = new Set(allStops(previousSnapshot.current).map((stop) => stop.id))
    previousSnapshot.current = snapshot
    const localAdds = new Set(useTripUi.getState().pendingAddedStopIds)
    useTripUi.setState({ pendingAddedStopIds: [] })
    const added = allStops(snapshot).filter(
      (stop) => !before.has(stop.id) && localAdds.has(stop.id),
    )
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
      const bounds = previous && added.length === 1 ? [previous, last] : added
      const ids = new Set(bounds.map((stop) => stop.id))
      const loaded = routeBounds(
        {
          ...snapshot,
          pool: [],
          days: snapshot.days.map((day) => ({
            ...day,
            stops: day.stops.filter((stop) => ids.has(stop.id)),
          })),
        },
        latest.current.dayRoutes,
      )
      adapter.flyTo({ bounds: loaded.length ? loaded : bounds }, { duration: 600 })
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
    const bounds = routeBounds(latest.current.snapshot, latest.current.dayRoutes, focusedDayId)
    if (bounds.length) adapter.flyTo({ bounds }, { duration: 600 })
  }, [adapter, focusedDayId])

  return (
    <div className="absolute inset-0" data-testid="map-canvas">
      <div ref={host} className="absolute inset-0" />
      {adapter && !failed && <RouteLegend routes={specs.routes} padding={legendPadding} />}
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
