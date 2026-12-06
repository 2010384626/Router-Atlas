import { Dialog as BaseDialog } from "@base-ui/react/dialog"
import { X } from "lucide-react"
import type { ComponentProps, CSSProperties, ReactNode } from "react"
import { useTranslation } from "react-i18next"
import { cn } from "@/lib/utils"
import { IconButton } from "./icon-button"
import { PopupLayerContext } from "./popup-layer"

/**
 * 对话框（Base UI Dialog，DESIGN.md §3.3 / §4.6 / §9）。
 * 桌面：居中，--surface 底、--r-lg、--shadow-pop，--scrim 遮罩，z-dialog；默认宽 440。
 * 手机（< 768）：从底部升起的面板，只有顶部圆角，底部避开安全区（env(safe-area-inset-bottom)）。
 * 进出场：桌面透明度 + 0.98 缩放（dur.base，退场 dur.fast）；手机从底部滑入（dur.slow）。
 * 减少动态效果时只保留透明度变化。
 */
export const Dialog = BaseDialog.Root

/** 触发按钮。通常配合 render 使用：render={<Button … />} */
export const DialogTrigger = BaseDialog.Trigger

/** 关闭按钮。通常配合 render 使用：render={<Button variant="secondary" … />} */
export const DialogClose = BaseDialog.Close

export type DialogContentProps = Omit<
  ComponentProps<typeof BaseDialog.Popup>,
  "className" | "style"
> & {
  /** 桌面端宽度（px），默认 440；手机上总是通栏 */
  width?: number
  /** 右上角的关闭图标按钮，默认显示 */
  showClose?: boolean
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

export function DialogContent({
  width = 440,
  showClose = true,
  className,
  style,
  children,
  ...props
}: DialogContentProps) {
  const { t } = useTranslation()
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop
        data-testid="dialog-backdrop"
        className={cn(
          "fixed inset-0 z-(--z-dialog) bg-scrim",
          "transition-opacity duration-200 ease-ra data-ending-style:duration-120",
          "data-starting-style:opacity-0 data-ending-style:opacity-0",
        )}
      />
      <BaseDialog.Viewport className="fixed inset-0 z-(--z-dialog) flex items-end justify-center md:items-center md:p-4">
        <BaseDialog.Popup
          data-testid="dialog-content"
          style={{ "--dialog-width": `${width}px`, ...style } as CSSProperties}
          className={cn(
            "relative flex w-full flex-col gap-4 overflow-y-auto overscroll-contain bg-surface text-ink outline-none",
            "shadow-(--shadow-pop)",
            // 手机：底部面板
            "max-h-[calc(100dvh-56px)] rounded-t-lg border-t border-float-line px-4 pt-6 pb-[calc(16px+env(safe-area-inset-bottom,0px))]",
            // 桌面：居中
            "md:max-h-[calc(100dvh-32px)] md:w-[min(var(--dialog-width),100%)] md:rounded-lg md:border md:p-6",
            // 进出场
            "transition-[opacity,scale,translate] duration-200 ease-ra data-ending-style:duration-120",
            "data-starting-style:opacity-0 data-ending-style:opacity-0",
            "motion-safe:md:data-starting-style:scale-[0.98] motion-safe:md:data-ending-style:scale-[0.98]",
            "max-md:duration-320 max-md:data-ending-style:duration-200",
            "motion-safe:max-md:data-starting-style:translate-y-full motion-safe:max-md:data-ending-style:translate-y-full",
            className,
          )}
          {...props}
        >
          {/* 对话框里打开的菜单、Popover、提示要压在对话框之上（popup-layer.ts） */}
          <PopupLayerContext.Provider value="dialog">
            {children}
            {showClose && (
              <BaseDialog.Close
                data-testid="dialog-close"
                render={<IconButton label={t("common.close")} />}
                className="absolute top-5 right-5 max-md:top-4 max-md:right-3"
              >
                <X />
              </BaseDialog.Close>
            )}
          </PopupLayerContext.Provider>
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  )
}

/** 标题区：标题 + 说明。右侧给关闭按钮留出位置 */
export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1 pe-10", className)} {...props} />
}

export function DialogTitle({
  className,
  ...props
}: Omit<ComponentProps<typeof BaseDialog.Title>, "className"> & { className?: string }) {
  return <BaseDialog.Title className={cn("text-title text-ink", className)} {...props} />
}

export function DialogDescription({
  className,
  ...props
}: Omit<ComponentProps<typeof BaseDialog.Description>, "className"> & { className?: string }) {
  return <BaseDialog.Description className={cn("text-body text-ink-2", className)} {...props} />
}

/** 底部按钮区：桌面右对齐；手机上按钮通栏、主按钮在上 */
export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-end gap-2 pt-2",
        "max-md:flex-col-reverse max-md:items-stretch",
        className,
      )}
      {...props}
    />
  )
}
