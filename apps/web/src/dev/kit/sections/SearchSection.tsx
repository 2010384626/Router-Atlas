import { ArrowLeft, RotateCcw } from "lucide-react"
import { type ReactNode, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { demoTrip } from "@/dev/fixtures/demoTrip"
import { MobileMoreMenu, TopRightCluster } from "@/features/collab/TopRightCluster"
import { DEFAULT_LAYER_PREFERENCES } from "@/features/map/layerPreferences"
import { MapControls } from "@/features/map/MapControls"
import { MapLayerMenu } from "@/features/map/MapLayerMenu"
import { NavButton } from "@/features/nav/NavButton"
import { BatchImportDialog } from "@/features/search/BatchImportDialog"
import { MapClickPopover } from "@/features/search/MapClickPopover"
import { SearchBar } from "@/features/search/SearchBar"
import { cn } from "@/lib/utils"

/** 6 位协作者（演示"+N"）：在示例行程的两位之外，补几位还没改默认昵称的访客 */
const guestPrefix = demoTrip.me.name.replace(/\d+$/, "")
const manyPeers = [
  ...demoTrip.peers,
  ...[
    [1024, 0],
    [2048, 4],
    [3072, 5],
    [4096, 1],
  ].map(([n, color]) => ({ id: `u-guest-${n}`, name: `${guestPrefix}${n}`, color })),
]

const samplePlace = demoTrip.days[0].stops[1]

/**
 * /dev/kit 分区：搜索、地图点选弹层、批量导入、地图控件、右上角协作者与分享、导航按钮。
 * 弹出的内容（结果面板、弹层）都以静态方式就地渲染，整页截图能完整拍到；毛玻璃控件放在地图色底上看效果。
 */
export function SearchSection() {
  const { t } = useTranslation()
  const [hintRun, setHintRun] = useState(0)

  return (
    <div className="flex flex-col gap-10">
      <KitGroup title={t("devkit.searchKit.searchBar")}>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <KitCell label={t("devkit.searchKit.normal")} testId="kit-search-idle">
            <MapBackdrop className="flex h-24 justify-center px-4 pt-6">
              <SearchBar />
            </MapBackdrop>
          </KitCell>
          <KitCell
            label={t("devkit.searchKit.hint")}
            testId="kit-search-hint"
            action={
              <Button
                variant="text"
                size="sm"
                data-testid="kit-search-hint-replay"
                onClick={() => setHintRun((run) => run + 1)}
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                {t("devkit.searchKit.replay")}
              </Button>
            }
          >
            <MapBackdrop className="flex h-24 justify-center px-4 pt-6">
              <SearchBar key={hintRun} hint />
            </MapBackdrop>
          </KitCell>
          <KitCell label={t("devkit.searchKit.results")} testId="kit-search-results">
            <MapBackdrop className="flex h-[344px] justify-center px-4 pt-6">
              <SearchBar defaultOpen demo="results" />
            </MapBackdrop>
          </KitCell>
          <div className="flex flex-col gap-4">
            <KitCell label={t("devkit.searchKit.noResults")} testId="kit-search-empty">
              <MapBackdrop className="flex h-[188px] justify-center px-4 pt-6 max-md:h-[236px]">
                <SearchBar defaultOpen demo="empty" />
              </MapBackdrop>
            </KitCell>
            <KitCell label={t("devkit.searchKit.quota")} testId="kit-search-quota">
              <MapBackdrop className="flex h-[188px] justify-center px-4 pt-6 max-md:h-[236px]">
                <SearchBar defaultOpen demo="quota" />
              </MapBackdrop>
            </KitCell>
          </div>
        </div>
      </KitGroup>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <KitGroup title={t("devkit.searchKit.mobileTopBar")}>
          {/* 手机布局（DESIGN.md §3.3）：左右 12px、间距 8px；悬浮控件在右下 */}
          <MapBackdrop
            testId="kit-mobile-top-bar"
            className="relative h-[300px] w-[390px] max-w-full"
          >
            <div className="absolute inset-x-3 top-3 flex items-center gap-2">
              <IconButton variant="glass" size="float" label={t("a11y.backHome")}>
                <ArrowLeft />
              </IconButton>
              <SearchBar variant="mobile" className="flex-1" />
              <MobileMoreMenu />
            </div>
            <MapControls
              variant="mobile"
              layers={<KitLayerMenu />}
              className="absolute right-3 bottom-3"
            />
          </MapBackdrop>
        </KitGroup>

        <KitGroup title={t("devkit.searchKit.mapClick")}>
          <MapBackdrop
            testId="kit-map-click"
            className="flex flex-wrap items-start justify-center gap-6 px-4 pt-4 pb-8"
          >
            <KitCell label={t("devkit.searchKit.normal")}>
              <MapClickPopover />
            </KitCell>
            <KitCell label={t("devkit.searchKit.resolving")}>
              <MapClickPopover resolving />
            </KitCell>
          </MapBackdrop>
        </KitGroup>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <KitGroup title={t("devkit.searchKit.batch")}>
          <BatchImportDialog />
        </KitGroup>

        <KitGroup title={t("devkit.searchKit.mapControls")}>
          {/* 桌面右侧（DESIGN.md §3.1）：右上协作者与分享，右下地图控件，距边 16px */}
          <MapBackdrop testId="kit-desktop-right" className="relative h-[360px]">
            <TopRightCluster peers={demoTrip.peers} className="absolute top-4 right-4" />
            <MapControls
              variant="desktop"
              layers={<KitLayerMenu />}
              className="absolute right-4 bottom-4"
            />
          </MapBackdrop>
        </KitGroup>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <KitGroup title={t("devkit.searchKit.topRight")}>
          <MapBackdrop testId="kit-top-right" className="flex flex-col items-end gap-4 px-4 py-6">
            <KitCell label={t("devkit.searchKit.peerCount", { count: demoTrip.peers.length })}>
              <TopRightCluster peers={demoTrip.peers} />
            </KitCell>
            <KitCell label={t("devkit.searchKit.peerCount", { count: manyPeers.length })}>
              <TopRightCluster peers={manyPeers} />
            </KitCell>
            <KitCell label={t("devkit.searchKit.solo")}>
              <TopRightCluster peers={[]} />
            </KitCell>
          </MapBackdrop>
        </KitGroup>

        <KitGroup title={t("devkit.searchKit.navButton")}>
          <div
            data-testid="kit-nav-button"
            className="flex flex-wrap items-start gap-x-10 gap-y-4 rounded-lg bg-surface p-6 shadow-(--shadow-panel)"
          >
            <KitCell label={t("devkit.searchKit.normal")}>
              <NavButton placeName={samplePlace.name} />
            </KitCell>
            <KitCell label={t("devkit.searchKit.navActive")}>
              <NavButton placeName={samplePlace.name} active />
            </KitCell>
            <KitCell label={t("devkit.searchKit.navCaret")}>
              {/* 真实场景里箭头只在 StopCard（group/stop）悬停或有焦点时出现；这里强制显示，方便截图 */}
              <div className="group/stop [&_[data-testid=nav-button-caret]]:opacity-100">
                <NavButton placeName={samplePlace.name} showChooserCaret />
              </div>
            </KitCell>
          </div>
        </KitGroup>
      </div>
    </div>
  )
}

/** The kit demonstrates the actual switches without changing a workspace preference. */
function KitLayerMenu() {
  const [preferences, setPreferences] = useState(DEFAULT_LAYER_PREFERENCES)
  return (
    <MapLayerMenu
      preferences={preferences}
      liveMap={false}
      onChange={(layer, enabled) => setPreferences((current) => ({ ...current, [layer]: enabled }))}
    />
  )
}

function KitGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <h3 className="text-heading text-ink">{title}</h3>
      {children}
    </div>
  )
}

