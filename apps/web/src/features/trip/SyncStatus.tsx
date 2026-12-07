import { motion, useReducedMotion } from "motion/react"
import { useTranslation } from "react-i18next"
import { Tooltip } from "@/components/ui/tooltip"
import { ease } from "@/lib/motion"
import { cn } from "@/lib/utils"

/** 行程的连接状态（PLAN.md §10.3 第 4 步） */
export type SyncState = "synced" | "syncing" | "offline"

/** 同步中的点呼吸一次的时长：沿用骨架高光的 1.4 秒周期（DESIGN.md §4.9） */
const BREATH_S = 1.4

/**
 * 连接状态（DESIGN.md §4.3），放在行程标题右侧：
 * - 已同步：8px 的 --success 实心点
 * - 同步中：--ink-3 的点呼吸闪烁（减少动态效果时静止）
 * - 离线：小胶囊，--warning 文字 + --surface 底（12% warning 底不满足 AA 对比度），写着"离线"
 * 两种点没有可见文字，用 role="img" + aria-label 提供名称；桌面悬停 400ms 后显示同样的文字提示。
 */
export function SyncStatus({ state, className }: { state: SyncState; className?: string }) {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()
  const label = t(`trip.sync.${state}`)

  if (state === "offline") {
    return (
      <span
        data-testid="sync-status"
        data-state={state}
        className={cn(
          "inline-flex h-5 shrink-0 items-center whitespace-nowrap rounded-full border border-warning/20 bg-surface px-2 text-caption font-medium text-warning",
          className,
        )}
      >
        {label}
      </span>
    )
  }

  return (
    <Tooltip content={label}>
      <span
        data-testid="sync-status"
        data-state={state}
        role="img"
        aria-label={label}
        className={cn("grid size-6 shrink-0 place-items-center", className)}
      >
        {state === "syncing" ? (
          <motion.span
            className="size-2 rounded-full bg-ink-3"
            animate={reduceMotion ? { opacity: 1 } : { opacity: [1, 0.3, 1] }}
            transition={
              reduceMotion ? { duration: 0 } : { duration: BREATH_S, ease, repeat: Infinity }
            }
          />
        ) : (
          <span className="size-2 rounded-full bg-success" />
        )}
      </span>
    </Tooltip>
  )
}
