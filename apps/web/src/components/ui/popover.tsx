import { Popover as BasePopover } from "@base-ui/react/popover"
import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/lib/utils"
import { usePopupLayerClass } from "./popup-layer"
import { popupMotion, popupSurface } from "./popup-styles"

/**
 * Popover（Base UI Popover）：--surface 底、--r-md、--shadow-pop（黑夜 +1px 描边）、z-popover。
 * 默认内边距 12，用 className 覆盖（例如 NavChooser 用 p-2、二维码浮层用 rounded-lg）。
 * arrow：带一个指向触发点的小三角（地图点选弹层用，DESIGN §4.5）。
 */
export const Popover = BasePopover.Root

/** 触发按钮。通常配合 render 使用：render={<Button … />} */
export const PopoverTrigger = BasePopover.Trigger

export const PopoverClose = BasePopover.Close

export function PopoverTitle({
  className,
  ...props
}: Omit<ComponentProps<typeof BasePopover.Title>, "className"> & { className?: string }) {
  return <BasePopover.Title className={cn("text-heading text-ink", className)} {...props} />
}

export function PopoverDescription({
  className,
  ...props
}: Omit<ComponentProps<typeof BasePopover.Description>, "className"> & { className?: string }) {
  return <BasePopover.Description className={cn("text-caption text-ink-2", className)} {...props} />
}

/** Popover 弹层与小三角的样式（/dev/kit 的静态样张也用它们） */
export const popoverStyles = {
  popup: cn(popupSurface, popupMotion, "max-w-(--available-width) p-3"),
  arrow: cn(
    "relative block h-1.5 w-3 overflow-clip",
    "data-[side=bottom]:-top-1.5 data-[side=top]:-bottom-1.5 data-[side=top]:rotate-180",
    "data-[side=left]:right-[-9px] data-[side=left]:rotate-90",
    "data-[side=right]:left-[-9px] data-[side=right]:-rotate-90",
    "before:absolute before:bottom-0 before:left-1/2 before:size-[calc(6px*sqrt(2))] before:content-['']",
    "before:border before:border-float-line before:bg-surface",
    "before:[transform:translate(-50%,50%)_rotate(45deg)]",
  ),
}

type Side = "top" | "bottom" | "left" | "right"
type Align = "start" | "center" | "end"

export type PopoverContentProps = Omit<ComponentProps<typeof BasePopover.Popup>, "className"> & {
  side?: Side
  align?: Align
  /** 与触发元素的距离（px），默认 8 */
  sideOffset?: number
  alignOffset?: number
  /** Controlled popups may be anchored to a button outside their Root. */
  anchor?: ComponentProps<typeof BasePopover.Positioner>["anchor"]
  /** 显示指向触发点的小三角 */
  arrow?: boolean
  className?: string
  children?: ReactNode
}

export function PopoverContent({
  side = "bottom",
  align = "center",
  sideOffset = 8,
  alignOffset = 0,
  anchor,
  arrow = false,
  className,
  children,
  ...props
}: PopoverContentProps) {
  const layerClass = usePopupLayerClass()
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner
        anchor={anchor}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={8}
        className={layerClass}
      >
        <BasePopover.Popup
          data-testid="popover-content"
          className={cn(popoverStyles.popup, className)}
          {...props}
        >
          {arrow && <BasePopover.Arrow className={popoverStyles.arrow} />}
          {children}
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
}
