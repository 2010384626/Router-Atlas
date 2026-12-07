import { CircleCheck } from "lucide-react"
import type { CSSProperties, ReactNode } from "react"
import { useSyncExternalStore } from "react"
import { useTranslation } from "react-i18next"
import { Toaster as SonnerToaster, toast } from "sonner"
import { useTheme } from "@/lib/theme"
import { cn } from "@/lib/utils"
import { AuroraWandIcon } from "./aurora-icon"
import { useMultiline } from "./use-multiline"

/**
 * Toast（sonner，DESIGN.md §4.8）。
 * - 外观：白天 --ink 底白字；黑夜 --surface-2 底、--ink 字、1px --line-strong（令牌 --toast-*）。
 *   单行胶囊、多行 --r-md；内边距 10 16；label 字号；--shadow-pop。左侧可带 16px 图标。
 * - 位置：桌面底部居中；手机（< 768）跟随抽屉的实时高度，并避开顶部安全区。
 * - 时长：普通 3 秒；带"撤销"的 8 秒，撤销是右侧的文字按钮（--toast-action 色）。
 * - 播报：sonner 的容器自带 aria-live="polite"。
 *
 * 业务代码只用 notify.*，不直接调 sonner。
 */

const DURATION = { plain: 3000, undo: 8000 } as const
/** Follow the live drawer without React renders. Clamp tall toasts below the top safe area. */
const MOBILE_BOTTOM =
  "min(calc(var(--ra-drawer-height, env(safe-area-inset-bottom, 0px)) + 16px), calc(100dvh - env(safe-area-inset-top, 0px) - 12px - var(--front-toast-height, 80px)))"
const MOBILE_QUERY = "(max-width: 767.98px)"

function subscribeMobile(onChange: () => void) {
  const query = window.matchMedia(MOBILE_QUERY)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

function useIsMobile() {
  return useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  )
}

export function Toaster() {
  const { t } = useTranslation()
  const theme = useTheme()
  const isMobile = useIsMobile()
  return (
    <SonnerToaster
      theme={theme}
      position="bottom-center"
      // sonner 自己的手机断点是 600px；我们的手机布局到 768px，所以按自己的断点给偏移
      offset={{ bottom: isMobile ? MOBILE_BOTTOM : 24, left: 16, right: 16 }}
      mobileOffset={{ bottom: MOBILE_BOTTOM, left: 16, right: 16 }}
      gap={8}
      visibleToasts={3}
      containerAriaLabel={t("a11y.notifications")}
      style={
        {
          "--width": "min(560px, calc(100vw - 32px))",
          zIndex: "var(--z-toast)",
        } as CSSProperties
      }
      toastOptions={{
        unstyled: true,
        // sonner 的 <li>：只负责定位与进出场。宽度随内容、水平居中；进出场换成 §2.8 的时长与缓动。
        className: cn(
          "group/toast left-0 right-0 mx-auto w-fit max-w-full",
          "duration-200! ease-ra! data-[removed=true]:duration-120! focus-visible:shadow-none!",
        ),
      }}
    />
  )
}

export interface ToastViewProps {
  text: ReactNode
  /** 左侧 16px 图标 */
  icon?: ReactNode
  /** 提供时显示右侧的"撤销"文字按钮 */
  onUndo?: () => void
  className?: string
  /** 根元素的 data-testid，默认 "toast"；撤销按钮为 `${testId}-undo` */
  testId?: string
}

/** Toast 的外观本身。notify 通过 sonner 渲染它；/dev/kit 也直接用它做静态样张 */
export function ToastView({ text, icon, onUndo, className, testId = "toast" }: ToastViewProps) {
  const { t } = useTranslation()
  // 单行：18 行高 + 20 内边距 + 2 描边 = 40
  const [ref, multiline] = useMultiline<HTMLDivElement>(44)
  return (
    <div
      ref={ref}
      data-testid={testId}
      className={cn(
        "mx-auto flex w-fit max-w-full items-center gap-2 border border-toast-line bg-toast px-4 py-2.5",
        "font-sans text-label text-toast-fg shadow-(--shadow-pop)",
        "group-focus-visible/toast:outline-2 group-focus-visible/toast:outline-offset-2 group-focus-visible/toast:outline-focus",
        multiline ? "rounded-md" : "rounded-full",
        className,
      )}
    >
      {icon != null && (
        <span className="grid size-4 shrink-0 place-items-center [&_svg]:size-4" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="min-w-0">{text}</span>
      {onUndo && (
        <button
          type="button"
          data-testid={`${testId}-undo`}
          onClick={onUndo}
          className={cn(
            "relative ms-2 shrink-0 whitespace-nowrap rounded-full font-semibold text-toast-action",
            "transition-opacity duration-200 ease-ra hover:opacity-80",
            "max-md:after:absolute max-md:after:-inset-3 max-md:after:content-['']",
          )}
        >
          {t("common.undo")}
        </button>
      )}
    </div>
  )
}

function show(
  text: ReactNode,
  options: { icon?: ReactNode; onUndo?: () => void; duration: number },
): string | number {
  return toast.custom(
    (id) => (
      <ToastView
        text={text}
        icon={options.icon}
        onUndo={
          options.onUndo
            ? () => {
                options.onUndo?.()
                toast.dismiss(id)
              }
            : undefined
        }
      />
    ),
    { duration: options.duration },
  )
}

/** 全站统一的 Toast 调用。文案由调用方用 t() 取好再传入。返回 toast id（一般用不到）。 */
export const notify = {
  /** 普通提示，3 秒 */
  message(text: string, opts?: { icon?: ReactNode }) {
    return show(text, { icon: opts?.icon, duration: DURATION.plain })
  },
  /** 成功提示：左侧 --success 色对勾，3 秒 */
  success(text: string) {
    return show(text, {
      icon: <CircleCheck className="text-success" />,
      duration: DURATION.plain,
    })
  },
  /** 带"撤销"的提示，8 秒 */
  undo(text: string, onUndo: () => void, opts?: { icon?: ReactNode }) {
    return show(text, { icon: opts?.icon, onUndo, duration: DURATION.undo })
  },
  /** 智能排序成功：极光渐变魔棒 + 撤销，8 秒 */
  optimized(text: ReactNode, onUndo: () => void) {
    return show(text, { icon: <AuroraWandIcon />, onUndo, duration: DURATION.undo })
  },
  /** 关闭某个（或全部）Toast */
  dismiss(id?: string | number) {
    toast.dismiss(id)
  },
}
