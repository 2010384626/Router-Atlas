import { type Place, POOL, type TripSnapshot } from "@route-atlas/core"
import { createMockGeoClient } from "@route-atlas/core/mockGeo"
import { useCallback, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { useParams } from "react-router"
import type * as Y from "yjs"
import type { AvatarGroupUser } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { MobileMoreMenu, TopRightCluster } from "@/features/collab/TopRightCluster"
import { DayBadge, ItineraryList, MIN_STOPS_TO_OPTIMIZE } from "@/features/itinerary"
import type { MapAdapter, MapEvents } from "@/features/map/adapters/types"
import { MapCanvas } from "@/features/map/MapCanvas"
import { MapControls } from "@/features/map/MapControls"
import { useMapControls } from "@/features/map/useMapControls"
import { OptimizeButton } from "@/features/optimize/OptimizeButton"
import { BatchImportDialog } from "@/features/search/BatchImportDialog"
import type { GeoClient, SearchBinding } from "@/features/search/GeoClient"
import { MapPickLayer } from "@/features/search/MapPickLayer"
import { SearchBar } from "@/features/search/SearchBar"
import { useMapPick } from "@/features/search/useMapPick"
import { resolveDayId, useActiveDayId } from "./activeDay"
import { DevSampleButton } from "./DevSampleButton"
import { EditorShell } from "./EditorShell"
import { MobileTopBar } from "./MobileTopBar"
import { PanelFooter } from "./PanelFooter"
import { PanelHeader } from "./PanelHeader"
import { TripLoading } from "./TripLoading"
import { type TripUiState, useTripUi } from "./uiStore"
import { findStop, useTripActions } from "./useTripActions"
import { useTripDoc } from "./useTripDoc"
import { useTripSnapshot } from "./useTripSnapshot"
import { useUndoRedo } from "./useUndoRedo"

/** M5 接协作；M4 把 GeoClient 换成 HTTP 实现。M3 不读取地图密钥。 */
const NO_PEERS: AvatarGroupUser[] = []
const geoClient: GeoClient = createMockGeoClient()

/**
 * 行程编辑器页面（/trip/:tripId，PLAN.md §10.1）。
 * M2：行程只存在本机（y-indexeddb），任何 id 第一次打开时都用演示城市初始化（开发用的 id 是 local-demo）；
 * 本地数据回放完之前显示加载骨架。M3 使用 mock 地图和地理服务；M4 起先向服务端确认行程存在。
 */
export function TripPage() {
  const { tripId = "" } = useParams()
  const trip = useTripDoc(tripId)
  if (trip.status === "loading") return <TripLoading />
  return <TripEditor key={tripId} doc={trip.doc} />
}

function TripEditor({ doc }: { doc: Y.Doc }) {
  const snapshot = useTripSnapshot(doc)
  const actions = useTripActions(doc)
  const history = useUndoRedo(doc)
  usePruneTripUi(snapshot)
  const { t } = useTranslation()
  const activeDayId = useActiveDayId(snapshot) ?? POOL
  const [targetChoice, setTargetChoice] = useState<{ id: string; active: string } | null>(null)
  const targetId =
    targetChoice?.active === activeDayId &&
    (targetChoice.id === POOL || snapshot.days.some((day) => day.id === targetChoice.id))
      ? targetChoice.id
      : activeDayId
  const [adapter, setAdapter] = useState<MapAdapter | null>(null)
  const [panelCollapsed, setPanelCollapsed] = useState(false)
  const controls = useMapControls(adapter, snapshot)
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
      pick(event)
    },
    [closePick, pick],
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
              preview={picked?.place ?? preview}
              onMapClick={onMapClick}
              onReady={setAdapter}
              onRevealStop={() => {
                setPanelCollapsed(false)
                closePick()
              }}
            />
            {adapter && picked && (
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
            // M2 只在本机：没有连接状态可言，始终是"已同步"（M5 接 Hocuspocus 后换成真实状态）
            syncState="synced"
            canEditTitle
            onTitleChange={actions.renameTrip}
            showCollapse
          />
        }
        panelBody={
          <>
            <ItineraryList snapshot={snapshot} actions={actions} />
            {import.meta.env.DEV && <DevSampleButton snapshot={snapshot} actions={actions} />}
          </>
        }
        panelFooter={
          <PanelFooter
            canUndo={history.canUndo}
            canRedo={history.canRedo}
            onAddDay={() => actions.addDay()}
            onUndo={history.undo}
            onRedo={history.redo}
          />
        }
        search={
          <SearchBar
            variant="desktop"
            className="w-full"
            binding={binding}
            hint={snapshot.stopCount === 0}
          />
        }
        topRight={<TopRightCluster peers={NO_PEERS} />}
        mapControls={<MapControls variant="desktop" {...controls} />}
        mobileTopBar={
          <MobileTopBar
            search={
              <SearchBar variant="mobile" binding={binding} hint={snapshot.stopCount === 0} />
            }
            more={<MobileMoreMenu />}
          />
        }
        mobileControls={<MapControls variant="mobile" {...controls} />}
        drawerSummary={<DrawerSummary snapshot={snapshot} />}
      />
      <Dialog
        open={batchLines !== null}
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
 * Day 徽标 + 智能排序图标按钮。合计要等 M6 有了路段数据才显示；排序在 M6 接上。
 * 自己订阅聚焦 / 活动的天，它们变化时只重渲染这一行。
 */
function DrawerSummary({ snapshot }: { snapshot: TripSnapshot }) {
  const activeDayId = useActiveDayId(snapshot)
  const focusedDayId = useTripUi((s) => s.focusedDayId)
  const dayId = resolveDayId(snapshot, focusedDayId ?? activeDayId)
  const index = snapshot.days.findIndex((day) => day.id === dayId)
  const day = snapshot.days[index]
  if (!day) return null
  return (
    <div data-testid="drawer-summary-day" data-day-id={day.id} className="flex items-center gap-3">
      <DayBadge n={index + 1} color={day.color} />
      <OptimizeButton
        iconOnly
        disabled={day.stops.length < MIN_STOPS_TO_OPTIMIZE}
        className="ms-auto"
      />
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
