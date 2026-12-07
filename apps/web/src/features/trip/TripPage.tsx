import {
  formatLegSummary,
  type Me,
  type Place,
  POOL,
  type TripDetail,
  type TripSnapshot,
} from "@route-atlas/core"
import { useMutation } from "@tanstack/react-query"
import { useCallback, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { useParams, useSearchParams } from "react-router"
import type * as Y from "yjs"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { notify } from "@/components/ui/toaster"
import { TripCollaborationControls } from "@/features/collab/TripCollaborationControls"
import { useCollaboration } from "@/features/collab/useCollaboration"
import { usePresence } from "@/features/collab/usePresence"
import { DayBadge, ItineraryList, MIN_STOPS_TO_OPTIMIZE } from "@/features/itinerary"
import type { MapAdapter, MapEvents } from "@/features/map/adapters/types"
import { MapCanvas } from "@/features/map/MapCanvas"
import { MapControls } from "@/features/map/MapControls"
import { useMapControls } from "@/features/map/useMapControls"
import { OptimizeButton } from "@/features/optimize/OptimizeButton"
import { useOptimizeDay } from "@/features/optimize/useOptimizeDay"
import { RouteStatus } from "@/features/route/RouteStatus"
import type { DayRoutesState } from "@/features/route/types"
import { useDayRoutes } from "@/features/route/useDayRoutes"
import { BatchImportDialog } from "@/features/search/BatchImportDialog"
import type { GeoClient, SearchBinding } from "@/features/search/GeoClient"
import { httpGeoClient } from "@/features/search/httpGeoClient"
import { MapPickLayer } from "@/features/search/MapPickLayer"
import { SearchBar } from "@/features/search/SearchBar"
import { useMapPick } from "@/features/search/useMapPick"
import { renameTrip, useTripDetail } from "@/features/trips/queries"
import { ApiError, errorCode } from "@/lib/api"
import { useLang } from "@/lib/i18n"
import { queryClient, useMe } from "@/lib/query"
import { useActiveDayId } from "./activeDay"
import { DevSampleButton } from "./DevSampleButton"
import { EditorShell } from "./EditorShell"
import { MobileTopBar } from "./MobileTopBar"
import { PanelFooter } from "./PanelFooter"
import { PanelHeader } from "./PanelHeader"
import { ReadOnlyBanner } from "./ReadOnlyBanner"
import { type SyncState, SyncStatus } from "./SyncStatus"
import { TripLoading } from "./TripLoading"
import { TripNotFound } from "./TripNotFound"
import { type TripUiState, useTripUi } from "./uiStore"
import { findStop, useTripActions } from "./useTripActions"
import { useTripDoc } from "./useTripDoc"
import { useTripSnapshot } from "./useTripSnapshot"
import { useUndoRedo } from "./useUndoRedo"

const geoClient: GeoClient = httpGeoClient

/** Validate membership before opening the locally cached, collaboratively synced document. */
export function TripPage() {
  const { tripId = "" } = useParams()
  const detail = useTripDetail(tripId)
  const me = useMe()
  const { t } = useTranslation()
  const error = detail.error ?? me.error
  if (error instanceof ApiError && error.code === "NOT_FOUND") return <TripNotFound />
  if (
    error &&
    (!detail.data || !me.data || !(error instanceof ApiError) || error.code !== "NETWORK")
  )
    return (
      <main
        className="wash flex min-h-dvh flex-col items-center justify-center gap-4 bg-bg px-4 text-center"
        role="alert"
      >
        <p>{t(`errors.${errorCode(error)}`)}</p>
        <Button
          onClick={() => {
            void detail.refetch()
            void me.refetch()
          }}
        >
          {t("common.retry")}
        </Button>
      </main>
    )
  if (!detail.data || !me.data) return <TripLoading />
  return <LocalTrip key={`${tripId}:${me.data.id}`} detail={detail.data} me={me.data} />
}

function LocalTrip({ detail, me }: { detail: TripDetail; me: Me }) {
  const trip = useTripDoc(detail.id, {
    initialState: detail.initialState,
    readOnly: detail.role === "viewer",
  })
  if (trip.status === "loading") return <TripLoading />
  return <TripEditor doc={trip.doc} detail={detail} me={me} />
}

function TripEditor({ doc, detail, me }: { doc: Y.Doc; detail: TripDetail; me: Me }) {
  const snapshot = useTripSnapshot(doc)
  const collaboration = useCollaboration(detail.id, doc, detail.role === "viewer")
  const readOnly = collaboration.readOnly
  const presence = usePresence(collaboration.provider, me)
  const actions = useTripActions(doc, { userId: me.id, readOnly })
  const history = useUndoRedo(doc, { readOnly })
  usePruneTripUi(snapshot)
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const titleMutation = useMutation({
    mutationFn: (title: string) => renameTrip(detail.id, title),
    // PATCH updates the server's live document. Neither a late response nor stale REST
    // metadata may overwrite a newer title that arrived through Yjs.
    onError: (error) => notify.message(t(`errors.${errorCode(error)}`)),
  })
  useEffect(() => {
    queryClient.setQueryData(["local-trip", detail.id], snapshot)
  }, [snapshot, detail.id])
  useEffect(() => {
    if (!searchParams.has("new") || readOnly) return
    const frame = requestAnimationFrame(() => {
      const input = document.querySelector<HTMLInputElement>('[data-testid="search-input"]')
      if (input) input.focus()
      else document.querySelector<HTMLButtonElement>('[data-testid="search-mobile-open"]')?.click()
      setSearchParams({}, { replace: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [readOnly, searchParams, setSearchParams])
  const activeDayId = useActiveDayId(snapshot) ?? POOL
  const [targetChoice, setTargetChoice] = useState<{ id: string; active: string } | null>(null)
  const targetId =
    targetChoice?.active === activeDayId &&
    (targetChoice.id === POOL || snapshot.days.some((day) => day.id === targetChoice.id))
      ? targetChoice.id
      : activeDayId
  const [adapter, setAdapter] = useState<MapAdapter | null>(null)
  const [panelCollapsed, setPanelCollapsed] = useState(false)
  const dayRoutes = useDayRoutes(detail.id, snapshot)
  const optimizeDay = useOptimizeDay(detail.id, doc, readOnly, adapter, dayRoutes)
  const controls = useMapControls(adapter, snapshot, dayRoutes)
  const [preview, setPreview] = useState<Place | null>(null)
  const [batchLines, setBatchLines] = useState<string[] | null>(null)
  const { picked, pick, close: closePick } = useMapPick(geoClient)
  const onPreview = useCallback(
    (place: Place | null) => {
      setPreview(place)
      if (place) closePick()
    },
    [closePick],
  )
  const onMapClick = useCallback(
    (event: MapEvents["click"]) => {
      setPreview(null)
      closePick()
      if (!readOnly) pick(event)
    },
    [closePick, pick, readOnly],
  )
  const onTargetChange = (id: string) => {
    if (id !== POOL) useTripUi.getState().setActiveDay(id)
    setTargetChoice({ id, active: id === POOL ? activeDayId : id })
  }
  const onAdd = (place: Place, dayId: string) => {
    const added = actions.addPlaces([place], dayId, { announce: true })
    if (!added.length) return false
    setPreview(null)
    closePick()
    return true
  }
  const targets = snapshot.days.map((day, index) => ({
    id: day.id,
    n: index + 1,
    color: day.color,
    title: day.title,
  }))
  const binding: SearchBinding = {
    client: geoClient,
    region: snapshot.meta.regionName,
    targets,
    targetId,
    onTargetChange,
    onAdd,
    onPreview,
    onBatchPaste: (lines) => {
      closePick()
      setBatchLines(lines)
    },
  }

  return (
    <>
      <EditorShell
        collapsed={panelCollapsed}
        onCollapsedChange={setPanelCollapsed}
        map={
          <>
            <MapCanvas
              snapshot={snapshot}
              dayRoutes={dayRoutes}
              peers={presence.peers}
              preview={readOnly ? null : (picked?.place ?? preview)}
              onMapClick={onMapClick}
              onReady={setAdapter}
              onRevealStop={() => {
                setPanelCollapsed(false)
                closePick()
              }}
            />
            {!readOnly && adapter && picked && (
              <MapPickLayer
                adapter={adapter}
                onClose={closePick}
                binding={{
                  ...picked,
                  targets,
                  targetId,
                  onTargetChange,
                  onAdd,
                }}
              />
            )}
          </>
        }
        panelHeader={
          <PanelHeader
            title={snapshot.meta.title}
            syncState={collaboration.syncState}
            canEditTitle={!readOnly && detail.role === "owner" && !titleMutation.isPending}
            onTitleChange={(title) => {
              if (!readOnly && detail.role === "owner") titleMutation.mutate(title)
            }}
            showCollapse
          />
        }
        panelBody={
          <>
            <ItineraryList
              snapshot={snapshot}
              dayRoutes={dayRoutes}
              onOptimize={optimizeDay}
              actions={actions}
              readOnly={readOnly}
              peers={presence.peers}
            />
            {import.meta.env.DEV && !readOnly && (
              <DevSampleButton snapshot={snapshot} actions={actions} />
            )}
          </>
        }
        panelFooter={
          readOnly ? (
            <ReadOnlyBanner />
          ) : (
            <PanelFooter
              canUndo={history.canUndo}
              canRedo={history.canRedo}
              onAddDay={() => actions.addDay()}
              onUndo={history.undo}
              onRedo={history.redo}
            />
          )
        }
        search={
          !readOnly && (
            <SearchBar
              variant="desktop"
              className="w-full"
              binding={binding}
              hint={snapshot.stopCount === 0}
            />
          )
        }
        topRight={
          <TripCollaborationControls
            detail={detail}
            me={me}
            peers={presence.users}
            variant="desktop"
          />
        }
        mapControls={<MapControls variant="desktop" {...controls} />}
        mobileTopBar={
          <MobileTopBar
            search={
              !readOnly && (
                <SearchBar variant="mobile" binding={binding} hint={snapshot.stopCount === 0} />
              )
            }
            more={
              <TripCollaborationControls
                detail={detail}
                me={me}
                peers={presence.users}
                variant="mobile"
              />
            }
          />
        }
        mobileControls={<MapControls variant="mobile" {...controls} />}
        drawerSummary={
          <DrawerSummary
            snapshot={snapshot}
            dayRoutes={dayRoutes}
            onOptimize={optimizeDay}
            readOnly={readOnly}
            syncState={collaboration.syncState}
          />
        }
      />
      <Dialog
        open={!readOnly && batchLines !== null}
        onOpenChange={(open) => {
          if (!open) setBatchLines(null)
        }}
      >
        <DialogContent width={560}>
          <DialogTitle className="sr-only">{t("search.batchTitle")}</DialogTitle>
          {batchLines && (
            <BatchImportDialog
              binding={{
                lines: batchLines,
                client: geoClient,
                region: snapshot.meta.regionName,
                onCancel: () => setBatchLines(null),
                onConfirm: (places) => {
                  const added = actions.addPlaces(places, POOL, { announce: true, atomic: true })
                  if (!added.length) return false
                  setBatchLines(null)
                  return true
                },
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

/**
 * 手机抽屉收起态的摘要行（DESIGN.md §5.5）：聚焦的天（没有聚焦时为活动的天，再没有时为第一天）的
 * Day 徽标、同源合计、简短路径状态与智能排序图标按钮。
 * 自己订阅聚焦 / 活动的天，它们变化时只重渲染这一行。
 */
function DrawerSummary({
  snapshot,
  readOnly,
  syncState,
  dayRoutes,
  onOptimize,
}: {
  snapshot: TripSnapshot
  readOnly: boolean
  syncState: SyncState
  dayRoutes: DayRoutesState
  onOptimize: (dayId: string) => void
}) {
  const lang = useLang()
  const optimizingDayId = useTripUi((s) => s.optimizingDayId)
  const dayId = dayRoutes.targetDayId
  const index = snapshot.days.findIndex((day) => day.id === dayId)
  const day = snapshot.days[index]
  if (!day) return null
  return (
    <div data-testid="drawer-summary-day" data-day-id={day.id} className="flex items-center gap-3">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <DayBadge n={index + 1} color={day.color} />
          <SyncStatus state={syncState} />
        </div>
        {day.stops.length > 1 && dayRoutes.current && (
          <>
            <p data-testid="drawer-route-total" className="mt-1 text-caption text-ink-2">
              {formatLegSummary(lang, dayRoutes.current.total)}
            </p>
            <RouteStatus route={dayRoutes.current} compact />
          </>
        )}
      </div>
      {!readOnly && (
        <OptimizeButton
          iconOnly
          disabled={day.stops.length < MIN_STOPS_TO_OPTIMIZE || Boolean(optimizingDayId)}
          running={optimizingDayId === day.id}
          onClick={() => onOptimize(day.id)}
          className="ms-auto"
        />
      )}
    </div>
  )
}

/**
 * 界面状态里指向已不存在的东西时清掉：撤销 / 重做（M5 起还有别人的修改）可能让选中的地方、
 * 聚焦或活动的天消失。主动删除时 actions 已经清过，这里兜住其余情况。
 */
function usePruneTripUi(snapshot: TripSnapshot) {
  useEffect(() => {
    const state = useTripUi.getState()
    const hasDay = (dayId: string) => snapshot.days.some((day) => day.id === dayId)
    const patch: Partial<TripUiState> = {}
    if (state.selectedStopId && !findStop(snapshot, state.selectedStopId)) {
      patch.selectedStopId = null
    }
    if (state.expandedStopId && !findStop(snapshot, state.expandedStopId)) {
      patch.expandedStopId = null
    }
    if (state.activeDayId && !hasDay(state.activeDayId)) patch.activeDayId = null
    if (state.focusedDayId && !hasDay(state.focusedDayId)) patch.focusedDayId = null
    if (Object.keys(patch).length > 0) useTripUi.setState(patch)
  }, [snapshot])
}
