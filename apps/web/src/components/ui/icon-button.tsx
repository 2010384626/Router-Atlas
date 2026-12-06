import { cva, type VariantProps } from "class-variance-authority"
import { type HTMLMotionProps, motion } from "motion/react"
import type { ReactNode } from "react"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * 图标按钮（DESIGN.md §4.8）：圆形，悬停底色 --surface-2。必须提供 label（作为 aria-label）。
 * 尺寸：
 * - sm：28×28（卡片内的小操作）
 * - md：32×32，手机 40×40（默认）
 * - control：36×36（地图控件胶囊里的按钮）
 * - float：44×44（手机顶栏、悬浮控件、面板收起后的展开按钮；通常配合 variant="glass"）
 * 手机上用一层透明的扩展区域把点击范围补到 44×44（§2.7），视觉尺寸不变。
 * 聚焦环用全局的 :focus-visible（2px --focus，外偏移 2px）。
 *
 * 可以作为 Base UI 触发器的 render 目标：<DropdownMenuTrigger render={<IconButton label=… />}>…</DropdownMenuTrigger>
 */
export const iconButtonVariants = cva(
  [
    "relative inline-grid shrink-0 select-none place-items-center rounded-full text-ink-2",
    "transition-colors duration-200 ease-ra",
    "disabled:pointer-events-none disabled:opacity-40",
    "aria-disabled:pointer-events-none aria-disabled:opacity-40",
    // 图标尺寸随按钮尺寸（低优先级：图标自己带 size-* 时以图标为准）
    "[:where(&)_svg]:shrink-0",
    "max-md:after:absolute max-md:after:content-['']",
  ],
  {
    variants: {
      variant: {
        ghost: "hover:bg-surface-2 data-popup-open:bg-surface-2",
        glass: "glass text-ink shadow-(--shadow-panel) hover:bg-surface data-popup-open:bg-surface",
        tint: "bg-brand-tint text-brand-text hover:bg-brand-tint-hover",
      },
      size: {
        sm: "size-7 max-md:after:-inset-2 [:where(&)_svg]:size-4",
        md: "size-8 max-md:size-10 max-md:after:-inset-0.5 [:where(&)_svg]:size-[18px]",
        control: "size-9 max-md:after:-inset-1 [:where(&)_svg]:size-[18px]",
        float: "size-11 [:where(&)_svg]:size-5",
      },
    },
    defaultVariants: { variant: "ghost", size: "md" },
  },
)

export type IconButtonProps = Omit<HTMLMotionProps<"button">, "children" | "aria-label"> &
  VariantProps<typeof iconButtonVariants> & {
    /** 无障碍名称（aria-label），必须来自语言文件 */
    label: string
    /** 图标。作为 Base UI 触发器的 render 目标时可以省略，由触发器的 children 提供 */
    children?: ReactNode
  }

export function IconButton({
  className,
  variant,
  size,
  label,
  children,
  disabled,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <motion.button
      type={type}
      aria-label={label}
      className={cn(iconButtonVariants({ variant, size }), className)}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={spring.snappy}
      {...props}
    >
      {children}
    </motion.button>
  )
}
