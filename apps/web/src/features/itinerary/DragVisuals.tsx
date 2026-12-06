import type { CSSProperties, Ref } from "react"
import { cn } from "@/lib/utils"

/**
 * 拖拽的外观（DESIGN.md §4.4、§5.2）。
 */

/**
 * 拖拽占位：被拖起的卡片原位留下的同高虚线框（1.5px --line-strong 虚线，--surface-2 底）。
 * 列表里由被拖动的卡片自己画（铺满卡片），/dev/kit 的静态样张单独用。
 */
export function DragPlaceholder({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      data-testid="drag-placeholder"
      className={cn(
        "h-14 rounded-md border-[1.5px] border-line-strong border-dashed bg-surface-2",
        className,
      )}
    />
  )
}

/**
 * 插入线：目标位置一条 3px 的 --brand 线，两端是小圆点。本身不占高度，压在给它留出的缝隙中间。
 * 拖拽中由列表把它定位到"其他卡片让出的空位"里（ref + style 由列表直接改，不经过 React 渲染）。
 */
export function InsertionLine({
  className,
  style,
  ref,
}: {
  className?: string
  style?: CSSProperties
  ref?: Ref<HTMLDivElement>
}) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-testid="insertion-line"
      className={cn("relative h-0", className)}
      style={style}
    >
      <div className="absolute inset-x-2 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-brand">
        <span className="absolute top-1/2 -left-1 size-2 -translate-y-1/2 rounded-full bg-brand" />
        <span className="absolute top-1/2 -right-1 size-2 -translate-y-1/2 rounded-full bg-brand" />
      </div>
    </div>
  )
}
