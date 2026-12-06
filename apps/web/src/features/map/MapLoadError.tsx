import { Map as MapIcon } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/**
 * 地图 SDK 加载失败（DESIGN.md §4.9）：地图区域铺 --bg，居中一个 56px 的圆形图块
 * （--surface-sunken 底，地图图标）+ "地图加载失败" + 次按钮"重试"。行程面板仍可使用。
 * 铺满父元素；在 EditorShell 里会按 --map-pad-* 避开面板和抽屉，居中在地图可见的部分。
 */
export function MapLoadError({ onRetry, className }: { onRetry?: () => void; className?: string }) {
  const { t } = useTranslation()
  return (
    <div
      data-testid="map-load-error"
      role="alert"
      className={cn(
        "absolute inset-0 flex items-center justify-center bg-bg px-6",
        "pt-(--map-pad-top,0px) pb-(--map-pad-bottom,0px) pl-[calc(var(--map-pad-left,0px)+24px)]",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="grid size-14 place-items-center rounded-full bg-surface-sunken text-ink-2">
          <MapIcon className="size-6" aria-hidden="true" />
        </div>
        <p className="text-heading text-ink">{t("map.loadFailed")}</p>
        <Button data-testid="map-retry" variant="secondary" onClick={onRetry} className="mt-1">
          {t("common.retry")}
        </Button>
      </div>
    </div>
  )
}
