import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"

/**
 * 站点卡片的水平结构（DESIGN.md §4.4，与样张一致）：
 * 内边距 12 + 手柄 16 + 间距 8 + 序号 26 + 间距 12 → 名称从 74px 起；序号圆心在 49px，2px 点线放在 48px。
 * 手机（< 768px）和只读没有手柄列：名称从 50px 起，点线在 24px。
 * 路段连接、展开区、点线都按这里对齐到"序号列"和"名称列"。
 */
export function leadClasses(hasHandle: boolean) {
  return hasHandle
    ? { line: "left-12 max-md:left-6", text: "pl-[74px] max-md:pl-[50px]" }
    : { line: "left-6", text: "pl-[50px]" }
}

/** 2px 竖向点线：该天填充色 45% 透明度（点直径 2px，间隔 6px，与样张一致） */
const DOTS_STYLE: CSSProperties = {
  backgroundImage:
    "radial-gradient(circle, color-mix(in srgb, var(--day) 45%, transparent) 1px, transparent 1.3px)",
  backgroundSize: "2px 6px",
  backgroundRepeat: "repeat-y",
}

/** 连接上下两个序号徽标的点线。需要放在 data-day 作用域内、相对定位的父元素里。 */
export function DotLine({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none absolute w-0.5", className)}
      style={DOTS_STYLE}
    />
  )
}
