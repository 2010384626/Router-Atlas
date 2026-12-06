import { WandSparkles } from "lucide-react"
import { type ComponentProps, useId } from "react"
import { cn } from "@/lib/utils"

/**
 * 极光渐变描边的"魔棒"图标（DESIGN.md §4.8）：智能排序按钮与排序成功 Toast 用。
 * 渐变取 tokens.css 的 --aurora-0/1/2（与 --aurora 的 135° 方向一致）。
 */
export function AuroraWandIcon({
  className,
  ...props
}: Omit<ComponentProps<typeof WandSparkles>, "stroke">) {
  const gradientId = `ra-aurora-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`
  return (
    <WandSparkles
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
      stroke={`url(#${gradientId})`}
      {...props}
    >
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1="2"
          y1="2"
          x2="22"
          y2="22"
        >
          <stop offset="0" style={{ stopColor: "var(--aurora-0)" }} />
          <stop offset="0.52" style={{ stopColor: "var(--aurora-1)" }} />
          <stop offset="1" style={{ stopColor: "var(--aurora-2)" }} />
        </linearGradient>
      </defs>
    </WandSparkles>
  )
}
