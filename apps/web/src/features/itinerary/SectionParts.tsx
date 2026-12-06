import { ChevronDown, Plus } from "lucide-react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** 分区标题行（DESIGN.md §4.3）：高 48px，圆角 --r-md，内边距 0 8 */
export const SECTION_HEADER_CLASS =
  "flex h-12 items-center gap-1 rounded-md px-2 transition-colors duration-120 ease-ra"

/** 折叠箭头：展开时朝下，折叠时转 -90° 朝右 */
export function CollapseChevron({
  collapsed,
  className,
}: {
  collapsed: boolean
  className?: string
}) {
  return (
    <ChevronDown
      aria-hidden="true"
      className={cn(
        "transition-transform duration-200 ease-ra motion-reduce:transition-none",
        collapsed && "-rotate-90",
        className,
      )}
    />
  )
}

/**
 * 空分区的虚线框（DESIGN.md §4.3）：高 64px，1.5px --line-strong 虚线，圆角 --r-md，--surface-2 底。
 * 空的一天：中间一个 --day-N-text 的加号；拖拽经过时（dropTarget）底色变为该天的 tint。
 * 空的待安排：没有加号，经过时底色为 --brand-tint。英文较长时允许折行，框随之长高。
 * groupId：拖拽时作为放置目标被测量（data-dnd-empty）、放下后归位（data-flip）。
 */
export function EmptyDropZone({
  tone,
  dropTarget = false,
  groupId,
  children,
  testId,
  className,
}: {
  tone: "day" | "pool"
  dropTarget?: boolean
  groupId?: string
  children: ReactNode
  testId?: string
  className?: string
}) {
  return (
    <div
      data-testid={testId}
      data-drop-target={dropTarget || undefined}
      data-dnd-empty={groupId}
      data-flip={groupId ? `empty:${groupId}` : undefined}
      className={cn(
        "flex min-h-16 items-center justify-center gap-2 rounded-md border-[1.5px] border-line-strong border-dashed px-4 py-3",
        "text-center text-caption text-ink-2 transition-colors duration-120 ease-ra",
        dropTarget ? (tone === "day" ? "bg-day-tint" : "bg-brand-tint") : "bg-surface-2",
        className,
      )}
    >
      {tone === "day" && <Plus aria-hidden="true" className="size-4 shrink-0 text-day-text" />}
      <span>{children}</span>
    </div>
  )
}
