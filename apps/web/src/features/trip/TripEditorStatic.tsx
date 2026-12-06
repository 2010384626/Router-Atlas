import { formatLegSummary } from "@route-atlas/core"
import { type DemoDay, demoTrip } from "@/dev/fixtures/demoTrip"
import { MobileMoreMenu, TopRightCluster } from "@/features/collab/TopRightCluster"
import { DayBadge, ItineraryList } from "@/features/itinerary"
import { MapControls } from "@/features/map/MapControls"
import { MapPlaceholder } from "@/features/map/MapPlaceholder"
import { OptimizeButton } from "@/features/optimize/OptimizeButton"
import { SearchBar } from "@/features/search/SearchBar"
import { useLang } from "@/lib/i18n"
import { EditorShell } from "./EditorShell"
import { MobileTopBar } from "./MobileTopBar"
import { PanelFooter } from "./PanelFooter"
import { PanelHeader } from "./PanelHeader"

/**
 * M1 静态编辑器：示例行程 + 占位地图，桌面 / 平板 / 手机三种布局（DESIGN.md §3）。
 * M2 起由真实文档驱动（features/trip 的 useTrip），M3 起地图换成 MapCanvas。
 */
export function TripEditorStatic() {
  const trip = demoTrip
  return (
    <EditorShell
      map={<MapPlaceholder />}
      panelHeader={<PanelHeader title={trip.title} syncState="synced" canEditTitle showCollapse />}
      panelBody={<ItineraryList trip={trip} />}
      panelFooter={<PanelFooter canUndo canRedo={false} />}
      search={<SearchBar variant="desktop" className="w-full" />}
      topRight={<TopRightCluster peers={trip.peers} />}
      mapControls={<MapControls variant="desktop" />}
      mobileTopBar={
        <MobileTopBar search={<SearchBar variant="mobile" />} more={<MobileMoreMenu />} />
      }
      mobileControls={<MapControls variant="mobile" />}
      drawerSummary={<DrawerSummary day={trip.days[0]} />}
    />
  )
}

/** 手机抽屉收起态的摘要行：当前天的 Day 徽标与合计 + 智能排序图标按钮（DESIGN.md §5.5） */
function DrawerSummary({ day }: { day: DemoDay | undefined }) {
  const lang = useLang()
  if (!day) return null
  const totals =
    day.legs.length > 0
      ? formatLegSummary(lang, {
          durationS: day.legs.reduce((sum, leg) => sum + leg.durationS, 0),
          distanceM: day.legs.reduce((sum, leg) => sum + leg.distanceM, 0),
          estimate: day.legs.some((leg) => leg.estimate),
        })
      : null
  return (
    <div data-testid="drawer-summary" className="flex items-center gap-3 px-4">
      <DayBadge n={1} color={day.color} />
      {totals && <span className="min-w-0 flex-1 ellipsis text-caption text-ink-2">{totals}</span>}
      <OptimizeButton iconOnly disabled={day.stops.length < 3} className="ms-auto" />
    </div>
  )
}
