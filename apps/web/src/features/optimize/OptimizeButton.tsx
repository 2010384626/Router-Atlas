import { motion } from "motion/react"
import { useId } from "react"
import { useTranslation } from "react-i18next"
import { AuroraWandIcon } from "@/components/ui/aurora-icon"
import { BorderBeam } from "@/components/ui/border-beam"
import { Tooltip } from "@/components/ui/tooltip"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"

export interface OptimizeButtonProps {
  /** 计算中：文字变"排序中…"，描边上跑一道 --aurora 流光（Border Beam，一圈 1.2 秒） */
  running?: boolean
  /** 少于 3 个地方时禁用：透明度 0.4，悬停 / 聚焦显示原因 */
  disabled?: boolean
  /** 只有图标的 44×44 圆形版本（手机抽屉收起态那一行） */
  iconOnly?: boolean
  onClick?: () => void
  className?: string
}

/**
 * 智能排序按钮（DESIGN.md §4.8）：胶囊，高 32px，--surface 底、--ink 文字，左侧 14px 魔棒图标用 --aurora 渐变描绘；
 * 1px 的 --aurora 渐变描边，常态 40%、悬停 100%。全产品唯一使用流光的地方。
 * 禁用用 aria-disabled 而不是 disabled：按钮仍可聚焦，提示才能在悬停和键盘聚焦时出现。
 */
export function OptimizeButton({
  running = false,
  disabled = false,
  iconOnly = false,
  onClick,
  className,
}: OptimizeButtonProps) {
  const { t } = useTranslation()
  const hintId = useId()
  const inert = disabled || running
  const label = running ? t("optimize.running") : t("optimize.button")

  const button = (
    <motion.button
      type="button"
      data-testid="optimize-button"
      data-state={running ? "running" : disabled ? "disabled" : "idle"}
      aria-disabled={inert || undefined}
      aria-busy={running || undefined}
      aria-label={iconOnly ? label : undefined}
      aria-describedby={disabled && !running ? hintId : undefined}
      onClick={inert ? undefined : onClick}
      whileTap={inert ? undefined : { scale: 0.97 }}
      transition={spring.snappy}
      className={cn(
        "group/optimize relative isolate inline-flex shrink-0 select-none items-center justify-center rounded-full text-ink",
        iconOnly ? "size-11" : "h-8 gap-1.5 pr-3 pl-2.5 text-label",
        // 手机上把可点区域撑到 44px 高，外观仍是 32px 的胶囊
        !iconOnly && "max-md:before:absolute max-md:before:inset-x-0 max-md:before:-inset-y-1.5",
        disabled && !running && "cursor-not-allowed opacity-40",
        running && "cursor-progress",
        className,
      )}
    >
      {/* 1px 极光描边：整块渐变铺底，--surface 内衬缩进 1px 盖住中间，只露出边 */}
      <span
        aria-hidden="true"
        className={cn(
          "aurora absolute inset-0 -z-10 rounded-full opacity-40 transition-opacity duration-200 ease-ra",
          !inert && "group-hover/optimize:opacity-100 group-focus-visible/optimize:opacity-100",
        )}
      />
      <span aria-hidden="true" className="absolute inset-px -z-10 rounded-full bg-surface" />
      <BorderBeam active={running} iterations="infinite" />
      <AuroraWandIcon className={iconOnly ? "size-[18px]" : "size-3.5"} />
      {!iconOnly && (
        // 两段文字叠在同一格里，按钮宽度取两者较宽的那个，切换"排序中…"时不跳动
        <span className="grid whitespace-nowrap">
          <span className={cn("col-start-1 row-start-1", running && "invisible")}>
            {t("optimize.button")}
          </span>
          <span className={cn("col-start-1 row-start-1", !running && "invisible")}>
            {t("optimize.running")}
          </span>
        </span>
      )}
    </motion.button>
  )

  if (disabled && !running) {
    return (
      <>
        <Tooltip content={t("optimize.disabledHint")}>{button}</Tooltip>
        <span id={hintId} className="sr-only">
          {t("optimize.disabledHint")}
        </span>
      </>
    )
  }
  if (iconOnly) return <Tooltip content={label}>{button}</Tooltip>
  return button
}
