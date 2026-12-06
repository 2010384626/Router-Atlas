import { Plus, Redo2, Undo2 } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { cn } from "@/lib/utils"
import { ReadOnlyBanner } from "./ReadOnlyBanner"

export interface PanelFooterProps {
  canUndo?: boolean
  canRedo?: boolean
  onAddDay?: () => void
  onUndo?: () => void
  onRedo?: () => void
  /** viewer：隐藏所有编辑入口（PLAN.md §10.3），改为显示只读提示 */
  readOnly?: boolean
  className?: string
}

/**
 * 行程面板底栏（DESIGN.md §4.3）：高 56px，顶部 1px --line。
 * 左侧"+ 添加一天"（淡品牌按钮），右侧撤销、重做（不可用时 40% 透明度）。
 */
export function PanelFooter({
  canUndo = false,
  canRedo = false,
  onAddDay,
  onUndo,
  onRedo,
  readOnly = false,
  className,
}: PanelFooterProps) {
  const { t } = useTranslation()
  return (
    <footer
      data-testid="panel-footer"
      data-read-only={readOnly || undefined}
      className={cn(
        "flex min-h-14 shrink-0 items-center gap-1 border-t border-line px-3",
        className,
      )}
    >
      {readOnly ? (
        <ReadOnlyBanner className="my-2" />
      ) : (
        <>
          <Button data-testid="add-day" variant="tint" onClick={onAddDay}>
            <Plus className="size-3.5" aria-hidden="true" />
            {t("itinerary.addDay")}
          </Button>
          <span className="min-w-0 flex-1" />
          <IconButton
            data-testid="undo"
            label={t("common.undo")}
            disabled={!canUndo}
            onClick={onUndo}
          >
            <Undo2 />
          </IconButton>
          <IconButton
            data-testid="redo"
            label={t("common.redo")}
            disabled={!canRedo}
            onClick={onRedo}
          >
            <Redo2 />
          </IconButton>
        </>
      )}
    </footer>
  )
}
