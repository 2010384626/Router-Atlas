import { ChevronDown, Navigation } from "lucide-react"
import { motion } from "motion/react"
import { useTranslation } from "react-i18next"
import { Tooltip } from "@/components/ui/tooltip"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"

export interface NavButtonProps {
  /** 地点名称，用于 aria-label "导航到 {{name}}" */
  placeName: string
  /** 卡片被选中：与悬停相同，变为实心品牌色 */
  active?: boolean
  /** 显示切换地图 App 的下拉箭头（桌面端；只在所在 StopCard 悬停或有焦点时出现） */
  showChooserCaret?: boolean
  onGo?: () => void
  onChooseApp?: () => void
  className?: string
}

/**
 * "去这里"导航按钮（DESIGN.md §4.7）：32×32 圆形（手机 40×40），lucide navigation 16px。
 * 默认淡品牌底 + 品牌色图标；悬停或 active 时实心品牌底、白色图标、--shadow-brand。
 * 桌面悬停 400ms 后提示"用高德地图导航"（M7 起按用户偏好显示）。
 * 下拉箭头依赖父级 StopCard 根元素上的 Tailwind 具名分组 `group/stop`。
 * 两个按钮的点击都不冒泡，不会触发卡片的展开 / 选中（DESIGN.md §5.5）。
 */
export function NavButton({
  placeName,
  active = false,
  showChooserCaret = false,
  onGo,
  onChooseApp,
  className,
}: NavButtonProps) {
  const { t } = useTranslation()
  return (
    <span data-testid="nav-button" className={cn("inline-flex shrink-0 items-center", className)}>
      <Tooltip content={t("nav.goWith", { app: t("nav.apps.amap") })}>
        <motion.button
          type="button"
          data-testid="nav-button-go"
          data-active={active || undefined}
          aria-label={t("a11y.goTo", { name: placeName })}
          whileTap={{ scale: 0.97 }}
          transition={spring.snappy}
          onClick={(event) => {
            event.stopPropagation()
            onGo?.()
          }}
          className={cn(
            "grid size-8 shrink-0 place-items-center rounded-full bg-brand-tint text-brand-text max-md:size-10",
            "transition-[background-color,color,box-shadow] duration-200 ease-ra",
            "hover:bg-brand hover:text-on-brand hover:shadow-(--shadow-brand)",
            "data-active:bg-brand data-active:text-on-brand data-active:shadow-(--shadow-brand)",
          )}
        >
          {/* 实心箭头，向左下微移 1px 做视觉居中（与样张一致） */}
          <Navigation
            aria-hidden="true"
            className="size-4 -translate-x-px translate-y-px fill-current"
          />
        </motion.button>
      </Tooltip>
      {showChooserCaret && (
        <button
          type="button"
          data-testid="nav-button-caret"
          aria-label={t("a11y.chooseNavApp")}
          onClick={(event) => {
            event.stopPropagation()
            onChooseApp?.()
          }}
          className={cn(
            "grid h-8 w-6 shrink-0 place-items-center rounded-full text-ink-3 hover:text-ink",
            "opacity-0 transition-opacity duration-200 ease-ra",
            "group-hover/stop:opacity-100 group-focus-within/stop:opacity-100 focus-visible:opacity-100 data-popup-open:opacity-100",
            // 手机端用长按切换（M7），不显示箭头
            "max-md:hidden",
          )}
        >
          <ChevronDown aria-hidden="true" className="size-4" />
        </button>
      )}
    </span>
  )
}
