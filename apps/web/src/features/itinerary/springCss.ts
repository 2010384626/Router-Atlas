import { calcGeneratorDuration, generateLinearEasing, spring as springGenerator } from "motion"
import { spring } from "@/lib/motion"

/**
 * 把 lib/motion.ts 的弹簧换算成 CSS / Web Animations 能用的「时长 + linear() 缓动」。
 *
 * 拖拽时卡片让位、放下后的归位都作用在很多元素上（一天最多 40 张卡片），用 CSS transition 与
 * element.animate() 交给合成线程，比逐帧 JS 驱动的弹簧轻得多；曲线就是 spring.smooth / spring.snappy
 * 本身（同样的 stiffness、damping，motion 的弹簧生成器逐点采样），不是另外挑的缓动。
 */
export interface CssSpring {
  /** 毫秒 */
  duration: number
  /** CSS linear() 缓动函数 */
  easing: string
}

function toCssSpring({ stiffness, damping }: { stiffness: number; damping: number }): CssSpring {
  const generator = springGenerator({ keyframes: [0, 1], stiffness, damping })
  const duration = Math.round(Math.min(calcGeneratorDuration(generator), 2000))
  const easing = generateLinearEasing(
    (progress) => generator.next(duration * progress).value,
    duration,
    12,
  )
  return { duration, easing }
}

export const cssSpring = {
  /** 卡片移动、列表重排（拖拽中让位、放下后归位） */
  smooth: toCssSpring(spring.smooth),
  /** 小元素：拿起 / 放下的卡片 */
  snappy: toCssSpring(spring.snappy),
} as const

/** transition 简写里的一段，例如 `transform 500ms linear(...)` */
export function cssTransition(property: string, s: CssSpring) {
  return `${property} ${s.duration}ms ${s.easing}`
}
