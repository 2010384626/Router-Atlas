import { cn } from "@/lib/utils"

interface BrandMarkProps {
  /** 边长（px），默认 28（首页顶栏，DESIGN.md §9） */
  size?: number
  className?: string
}

/**
 * 产品标志（DESIGN.md §9）：极光渐变（--aurora）的圆角方块，里面是白色的路线图形——
 * 从起点（实心圆）经过两个圆角拐弯到终点（空心圆）。纯装饰，产品名由旁边的文字提供，所以对读屏隐藏。
 * 编辑器的顶栏以后也复用它。
 */
export function BrandMark({ size = 28, className }: BrandMarkProps) {
  const glyph = Math.round(size * 0.64)
  return (
    <span
      aria-hidden="true"
      data-testid="brand-mark"
      className={cn(
        "aurora inline-grid shrink-0 place-items-center rounded-sm text-on-brand",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width={glyph}
        height={glyph}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
      >
        <path d="M6 15.5v-1.25a3 3 0 0 1 3-3h6a3 3 0 0 0 3-3" />
        <circle cx="6" cy="18" r="2.5" fill="currentColor" stroke="none" />
        <circle cx="18" cy="6" r="2.25" />
      </svg>
    </span>
  )
}
