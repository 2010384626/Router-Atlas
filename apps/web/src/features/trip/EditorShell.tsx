import { PanelLeftOpen } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  type CSSProperties,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { useTranslation } from "react-i18next"
import { IconButton } from "@/components/ui/icon-button"
import { dur, ease, spring } from "@/lib/motion"
import { cn } from "@/lib/utils"
import {
  DRAWER_HEIGHT,
  type DrawerSnap,
  type EditorLayout,
  MOBILE_TOP_BAR_HEIGHT,
  PANEL_HIDE_EXTRA,
  PANEL_INSET,
  PANEL_WIDTH,
  SEARCH_WIDTH,
  useEditorLayout,
  type WideLayout,
} from "./editorLayout"
import { MobileDrawer } from "./MobileDrawer"
import { PanelScrollArea, PanelWash } from "./PanelScrollArea"
import { PanelContext } from "./panelContext"

export interface EditorShellProps {
  /** 地图层，铺满整个编辑器（M1 为 MapPlaceholder） */
  map: ReactNode
  /** 面板顶栏（PanelHeader）。它会从 context 拿到列表的滚动状态和"收起面板" */
  panelHeader: ReactNode
  /** 面板 / 抽屉里的滚动内容（行程列表），不需要自带外层水平内边距 */
  panelBody: ReactNode
  /** 面板底栏（PanelFooter）；手机上贴在抽屉底部 */
  panelFooter?: ReactNode
  /** 桌面 / 平板：搜索胶囊，放在地图可见区域的顶部居中；宽度由外壳决定，组件应占满 100% */
  search: ReactNode
  /** 桌面 / 平板：右上角的头像组 + 分享 + 更多 */
  topRight: ReactNode
  /** 桌面 / 平板：右下角的地图控件 */
  mapControls: ReactNode
  /** 手机：顶栏（MobileTopBar） */
  mobileTopBar: ReactNode
  /** 手机：抽屉上方 12px 的悬浮控件 */
  mobileControls: ReactNode
  /** 手机：抽屉的摘要行 */
  drawerSummary: ReactNode
  /** 面板是否收起（受控）；不传时由外壳自己管理 */
  collapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  /** 手机抽屉的吸附点（受控）；不传时由外壳自己管理，默认半屏 */
  drawerSnap?: DrawerSnap
  onDrawerSnapChange?: (snap: DrawerSnap) => void
  onDrawerDayStep?: (step: -1 | 1) => void
  /**
   * viewport：占满视口（真实页面）；contained：占满父元素（/dev/kit 的固定尺寸预览框）。
   * 两种模式下所有定位都相对外壳自己，不读窗口尺寸。
   */
  frame?: "viewport" | "contained"
  /** 强制某种布局（/dev/kit 用）；不传时按视口宽度判断 */
  forceLayout?: EditorLayout
  className?: string
}

/**
 * 行程编辑器的外壳（DESIGN.md §3）：只管摆放，内容全部来自插槽。
 *
 * - 桌面 / 平板：地图铺满；左侧浮动的实色面板（380 / 340，距边 16，圆角 24），
 *   内部为顶栏 / 滚动列表 / 底栏；搜索胶囊在地图可见区域（去掉面板后）顶部居中；
 *   右上是协作与分享，右下是地图控件。面板可收起，只留一个 44×44 的毛玻璃展开按钮。
 * - 手机：顶栏 + 地图 + 底部抽屉（半屏），悬浮控件在抽屉上方 12px。
 *
 * 根元素上的 --map-pad-left / --map-pad-top / --map-pad-bottom 是地图被浮层遮住的范围，
 * 地图层里需要居中的内容（加载失败提示等）据此避开面板与抽屉；M3 的 setPadding 也用同一组值。
 */
