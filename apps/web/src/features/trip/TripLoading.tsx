import { ArrowLeft } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { IconButton } from "@/components/ui/icon-button"
import { Skeleton } from "@/components/ui/skeleton"
import { EditorShell } from "./EditorShell"
import type { EditorLayout } from "./editorLayout"
import { MobileTopBar } from "./MobileTopBar"

/**
 * 面板里的加载骨架（DESIGN.md §4.9）：3 行，高 56px，圆角 --r-md，--surface-2 底带缓慢扫过的高光。
 * 外层 role="status" 给读屏软件一句"加载中"。
 */
export function PanelSkeleton() {
  const { t } = useTranslation()
  return (
    <div
      data-testid="panel-skeleton"
      role="status"
      // 与行程列表相同的内边距（上 4、左右 8、下 8）
      className="flex flex-col gap-2 px-2 pt-1 pb-2"
    >
      <span className="sr-only">{t("common.loading")}</span>
      <Skeleton className="h-14" />
      <Skeleton className="h-14" />
      <Skeleton className="h-14" />
    </div>
  )
}

export interface TripLoadingProps {
  /** 返回按钮；默认回到首页 */
  onBack?: () => void
  frame?: "viewport" | "contained"
  forceLayout?: EditorLayout
  className?: string
}

/**
 * 行程加载中（DESIGN.md §4.9）：编辑器的外壳照常摆好，面板里 3 行骨架，地图区域只铺 --bg。
 * 搜索、协作、地图控件都依赖行程数据，加载期间不显示；返回按钮始终可用。
 */
export function TripLoading({ onBack, frame, forceLayout, className }: TripLoadingProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const back = onBack ?? (() => navigate("/"))
  return (
    // display: contents：只为挂 data-testid，不影响外壳的布局
    <div data-testid="trip-loading" className="contents">
      <EditorShell
        className={className}
        frame={frame}
        forceLayout={forceLayout}
        map={<div className="absolute inset-0 bg-bg" />}
        panelHeader={
          <header className="relative z-1 flex h-14 shrink-0 items-center px-3">
            <IconButton data-testid="panel-back" label={t("a11y.backHome")} onClick={back}>
              <ArrowLeft />
            </IconButton>
            <Skeleton className="ml-2 h-5 w-32 rounded-full" />
          </header>
        }
        panelBody={<PanelSkeleton />}
        search={null}
        topRight={null}
        mapControls={null}
        mobileTopBar={<MobileTopBar search={null} more={null} onBack={back} />}
        mobileControls={null}
        drawerSummary={<Skeleton className="h-6 w-40 rounded-full" />}
      />
    </div>
  )
}
