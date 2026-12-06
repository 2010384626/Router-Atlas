import { Ellipsis } from "lucide-react"
import { type ReactNode, useLayoutEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { demoTrip } from "@/dev/fixtures/demoTrip"
import { MapPlaceholder } from "@/features/map/MapPlaceholder"
import { EditorShell } from "@/features/trip/EditorShell"
import type { DrawerSnap, EditorLayout } from "@/features/trip/editorLayout"
import { MobileTopBar } from "@/features/trip/MobileTopBar"
import { PanelFooter } from "@/features/trip/PanelFooter"
import { PanelHeader } from "@/features/trip/PanelHeader"
import { PanelWash } from "@/features/trip/PanelScrollArea"
import { cn } from "@/lib/utils"

/**
 * /dev/kit 分区：编辑器布局。三种布局的外壳（固定尺寸的预览框，contained 模式 + forceLayout），
 * 其他工程师的组件位置放中性的占位块（真正的组装在 features/trip/TripPage.tsx）；
 * 再单独列出面板顶栏、底栏和手机顶栏的各个状态。
 */
export function LayoutSection() {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col gap-8">
      <ScaledFrame width={1200} height={720} label={t("devkit.layoutKit.desktop")}>
        <DemoShell layout="desktop" />
      </ScaledFrame>

      <div className="grid gap-6 md:grid-cols-[minmax(0,900fr)_minmax(0,390fr)]">
        <ScaledFrame width={900} height={640} label={t("devkit.layoutKit.tablet")}>
          <DemoShell layout="tablet" />
        </ScaledFrame>
        <ScaledFrame width={390} height={760} label={t("devkit.layoutKit.mobile")}>
          <DemoShell layout="mobile" />
        </ScaledFrame>
      </div>

      <div className="grid gap-6 md:grid-cols-[minmax(0,1200fr)_minmax(0,390fr)]">
        <ScaledFrame width={1200} height={720} label={t("devkit.layoutKit.collapsed")}>
          <DemoShell layout="desktop" initialCollapsed />
        </ScaledFrame>
        <ScaledFrame width={390} height={760} label={t("devkit.layoutKit.drawerFull")}>
          <DemoShell layout="mobile" initialSnap="full" />
        </ScaledFrame>
      </div>

      <KitGroup title={t("devkit.layoutKit.panelHeader")}>
        <div className="grid gap-4 md:grid-cols-2">
          <KitPanelCard label={t("devkit.layoutKit.headerSynced")}>
            <PanelWash />
            <PanelHeader title={demoTrip.title} syncState="synced" canEditTitle onBack={noop} />
            <ListPlaceholder />
          </KitPanelCard>
          <KitPanelCard label={t("devkit.layoutKit.headerSyncing")}>
            <PanelWash />
            <PanelHeader title={demoTrip.title} syncState="syncing" onBack={noop} />
            <ListPlaceholder />
          </KitPanelCard>
          <KitPanelCard label={t("devkit.layoutKit.headerOffline")}>
            <PanelWash />
            <PanelHeader title={demoTrip.title} syncState="offline" onBack={noop} />
            <ListPlaceholder />
          </KitPanelCard>
          <KitPanelCard label={t("devkit.layoutKit.headerScrolled")}>
            <PanelWash />
            <PanelHeader title={demoTrip.title} syncState="synced" scrolled onBack={noop} />
            <ListPlaceholder />
          </KitPanelCard>
        </div>
      </KitGroup>

      <KitGroup title={t("devkit.layoutKit.panelFooter")}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <KitPanelCard label={t("devkit.layoutKit.footerDefault")}>
            <PanelFooter canUndo canRedo onAddDay={noop} onUndo={noop} onRedo={noop} />
          </KitPanelCard>
          <KitPanelCard label={t("devkit.layoutKit.footerNoUndo")}>
            <PanelFooter onAddDay={noop} />
          </KitPanelCard>
          <KitPanelCard label={t("devkit.layoutKit.footerReadOnly")}>
            <PanelFooter readOnly />
          </KitPanelCard>
        </div>
      </KitGroup>

      <KitGroup title={t("devkit.layoutKit.mobileTopBar")}>
        <div className="relative h-[72px] w-full max-w-[390px] overflow-hidden rounded-md ring-1 ring-line">
          <MapPlaceholder />
          <div className="pointer-events-none absolute inset-x-0 top-0">
            <MobileTopBar
              search={<GlassSlot className="h-11" label={t("devkit.layoutKit.slot.search")} />}
              more={<GlassMore />}
              onBack={noop}
            />
          </div>
        </div>
      </KitGroup>
    </div>
  )
}

const noop = () => {}

