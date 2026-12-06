import "./effects.css"
import { type CSSProperties, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * 流光描边（Magic UI "Border Beam" 的思路，自己实现，DESIGN.md §4.8 / §4.9）。
 * 放在一个 position: relative 的父元素里（任意圆角，自动继承），一段 --aurora 色的光沿父元素
 * 最外圈 1px 的边框流动。只用于智能排序按钮的"排序中"和空行程时搜索胶囊的一次性提示。
 * 开启"减少动态效果"时不显示。iterations 为有限次数时，播完自动消失。
 */
export interface BorderBeamProps {
  /** 是否显示流光，默认 true */
  active?: boolean
  /** 流动一圈的时长（秒），默认 1.2 */
  duration?: number
  /** 播放次数，默认 "infinite" */
  iterations?: number | "infinite"
  /** 光斑大小（px），默认 48 */
  size?: number
  className?: string
}

export function BorderBeam({
  active = true,
  duration = 1.2,
  iterations = "infinite",
  size = 48,
  className,
}: BorderBeamProps) {
  const [finished, setFinished] = useState(false)

  // 重新激活（或换了播放参数）时重新播放
  // biome-ignore lint/correctness/useExhaustiveDependencies: 这些参数变化就是"重新播放"的信号
  useEffect(() => {
    setFinished(false)
  }, [active, duration, iterations])

  if (!active || finished) return null

  return (
    <span aria-hidden="true" data-testid="border-beam" className={cn("ra-beam-ring", className)}>
      <span
        className="ra-beam-light"
        style={
          {
            "--beam-size": `${size}px`,
            animationDuration: `${duration}s`,
            animationIterationCount: iterations,
          } as CSSProperties
        }
        onAnimationEnd={() => {
          if (iterations !== "infinite") setFinished(true)
        }}
      />
    </span>
  )
}
