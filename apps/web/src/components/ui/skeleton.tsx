import "./effects.css"
import { cn } from "@/lib/utils"

/**
 * 骨架（DESIGN.md §4.9）：--surface-2 底，一道缓慢扫过的高光（周期 1.4 秒）；
 * 开启"减少动态效果"时静止。默认 --r-md 圆角，尺寸由 className 决定（例如 h-14 w-full、h-3 w-14）。
 * 高光取 --glass-line：白天是半透明白、黑夜是很淡的白，两套主题下都是"更亮一点"。
 */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      data-testid="skeleton"
      className={cn("relative overflow-hidden rounded-md bg-surface-2", className)}
    >
      <span
        className={cn(
          "absolute inset-0 -translate-x-full",
          "bg-[linear-gradient(90deg,transparent,var(--glass-line),transparent)]",
          "animate-[ra-skeleton-sweep_1.4s_ease-in-out_infinite] motion-reduce:hidden",
        )}
      />
    </div>
  )
}
