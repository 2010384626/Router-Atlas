import { Drawer as BaseDrawer } from "@base-ui/react/drawer"
import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * 底部抽屉（Base UI Drawer，DESIGN.md §3.3 / §5.5）。
 * M1：基础的底部面板——实色 --surface、顶部 --r-lg 圆角、可下滑关闭、避开底部安全区。
 * Base UI Drawer 原生支持多个吸附点：M8 给 <Drawer snapPoints={["120px", 0.52, …]}> 即可，
 * 这里的位移已经叠加了 --drawer-snap-point-offset。
 */
export const Drawer = BaseDrawer.Root

/** 触发按钮。通常配合 render 使用：render={<Button … />} */
export const DrawerTrigger = BaseDrawer.Trigger

export const DrawerClose = BaseDrawer.Close

export type DrawerContentProps = Omit<ComponentProps<typeof BaseDrawer.Popup>, "className"> & {
  /** 显示 --scrim 遮罩，默认显示（编辑器里常驻的非模态抽屉传 false） */
  backdrop?: boolean
  className?: string
  children?: ReactNode
}

export function DrawerContent({
  backdrop = true,
  className,
  children,
  ...props
}: DrawerContentProps) {
  return (
    <BaseDrawer.Portal>
      {backdrop && (
        <BaseDrawer.Backdrop
          data-testid="drawer-backdrop"
          className={cn(
            "fixed inset-0 z-(--z-drawer) bg-scrim opacity-[calc(1-var(--drawer-swipe-progress,0))]",
            "transition-opacity duration-320 ease-ra data-swiping:duration-0 data-ending-style:duration-200",
            "data-starting-style:opacity-0 data-ending-style:opacity-0",
          )}
        />
      )}
      <BaseDrawer.Viewport className="fixed inset-0 z-(--z-drawer) flex items-end justify-center">
        <BaseDrawer.Popup
          data-testid="drawer-content"
          className={cn(
            "relative flex max-h-[calc(100dvh-56px)] w-full flex-col overflow-y-auto overscroll-contain md:max-w-[560px]",
            "rounded-t-lg border-x border-t border-float-line bg-surface text-ink shadow-(--shadow-panel) outline-none",
            "pb-[env(safe-area-inset-bottom,0px)]",
            "[transform:translateY(calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)))]",
            "transition-[transform,opacity] duration-320 ease-ra data-swiping:duration-0 data-ending-style:duration-200",
            "motion-safe:data-starting-style:[transform:translateY(100%)] motion-safe:data-ending-style:[transform:translateY(100%)]",
            "motion-reduce:data-starting-style:opacity-0 motion-reduce:data-ending-style:opacity-0",
            className,
          )}
          {...props}
        >
          {children}
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  )
}

/** 抽屉把手：36×4 的 --line-strong 胶囊（上下留出拖动区域） */
export function DrawerHandle({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-testid="drawer-handle"
      aria-hidden="true"
      className={cn("flex shrink-0 justify-center pt-2 pb-1", className)}
      {...props}
    >
      <span className="h-1 w-9 rounded-full bg-line-strong" />
    </div>
  )
}

export function DrawerTitle({
  className,
  ...props
}: Omit<ComponentProps<typeof BaseDrawer.Title>, "className"> & { className?: string }) {
  return <BaseDrawer.Title className={cn("text-title text-ink", className)} {...props} />
}

export function DrawerDescription({
  className,
  ...props
}: Omit<ComponentProps<typeof BaseDrawer.Description>, "className"> & { className?: string }) {
  return <BaseDrawer.Description className={cn("text-body text-ink-2", className)} {...props} />
}
