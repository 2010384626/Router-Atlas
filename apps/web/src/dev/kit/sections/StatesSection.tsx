import { useTranslation } from "react-i18next"
import { demoTrip } from "@/dev/fixtures/demoTrip"
import { MapLoadError } from "@/features/map/MapLoadError"
import { PanelFooter } from "@/features/trip/PanelFooter"
import { PanelHeader } from "@/features/trip/PanelHeader"
import { PanelWash } from "@/features/trip/PanelScrollArea"
import { TripLoading } from "@/features/trip/TripLoading"
import { TripNotFound } from "@/features/trip/TripNotFound"
import { DemoShell, KitPanelCard, ListPlaceholder, ScaledFrame } from "./LayoutSection"

/**
 * /dev/kit 分区：空、加载、错误状态（DESIGN.md §4.9）。
 * 行程加载中（桌面 / 手机）、地图加载失败、行程不存在、离线的顶栏、只读的底栏。
 * 空行程（Day 1 的虚线框）与搜索的流光提示在行程面板、搜索两个分区里。
 */
export function StatesSection() {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1200fr)_minmax(0,390fr)]">
        <ScaledFrame width={1200} height={720} label={t("devkit.statesKit.loadingDesktop")}>
          <TripLoading frame="contained" forceLayout="desktop" onBack={noop} />
        </ScaledFrame>
        <ScaledFrame width={390} height={760} label={t("devkit.statesKit.loadingMobile")}>
          <TripLoading frame="contained" forceLayout="mobile" onBack={noop} />
        </ScaledFrame>
      </div>

      <div className="grid gap-6 md:grid-cols-[minmax(0,1200fr)_minmax(0,390fr)]">
        <ScaledFrame width={1200} height={720} label={t("devkit.statesKit.mapError")}>
          <DemoShell layout="desktop" map={<MapLoadError onRetry={noop} />} />
        </ScaledFrame>
        <ScaledFrame width={390} height={760} label={t("devkit.statesKit.notFound")}>
          <TripNotFound frame="contained" onBack={noop} />
        </ScaledFrame>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <KitPanelCard label={t("devkit.statesKit.offline")}>
          <PanelWash />
          <PanelHeader title={demoTrip.title} syncState="offline" canEditTitle onBack={noop} />
          <ListPlaceholder />
        </KitPanelCard>
        <KitPanelCard label={t("devkit.statesKit.readOnly")}>
          <ListPlaceholder />
          <PanelFooter readOnly />
        </KitPanelCard>
      </div>
    </div>
  )
}

const noop = () => {}
