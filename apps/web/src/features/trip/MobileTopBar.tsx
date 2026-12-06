import { ArrowLeft } from "lucide-react"
import type { ReactNode } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { IconButton } from "@/components/ui/icon-button"
import { cn } from "@/lib/utils"

export interface MobileTopBarProps {
  /** 搜索胶囊（高 44px，占满中间的剩余宽度） */
  search: ReactNode
  /** 更多（44×44 的毛玻璃圆形按钮及其菜单） */
  more: ReactNode
  /** 返回按钮；默认回到首页 */
  onBack?: () => void
  className?: string
}

/**
 * 手机顶栏（DESIGN.md §3.3）：返回（44×44 毛玻璃圆形）+ 搜索胶囊 + 更多。
 * 左右各留 12px，间距 8px，避开顶部安全区。整行不拦截地图手势，只有三个控件可点。
 */
export function MobileTopBar({ search, more, onBack, className }: MobileTopBarProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  return (
    <div
      data-testid="mobile-top-bar"
      className={cn(
        "pointer-events-none flex items-center gap-2 px-3 pt-[calc(env(safe-area-inset-top)+12px)]",
        className,
      )}
    >
      <IconButton
        data-testid="mobile-back"
        variant="glass"
        size="float"
        label={t("a11y.backHome")}
        onClick={onBack ?? (() => navigate("/"))}
        className="pointer-events-auto"
      >
        <ArrowLeft />
      </IconButton>
      <div className={cn("min-w-0 flex-1", search != null && "pointer-events-auto")}>{search}</div>
      {more != null && <div className="pointer-events-auto shrink-0">{more}</div>}
    </div>
  )
}
