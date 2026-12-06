import { Map as MapIcon } from "lucide-react"
import { type ReactNode, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { DRAWER_HEIGHT, type DrawerSnap } from "./editorLayout"
import { PanelScrollArea, ScrollFade } from "./PanelScrollArea"

export interface MobileDrawerProps {
  /** 摘要行：当前聚焦的天（没有聚焦时为第一天）的 Day 徽标与合计、智能排序图标按钮（§5.5） */
  summary: ReactNode
  /** 列表（与桌面面板的 panelBody 相同） */
  children?: ReactNode
  /** 底栏（添加一天、撤销、重做），贴在抽屉底部；收起态不显示 */
  footer?: ReactNode
  /** 地图悬浮控件：抽屉上方 12px、靠右，跟着抽屉移动；全屏态不显示 */
  controls?: ReactNode
  /** 吸附点，默认半屏。M1 是静态的；M8 在这个组件上加拖动与吸附 */
  snap?: DrawerSnap
  /** 全屏态顶部的"看地图"按钮：回到半屏 */
  onViewMap?: () => void
  className?: string
}

/**
 * 手机底部抽屉（DESIGN.md §3.3、§5.5）：实色 --surface，顶部圆角 --r-lg，避开底部安全区。
 * 结构：把手（36×4，--line-strong）→ 全屏态的"看地图" → 摘要行 → 滚动列表 → 底栏。
 * 外层 div 只负责定位和高度，M8 的拖动直接作用在它上面，悬浮控件随之移动。
 */
export function MobileDrawer({
  summary,
  children,
  footer,
  controls,
  snap = "half",
  onViewMap,
  className,
}: MobileDrawerProps) {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const showList = snap !== "collapsed"

  return (
    <div
      data-testid="mobile-drawer"
      data-snap={snap}
      className={cn("absolute inset-x-0 bottom-0 z-(--z-drawer)", className)}
      style={{ height: DRAWER_HEIGHT[snap] }}
    >
      {controls != null && snap !== "full" && (
        <div data-testid="drawer-controls" className="absolute right-3 bottom-full mb-3">
          {controls}
        </div>
      )}
      <section className="flex h-full flex-col overflow-hidden rounded-t-lg border border-b-0 border-float-line bg-surface pb-[env(safe-area-inset-bottom)] shadow-(--shadow-panel)">
        <div
          aria-hidden="true"
          data-testid="drawer-handle"
          className="flex shrink-0 justify-center pt-2"
        >
          <span className="h-1 w-9 rounded-full bg-line-strong" />
        </div>
        {snap === "full" && (
          <div className="flex shrink-0 justify-center pt-3">
            <Button data-testid="drawer-view-map" variant="secondary" size="sm" onClick={onViewMap}>
              <MapIcon className="size-3.5" aria-hidden="true" />
              {t("trip.viewMap")}
            </Button>
          </div>
        )}
        <div data-testid="drawer-summary" className="relative z-1 shrink-0 px-4 pt-2 pb-1">
          {summary}
          <ScrollFade visible={showList && scrolled} />
        </div>
        {showList && <PanelScrollArea onScrolledChange={setScrolled}>{children}</PanelScrollArea>}
        {showList && footer}
      </section>
    </div>
  )
}