export function EditorShell({
  map,
  panelHeader,
  panelBody,
  panelFooter,
  search,
  topRight,
  mapControls,
  mobileTopBar,
  mobileControls,
  drawerSummary,
  collapsed: collapsedProp,
  onCollapsedChange,
  drawerSnap: drawerSnapProp,
  onDrawerSnapChange,
  onDrawerDayStep,
  frame = "viewport",
  forceLayout,
  className,
}: EditorShellProps) {
  const layout = useEditorLayout(forceLayout)
  const isMobile = layout === "mobile"

  const [innerCollapsed, setInnerCollapsed] = useState(false)
  const collapsed = !isMobile && (collapsedProp ?? innerCollapsed)
  const setCollapsed = useCallback(
    (next: boolean) => {
      if (collapsedProp === undefined) setInnerCollapsed(next)
      onCollapsedChange?.(next)
    },
    [collapsedProp, onCollapsedChange],
  )

  const [innerSnap, setInnerSnap] = useState<DrawerSnap>("half")
  const snap = drawerSnapProp ?? innerSnap
  const setSnap = useCallback(
    (next: DrawerSnap) => {
      if (drawerSnapProp === undefined) setInnerSnap(next)
      onDrawerSnapChange?.(next)
    },
    [drawerSnapProp, onDrawerSnapChange],
  )

  const style = {
    "--map-pad-left":
      isMobile || collapsed ? "0px" : `${PANEL_INSET + PANEL_WIDTH[layout as WideLayout]}px`,
    "--map-pad-top": isMobile ? MOBILE_TOP_BAR_HEIGHT : "0px",
    "--map-pad-bottom": isMobile ? DRAWER_HEIGHT[snap] : "0px",
  } as CSSProperties

  return (
    <div
      data-testid="editor-shell"
      data-layout={layout}
      data-frame={frame}
      data-collapsed={collapsed || undefined}
      // isolate：外壳内部的层级（地图 0 / 地图控件 10 / 面板 20 / 抽屉 30）不和页面其他部分比较
      className={cn(
        "relative isolate overflow-hidden bg-bg",
        frame === "viewport" ? "h-dvh w-full" : "size-full",
        className,
      )}
      style={style}
    >
      {isMobile ? (
        <>
          <div
            data-testid="editor-mobile-top"
            className="pointer-events-none absolute inset-x-0 top-0 z-(--z-map-ui)"
          >
            {mobileTopBar}
          </div>
          <MobileDrawer
            summary={drawerSummary}
            footer={panelFooter}
            controls={mobileControls}
            snap={snap}
            onSnapChange={setSnap}
            onDayStep={onDrawerDayStep}
            trackToast={frame === "viewport"}
          >
            {panelBody}
          </MobileDrawer>
        </>
      ) : (
        <WideLayoutParts
          layout={layout as WideLayout}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          panelHeader={panelHeader}
          panelBody={panelBody}
          panelFooter={panelFooter}
          search={search}
          topRight={topRight}
          mapControls={mapControls}
        />
      )}
      {/* 地图放在最后：焦点顺序是 面板 → 搜索 → 右上 → 地图控件 → 地图，与视觉顺序一致；层级靠 z-index */}
      <div data-testid="editor-map" className="absolute inset-0 z-(--z-map)">
        {map}
      </div>
    </div>
  )
}

interface WideLayoutPartsProps {
  layout: WideLayout
  collapsed: boolean
  setCollapsed: (collapsed: boolean) => void
  panelHeader: ReactNode
  panelBody: ReactNode
  panelFooter?: ReactNode
  search: ReactNode
  topRight: ReactNode
  mapControls: ReactNode
}

