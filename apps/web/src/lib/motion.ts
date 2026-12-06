/**
 * 动效参数（DESIGN.md §2.8）。全站只使用这里定义的弹簧、时长与缓动。
 * 减少动态效果：providers 里的 <MotionConfig reducedMotion="user"> 会自动去掉位移和缩放，
 * 只保留透明度；CSS 动画用 Tailwind 的 motion-reduce: 变体单独处理。
 */
export const spring = {
  /** 小元素：按钮、徽标、选中态 */
  snappy: { type: "spring", stiffness: 500, damping: 38 },
  /** 卡片移动、列表重排 */
  smooth: { type: "spring", stiffness: 260, damping: 30 },
  /** 抽屉吸附 */
  drawer: { type: "spring", stiffness: 320, damping: 34 },
} as const

/** 时长（秒） */
export const dur = { fast: 0.12, base: 0.2, slow: 0.32, route: 0.7 } as const

/** 进出场通用缓动 */
export const ease = [0.2, 0.8, 0.2, 1] as const

/** 列表错开：每项 30ms，总错开不超过 300ms */
export function stagger(index: number, step = 0.03, max = 0.3) {
  return Math.min(index * step, max)
}
