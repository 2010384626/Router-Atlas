import { LocateFixed, Maximize, Minus, Plus } from "lucide-react"
import { useTranslation } from "react-i18next"
import { IconButton } from "@/components/ui/icon-button"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { cn } from "@/lib/utils"

export interface MapControlsProps {
  /**
   * desktop：右下角竖向毛玻璃胶囊（宽 44px），放大、缩小、定位、看全部、主题五个 36×36 按钮，之间 1px 分隔线；
   * mobile：定位、看全部两个 44×44 毛玻璃圆形按钮，间距 8px（主题在顶部"更多"菜单里）。
   */
  variant: "desktop" | "mobile"
  onZoomIn?: () => void
  onZoomOut?: () => void
  onLocate?: () => void
  onFitAll?: () => void
  className?: string
}

/**
 * 地图控件（DESIGN.md §3.1 / §3.3）。M1 只有主题切换是真的，其余按钮在 M3 接上地图适配器。
 * 定位到放在调用方（编辑器布局）：桌面距右、下各 16px；手机在抽屉上方 12px 并随抽屉移动。
 */
export function MapControls({
  variant,
  className,
  onZoomIn,
  onZoomOut,
  onLocate,
  onFitAll,
}: MapControlsProps) {
  const { t } = useTranslation()

  if (variant === "mobile") {
    return (
      <fieldset
        aria-label={t("a11y.mapControls")}
        data-testid="map-controls"
        data-variant="mobile"
        className={cn("flex flex-col gap-2", className)}
      >
        <IconButton
          variant="glass"
          size="float"
          label={t("a11y.locate")}
          data-testid="map-locate"
          onClick={onLocate}
        >
          <LocateFixed />
        </IconButton>
        <IconButton
          variant="glass"
          size="float"
          label={t("a11y.fitAll")}
          data-testid="map-fit-all"
          onClick={onFitAll}
        >
          <Maximize />
        </IconButton>
      </fieldset>
    )
  }

  return (
    <fieldset
      aria-label={t("a11y.mapControls")}
      data-testid="map-controls"
      data-variant="desktop"
      // 44 宽 = 1px 描边 + 3px 内边距 + 36px 按钮
      className={cn(
        "glass flex w-11 flex-col items-center rounded-full p-[3px] shadow-(--shadow-panel)",
        className,
      )}
    >
      <IconButton
        size="control"
        label={t("a11y.zoomIn")}
        data-testid="map-zoom-in"
        onClick={onZoomIn}
      >
        <Plus />
      </IconButton>
      <ControlDivider />
      <IconButton
        size="control"
        label={t("a11y.zoomOut")}
        data-testid="map-zoom-out"
        onClick={onZoomOut}
      >
        <Minus />
      </IconButton>
      <ControlDivider />
      <IconButton
        size="control"
        label={t("a11y.locate")}
        data-testid="map-locate"
        onClick={onLocate}
      >
        <LocateFixed />
      </IconButton>
      <ControlDivider />
      <IconButton
        size="control"
        label={t("a11y.fitAll")}
        data-testid="map-fit-all"
        onClick={onFitAll}
      >
        <Maximize />
      </IconButton>
      <ControlDivider />
      <ThemeToggle size="control" />
    </fieldset>
  )
}

function ControlDivider() {
  return <span aria-hidden="true" className="h-px w-5 shrink-0 bg-line" />
}
