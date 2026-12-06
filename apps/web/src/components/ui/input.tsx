import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

/**
 * 单行输入框（DESIGN.md §4.8）：高 40、--surface-sunken 底、无描边、--r-sm；
 * 聚焦时底色变 --surface，出现 1.5px 的 --brand 描边（用 outline 画，强制颜色模式下也可见）。
 */
export type InputProps = ComponentProps<"input">

export function Input({ className, type = "text", ...props }: InputProps) {
  return (
    <input
      type={type}
      data-testid="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-sm bg-surface-sunken px-3 text-body text-ink placeholder:text-ink-3",
        "transition-colors duration-200 ease-ra",
        "focus-visible:bg-surface focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-brand",
        "read-only:cursor-default disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
      {...props}
    />
  )
}
