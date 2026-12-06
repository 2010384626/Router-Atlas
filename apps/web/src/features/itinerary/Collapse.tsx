import { AnimatePresence, motion, useMotionValue, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"
import { dur, ease, spring } from "@/lib/motion"

/**
 * 高度展开 / 收起（站点卡片的展开态、天分区的折叠，DESIGN.md §4.4）：
 * 高度用 spring.smooth 弹到 auto，透明度进场 dur.base、退场 dur.fast。
 * 只在动画进行中裁切溢出，展开动画结束后恢复 overflow: visible（卡片右上角的协作者头像、
 * 连接序号的点线都会探出边缘）。第一次渲染就是展开的（不播放进场动画）时一开始就不裁切。
 * 减少动态效果时高度直接切换，只保留透明度变化。
 */
export function Collapse({
  open,
  children,
  className,
}: {
  open: boolean
  children: ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()
  const overflow = useMotionValue<"hidden" | "visible">(open ? "visible" : "hidden")
  const height = reduce ? { duration: 0 } : spring.smooth
  const variants = {
    open: {
      height: "auto",
      opacity: 1,
      transition: { height, opacity: { duration: dur.base, ease } },
    },
    closed: {
      height: 0,
      opacity: 0,
      transition: { height, opacity: { duration: dur.fast, ease } },
    },
  }
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="collapse"
          variants={variants}
          initial="closed"
          animate="open"
          exit="closed"
          style={{ overflow }}
          onAnimationStart={() => overflow.set("hidden")}
          onAnimationComplete={(definition) => {
            if (definition === "open") overflow.set("visible")
          }}
          className={className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
