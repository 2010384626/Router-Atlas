import { Menu } from "@base-ui/react/menu"
import { Check, ChevronRight } from "lucide-react"
import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/lib/utils"
import { usePopupLayerClass } from "./popup-layer"
import { popupMotion, popupSurface } from "./popup-styles"

/**
 * 下拉菜单（Base UI Menu，DESIGN.md §4.3 / §4.4 的"更多"菜单）。
 * 弹层：--surface 底、--r-md、--shadow-pop（黑夜 +1px 描边）、内边距 4、最小宽 180；
 * 菜单项：--r-sm 圆角、label 字号、高亮底色 --surface-2；手机上每项高 44。
 *
 * 用法：
 *   <DropdownMenu>
 *     <DropdownMenuTrigger render={<IconButton label={t("a11y.moreActions")} />}>
 *       <Ellipsis />
 *     </DropdownMenuTrigger>
 *     <DropdownMenuContent align="end">
 *       <DropdownMenuItem icon={<Pencil />}>…</DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenu>
 */

export const DropdownMenu = Menu.Root

/** 触发按钮。通常配合 render 使用：render={<IconButton label=… />} */
export const DropdownMenuTrigger = Menu.Trigger

export const DropdownMenuGroup = Menu.Group

export const DropdownMenuSub = Menu.SubmenuRoot

/** 菜单与子菜单共用的样式（/dev/kit 的静态样张也用它们） */
export const dropdownMenuStyles = {
  popup: cn(
    popupSurface,
    popupMotion,
    "min-w-[180px] max-w-(--available-width) overflow-y-auto overscroll-contain p-1",
    "max-h-(--available-height)",
  ),
  item: cn(
    "relative flex min-h-9 w-full cursor-default select-none items-center gap-2 whitespace-nowrap rounded-sm px-3",
    "text-label text-ink max-md:min-h-11 data-highlighted:bg-surface-2",
    // 键盘移动高亮时，除了底色再给一圈内描边的焦点环（全局 :focus-visible，向内偏移 2px）
    "focus-visible:-outline-offset-2",
    "data-disabled:pointer-events-none data-disabled:opacity-40",
  ),
  /** 菜单项左侧图标 */
  icon: "grid size-4 shrink-0 place-items-center text-ink-2 [&_svg]:size-4",
  danger: "text-danger [&_[data-slot=icon]]:text-danger",
  separator: "mx-2 my-1 h-px bg-line",
  label: "px-3 pt-2 pb-1 text-caption text-ink-3",
}

type Side = "top" | "bottom" | "left" | "right"
type Align = "start" | "center" | "end"

export type DropdownMenuContentProps = Omit<ComponentProps<typeof Menu.Popup>, "className"> & {
  align?: Align
  side?: Side
  /** 与触发按钮的距离（px），默认 8 */
  sideOffset?: number
  alignOffset?: number
  className?: string
  children?: ReactNode
}

export function DropdownMenuContent({
  align = "start",
  side = "bottom",
  sideOffset = 8,
  alignOffset = 0,
  className,
  children,
  ...props
}: DropdownMenuContentProps) {
  const layerClass = usePopupLayerClass()
  return (
    <Menu.Portal>
      <Menu.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={8}
        className={cn(layerClass, "outline-none")}
      >
        <Menu.Popup
          data-testid="dropdown-menu-content"
          className={cn(dropdownMenuStyles.popup, className)}
          {...props}
        >
          {children}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  )
}

export type DropdownMenuItemProps = Omit<ComponentProps<typeof Menu.Item>, "className"> & {
  /** 左侧 16px 图标（lucide） */
  icon?: ReactNode
  variant?: "default" | "danger"
  className?: string
}

export function DropdownMenuItem({
  icon,
  variant = "default",
  className,
  children,
  ...props
}: DropdownMenuItemProps) {
  return (
    <Menu.Item
      data-testid="dropdown-menu-item"
      className={cn(
        dropdownMenuStyles.item,
        variant === "danger" && dropdownMenuStyles.danger,
        className,
      )}
      {...props}
    >
      {icon != null && (
        <span data-slot="icon" className={dropdownMenuStyles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="flex-1">{children}</span>
    </Menu.Item>
  )
}

export function DropdownMenuSeparator({
  className,
  ...props
}: Omit<ComponentProps<typeof Menu.Separator>, "className"> & { className?: string }) {
  return <Menu.Separator className={cn(dropdownMenuStyles.separator, className)} {...props} />
}

export function DropdownMenuLabel({
  className,
  ...props
}: Omit<ComponentProps<typeof Menu.GroupLabel>, "className"> & { className?: string }) {
  return <Menu.GroupLabel className={cn(dropdownMenuStyles.label, className)} {...props} />
}

export type DropdownMenuSubTriggerProps = Omit<
  ComponentProps<typeof Menu.SubmenuTrigger>,
  "className"
> & {
  icon?: ReactNode
  className?: string
}

export function DropdownMenuSubTrigger({
  icon,
  className,
  children,
  ...props
}: DropdownMenuSubTriggerProps) {
  return (
    <Menu.SubmenuTrigger
      data-testid="dropdown-menu-sub-trigger"
      className={cn(dropdownMenuStyles.item, "data-popup-open:bg-surface-2", className)}
      {...props}
    >
      {icon != null && (
        <span data-slot="icon" className={dropdownMenuStyles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="flex-1">{children}</span>
      <ChevronRight className="-me-1 size-4 shrink-0 text-ink-3" aria-hidden="true" />
    </Menu.SubmenuTrigger>
  )
}

export type DropdownMenuSubContentProps = Omit<ComponentProps<typeof Menu.Popup>, "className"> & {
  className?: string
  children?: ReactNode
}

export function DropdownMenuSubContent({
  className,
  children,
  ...props
}: DropdownMenuSubContentProps) {
  const layerClass = usePopupLayerClass()
  return (
    <Menu.Portal>
      <Menu.Positioner
        side="inline-end"
        align="start"
        sideOffset={4}
        alignOffset={-4}
        collisionPadding={8}
        className={cn(layerClass, "outline-none")}
      >
        <Menu.Popup
          data-testid="dropdown-menu-sub-content"
          className={cn(dropdownMenuStyles.popup, className)}
          {...props}
        >
          {children}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  )
}

export const DropdownMenuRadioGroup = Menu.RadioGroup

export type DropdownMenuRadioItemProps = Omit<
  ComponentProps<typeof Menu.RadioItem>,
  "className"
> & {
  icon?: ReactNode
  className?: string
}

/** 单选菜单项：选中项右侧是 --brand-text 色的对勾 */
export function DropdownMenuRadioItem({
  icon,
  className,
  children,
  ...props
}: DropdownMenuRadioItemProps) {
  return (
    <Menu.RadioItem
      data-testid="dropdown-menu-radio-item"
      className={cn(dropdownMenuStyles.item, className)}
      {...props}
    >
      {icon != null && (
        <span data-slot="icon" className={dropdownMenuStyles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="flex-1">{children}</span>
      <span className="ms-2 grid size-4 shrink-0 place-items-center" aria-hidden="true">
        <Menu.RadioItemIndicator className="text-brand-text">
          <Check className="size-4" strokeWidth={2.5} />
        </Menu.RadioItemIndicator>
      </span>
    </Menu.RadioItem>
  )
}