/** 桌面 / 平板的面板、展开按钮、顶部一行（搜索 + 右上）与右下控件。 */
function WideLayoutParts({
  layout,
  collapsed,
  setCollapsed,
  panelHeader,
  panelBody,
  panelFooter,
  search,
  topRight,
  mapControls,
}: WideLayoutPartsProps) {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const panelRef = useRef<HTMLElement>(null)
  const expandRef = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)

  const panelWidth = PANEL_WIDTH[layout]
  const panelEdge = PANEL_INSET + panelWidth

  // 收起 / 展开是用户点按钮触发的：焦点跟过去（收起后到展开按钮，展开后回到收起按钮），
  // 否则焦点会落在已经 inert 的面板里、丢回 body。preventScroll：不要让外壳因为聚焦而滚动。
  useEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    const target = collapsed
      ? expandRef.current
      : panelRef.current?.querySelector<HTMLElement>("[data-panel-collapse]")
    target?.focus({ preventScroll: true })
  }, [collapsed])

  const collapse = useCallback(() => {
    moveFocus.current = true
    setCollapsed(true)
  }, [setCollapsed])
  const context = useMemo(() => ({ scrolled, collapse }), [scrolled, collapse])

  const slide = reduceMotion ? { duration: 0 } : spring.smooth

  return (
    <>
      <motion.aside
        ref={panelRef}
        data-testid="trip-panel"
        inert={collapsed}
        initial={false}
        // 减少动态效果时不滑动，只淡出
        animate={
          reduceMotion
            ? { x: 0, opacity: collapsed ? 0 : 1 }
            : { x: collapsed ? -(panelEdge + PANEL_HIDE_EXTRA) : 0, opacity: 1 }
        }
        transition={reduceMotion ? { duration: dur.base, ease } : spring.smooth}
        style={{ width: panelWidth }}
        className="absolute top-4 bottom-4 left-4 z-(--z-panel) flex flex-col overflow-hidden rounded-lg border border-float-line bg-surface shadow-(--shadow-panel)"
      >
        <PanelWash />
        <PanelContext.Provider value={context}>{panelHeader}</PanelContext.Provider>
        <PanelScrollArea onScrolledChange={setScrolled}>{panelBody}</PanelScrollArea>
        {panelFooter}
      </motion.aside>

      <AnimatePresence>
        {collapsed && (
          <motion.div
            key="expand"
            className="absolute top-4 left-4 z-(--z-panel)"
            initial={{ opacity: 0, scale: 0.98 }}
            // 等面板先滑走一段再出现，避免和正在离开的面板顶栏叠在一起
            animate={{
              opacity: 1,
              scale: 1,
              transition: { duration: dur.base, ease, delay: dur.base },
            }}
            exit={{ opacity: 0, transition: { duration: dur.fast, ease } }}
          >
            <IconButton
              ref={expandRef}
              data-testid="expand-panel"
              variant="glass"
              size="float"
              label={t("a11y.expandPanel")}
              onClick={() => {
                moveFocus.current = true
                setCollapsed(false)
              }}
            >
              <PanelLeftOpen />
            </IconButton>
          </motion.div>
        )}
      </AnimatePresence>

      {/*
        顶部一行：[左占位][搜索][右上]。左右占位等分剩余空间，所以搜索在地图可见区域里居中；
        右上组比它分到的那份宽时，占位按最小内容宽度让出空间，搜索被推向左侧，再不够就收窄（最窄 160）。
        收起时左占位至少 56，避开展开按钮。整行不拦截地图手势，只有两个插槽可点。
      */}
      <motion.div
        data-testid="editor-top-row"
        className="pointer-events-none absolute top-4 right-4 z-(--z-map-ui) flex items-start gap-3"
        initial={false}
        animate={{ left: collapsed ? PANEL_INSET : panelEdge + PANEL_INSET }}
        transition={slide}
      >
        <div className={cn("min-w-0 flex-1 basis-0", collapsed && "min-w-14")} />
        <div
          data-testid="editor-search-slot"
          className="pointer-events-auto min-w-40"
          style={{ flexBasis: SEARCH_WIDTH[layout] }}
        >
          {search}
        </div>
        <div className="flex flex-1 basis-0 justify-end">
          <div data-testid="editor-top-right-slot" className="pointer-events-auto">
            {topRight}
          </div>
        </div>
      </motion.div>

      <div
        data-testid="editor-map-controls-slot"
        className="absolute right-4 bottom-4 z-(--z-map-ui)"
      >
        {mapControls}
      </div>
    </>
  )
}