function KitCell({
  label,
  action,
  testId,
  className,
  children,
}: {
  label: string
  action?: ReactNode
  testId?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div data-testid={testId} className={cn("flex min-w-0 flex-col gap-2", className)}>
      <div className="flex min-h-8 items-center justify-between gap-2">
        <span className="text-caption text-ink-3">{label}</span>
        {action}
      </div>
      {children}
    </div>
  )
}

/**
 * 地图色底（DESIGN.md §4.1 的配色，只用令牌）：几条路、一段河、两块绿地，让毛玻璃有东西可"透"。
 * 装饰层放在 -z-10（isolate 的层叠上下文里），任何子元素都画在它上面。
 * isolate 会把里面弹出的结果面板关在这一格里：有焦点时把整格抬高一层，展开的面板才不会被下一格盖住。
 */
function MapBackdrop({
  className,
  testId,
  children,
}: {
  className?: string
  testId?: string
  children?: ReactNode
}) {
  return (
    <div
      data-testid={testId}
      className={cn("relative isolate rounded-lg bg-map-land focus-within:z-1", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-lg"
      >
        <span className="absolute top-[34%] -left-[10%] h-9 w-[120%] -rotate-6 rounded-full bg-(--map-water)" />
        <span className="absolute top-[6%] right-[10%] h-28 w-44 rounded-full bg-(--map-green)" />
        <span className="absolute bottom-[8%] left-[6%] h-20 w-36 rounded-full bg-(--map-green)" />
        <span className="absolute -top-[10%] left-[28%] h-[120%] w-2 rotate-12 border-x border-(--map-road-case) bg-(--map-road)" />
        <span className="absolute top-[72%] -left-[5%] h-2 w-[110%] rotate-3 border-y border-(--map-road-case) bg-(--map-road)" />
        <span className="absolute -top-[10%] left-[70%] h-[120%] w-2.5 -rotate-[20deg] border-x border-(--map-main-case) bg-(--map-main)" />
      </div>
      {children}
    </div>
  )
}
