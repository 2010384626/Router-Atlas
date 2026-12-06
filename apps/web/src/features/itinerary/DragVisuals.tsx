import { cn } from "@/lib/utils"

/**
 * 拖拽的静态外观（DESIGN.md §4.4、§5.2）。M1 只用于 /dev/kit 的展示，M2 接入拖拽时复用。
 */

/** 拖拽占位：被拖起的卡片原位留下的同高虚线框（1.5px --line-strong 虚线，--surface-2 底） */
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
 * 插入线：目标位置一条 3px 的 --brand 线，两端是小圆点。本身不占高度，压在两张卡片之间的缝上。
 */
export function InsertionLine({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" data-testid="insertion-line" className={cn("relative h-0", className)}>
      <div className="absolute inset-x-2 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-brand">
        <span className="absolute top-1/2 -left-1 size-2 -translate-y-1/2 rounded-full bg-brand" />
        <span className="absolute top-1/2 -right-1 size-2 -translate-y-1/2 rounded-full bg-brand" />
      </div>
    </div>
  )
}