/** 一个演示用的编辑器外壳：自己的组件用真的，其他人负责的插槽用占位块。 */
export function DemoShell({
  layout,
  map,
  initialCollapsed = false,
  initialSnap = "half",
}: {
  layout: EditorLayout
  map?: ReactNode
  initialCollapsed?: boolean
  initialSnap?: DrawerSnap
}) {
  const { t } = useTranslation()
  const [collapsed, setCollapsed] = useState(initialCollapsed)
  const [snap, setSnap] = useState<DrawerSnap>(initialSnap)
  return (
    <EditorShell
      frame="contained"
      forceLayout={layout}
      collapsed={collapsed}
      onCollapsedChange={setCollapsed}
      drawerSnap={snap}
      onDrawerSnapChange={setSnap}
      map={map ?? <MapPlaceholder />}
      panelHeader={
        <PanelHeader title={demoTrip.title} syncState="synced" canEditTitle onBack={noop} />
      }
      panelBody={
        // 外层的内边距与 ItineraryList 自带的一致（滚动区域本身不加内边距）
        <div className="px-2 pt-1 pb-2">
          <SlotBlock
            label={t("devkit.layoutKit.slot.list")}
            className="h-[900px] place-items-start justify-center pt-6"
          />
        </div>
      }
      panelFooter={<PanelFooter canUndo onAddDay={noop} onUndo={noop} />}
      search={<GlassSlot className="h-12" label={t("devkit.layoutKit.slot.search")} />}
      topRight={<GlassSlot className="h-12" label={t("devkit.layoutKit.slot.topRight")} />}
      mapControls={
        <GlassSlot
          vertical
          className="min-h-[196px] w-11"
          label={t("devkit.layoutKit.slot.mapControls")}
        />
      }
      mobileTopBar={
        <MobileTopBar
          search={<GlassSlot className="h-11" label={t("devkit.layoutKit.slot.search")} />}
          more={<GlassMore />}
          onBack={noop}
        />
      }
      mobileControls={
        <GlassSlot vertical className="w-11" label={t("devkit.layoutKit.slot.mobileControls")} />
      }
      drawerSummary={
        <SlotBlock className="h-11" label={t("devkit.layoutKit.slot.drawerSummary")} />
      }
    />
  )
}

/**
 * 固定尺寸的预览框：内容按设计尺寸渲染，再按可用宽度整体缩小（只缩不放），
 * 所以 390 宽的手机视口下页面也不会出现横向滚动条。
 * 外层只做方形裁剪，圆角放在缩放的内层上、描边用一层覆盖：外层同时带圆角裁剪时，
 * Chrome 合成骨架高光这类独立图层会在外层圆角处漏出透明像素。
 */
export function ScaledFrame({
  width,
  height,
  label,
  children,
}: {
  width: number
  height: number
  label: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const update = () => setScale(Math.min(1, element.clientWidth / width))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [width])

  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <figcaption className="text-label text-ink-2">{label}</figcaption>
      <div
        ref={ref}
        className="relative w-full overflow-hidden"
        style={{ maxWidth: width, height: height * scale }}
      >
        <div
          className="origin-top-left overflow-hidden"
          style={{
            width,
            height,
            transform: `scale(${scale})`,
            // 缩放后看起来仍是 --r-md
            borderRadius: `calc(var(--r-md) / ${scale})`,
          }}
        >
          {children}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-line ring-inset"
        />
      </div>
    </figure>
  )
}

/** 面板样式的小卡片（实色、圆角 24、--shadow-panel），单独展示顶栏、底栏用。 */
export function KitPanelCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <figcaption className="text-label text-ink-2">{label}</figcaption>
      <div className="relative flex w-full max-w-[380px] flex-col overflow-hidden rounded-lg border border-float-line bg-surface shadow-(--shadow-panel)">
        {children}
      </div>
    </figure>
  )
}

export function KitGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-heading text-ink">{title}</h3>
      {children}
    </div>
  )
}

/** 顶栏下方的一小段"列表"，让滚动后的渐隐阴影有东西可以压在上面。 */
export function ListPlaceholder() {
  const { t } = useTranslation()
  return (
    <div className="px-2 pt-1 pb-2">
      <SlotBlock className="h-16" label={t("devkit.layoutKit.slot.list")} />
    </div>
  )
}

/** 中性的占位块：别的组件将来放在这里。 */
export function SlotBlock({ label, className }: { label: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "grid place-items-center rounded-md border-[1.5px] border-dashed border-line-strong bg-surface-2 px-3 text-center text-caption text-ink-3",
        className,
      )}
    >
      {label}
    </div>
  )
}

/** 浮在地图上的毛玻璃占位块（搜索、右上组、地图控件）。 */
function GlassSlot({
  label,
  className,
  vertical = false,
}: {
  label: string
  className?: string
  vertical?: boolean
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "glass grid place-items-center whitespace-nowrap rounded-full px-5 text-caption text-ink-3 shadow-(--shadow-panel)",
        vertical && "px-0 py-5 [writing-mode:vertical-rl]",
        className,
      )}
    >
      {label}
    </div>
  )
}

/** 手机顶栏右侧"更多"的占位：44×44 毛玻璃圆形。 */
function GlassMore() {
  return (
    <div
      aria-hidden="true"
      className="glass grid size-11 place-items-center rounded-full text-ink-3 shadow-(--shadow-panel)"
    >
      <Ellipsis className="size-5" />
    </div>
  )
}
