import { cva, type VariantProps } from "class-variance-authority"
import { LoaderCircle } from "lucide-react"
import { type HTMLMotionProps, motion } from "motion/react"
import type { ReactNode } from "react"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * 按钮（DESIGN.md §4.8）。全部胶囊形；按下缩放到 0.97（spring.snappy）；
 * 禁用：透明度 0.4、不响应、去掉阴影；加载：文字换成 14px 转圈图标，宽度不变。
 * 手机上高度不小于 44px（§2.7 点击区域）。聚焦环用全局的 :focus-visible（2px --focus，外偏移 2px）。
 * 悬停只变底色（§2.8）。
 *
 * 可以作为 Base UI 触发器的 render 目标：<DialogTrigger render={<Button variant="primary" />}>…</DialogTrigger>
 */
export const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full",
    "text-label font-semibold transition-colors duration-200 ease-ra",
    // 图标默认 14px（低优先级：图标自己带 size-* 时以图标为准）
    "[:where(&)_svg]:size-3.5 [:where(&)_svg]:shrink-0",
    "disabled:pointer-events-none disabled:opacity-40 disabled:shadow-none",
    "aria-disabled:pointer-events-none aria-disabled:opacity-40 aria-disabled:shadow-none",
  ],
  {
    variants: {
      variant: {
        /** 每个视图最多一个 */
        primary: "bg-brand text-on-brand shadow-(--shadow-brand) hover:bg-brand-hover",
        /** 次重要的正向动作："添加一天"、搜索结果的 "+" */
        tint: "bg-brand-tint text-brand-text hover:bg-brand-tint-hover",
        /** 取消、次要操作 */
        secondary:
          "border border-line-strong bg-surface text-ink hover:bg-surface-2 data-popup-open:bg-surface-2",
        /** 面板内的操作、菜单触发 */
        text: "text-ink-2 hover:bg-surface-2 data-popup-open:bg-surface-2",
        /** 删除、重置。白天实底白字，黑夜描边 + 危险色文字（令牌自动切换） */
        danger:
          "border border-danger bg-danger-solid text-danger-solid-fg hover:bg-danger-solid/90 dark:hover:bg-danger/10",
        /** 文字型危险按钮：两套主题都用 --danger 文字 */
        "danger-text": "text-danger hover:bg-surface-2",
      },
      size: {
        sm: "h-8 px-3 max-md:h-11",
        md: "h-9 px-4 max-md:h-11",
        lg: "h-12 px-6 [:where(&)_svg]:size-4",
      },
    },
    defaultVariants: { variant: "secondary", size: "md" },
  },
)

export type ButtonProps = Omit<HTMLMotionProps<"button">, "children"> &
  VariantProps<typeof buttonVariants> & {
    children?: ReactNode
    /** 加载中：显示转圈图标，保持宽度，并禁用点击 */
    loading?: boolean
  }

export function Button({
  className,
  variant,
  size,
  loading = false,
  disabled,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading
  return (
    <motion.button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      whileTap={isDisabled ? undefined : { scale: 0.97 }}
      transition={spring.snappy}
      {...props}
    >
      <span className={cn("inline-flex items-center gap-1.5", loading && "invisible")}>
        {children}
      </span>
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <LoaderCircle className="size-3.5 animate-spin motion-reduce:animate-none" />
        </span>
      )}
    </motion.button>
  )
}
