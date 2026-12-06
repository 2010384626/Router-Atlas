import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { dur, ease } from "@/lib/motion"
import { cn } from "@/lib/utils"

export interface SlidingNumberProps {
  value: number
  className?: string
}

/**
 * 数字滚动（DESIGN.md §5.2 / §6 的 Sliding Number）：值变化时旧数字向上滑出、新数字从下方滑入，dur.base。
 * 两个数字叠在同一个网格单元里，切换时宽度不跳；容器裁掉滑出去的部分。
 * 第一次渲染不播放；减少动态效果时只交叉淡入淡出，不位移。等宽数字来自全局的 tabular-nums。
 */
export function SlidingNumber({ value, className }: SlidingNumberProps) {
  const reduce = useReducedMotion()
  const transition = { duration: dur.base, ease }
  return (
    <span
      data-testid="sliding-number"
      className={cn("relative inline-grid overflow-hidden leading-[inherit]", className)}
    >
      <AnimatePresence initial={false}>
        <motion.span
          key={value}
          className="col-start-1 row-start-1 text-center"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: "0%" }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: "-100%" }}
          transition={transition}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
