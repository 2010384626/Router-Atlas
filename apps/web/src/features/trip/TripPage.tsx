import type { TripSnapshot } from "@route-atlas/core"
import { useEffect } from "react"
import { useParams } from "react-router"
import type * as Y from "yjs"
import type { AvatarGroupUser } from "@/components/ui/avatar"
import { MobileMoreMenu, TopRightCluster } from "@/features/collab/TopRightCluster"
import { DayBadge, ItineraryList, MIN_STOPS_TO_OPTIMIZE } from "@/features/itinerary"
import { MapControls } from "@/features/map/MapControls"
import { MapPlaceholder } from "@/features/map/MapPlaceholder"
import { OptimizeButton } from "@/features/optimize/OptimizeButton"
import { SearchBar } from "@/features/search/SearchBar"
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

/** M2 没有协作：右上角只有分享与更多 */
const NO_PEERS: AvatarGroupUser[] = []

/**
 * 行程编辑器页面（/trip/:tripId，PLAN.md §10.1）。
 * M2：行程只存在本机（y-indexeddb），任何 id 第一次打开时都用演示城市初始化（开发用的 id 是 local-demo）；
 * 本地数据回放完之前显示加载骨架。M3 起地图换成 MapCanvas、接入搜索；M4 起先向服务端确认行程存在。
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

  return (
    <EditorShell
      map={<MapPlaceholder />}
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
      search={<SearchBar variant="desktop" className="w-full" />}
      topRight={<TopRightCluster peers={NO_PEERS} />}
      mapControls={<MapControls variant="desktop" />}
      mobileTopBar={
        <MobileTopBar search={<SearchBar variant="mobile" />} more={<MobileMoreMenu />} />
      }
      mobileControls={<MapControls variant="mobile" />}
      drawerSummary={<DrawerSummary snapshot={snapshot} />}
    />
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
