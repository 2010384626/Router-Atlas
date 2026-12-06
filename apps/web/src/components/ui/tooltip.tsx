import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip"
import { createContext, type ReactElement, type ReactNode, useContext } from "react"
import { cn } from "@/lib/utils"
import { usePopupLayerClass } from "./popup-layer"
import { useMultiline } from "./use-multiline"

/**
 * 提示（DESIGN.md §4.7：桌面端悬停 400ms 后显示）。外观与 Toast 同一套"墨色小胶囊"：
 * 白天 --ink 底白字；黑夜 --surface-2 底 + 1px --line-strong（令牌 --toast-*）。
 * caption 字号 500，内边距 4 10；单行时胶囊形，折成多行时 --r-md。
 * 触控设备上 Base UI 不显示提示，所以提示里只放补充说明，触发元素自己要有 aria-label。
 * 禁用的按钮收不到指针事件（Button 禁用时 pointer-events: none），要给它加提示时，用一个 span 包住按钮
 * 作为触发元素：<Tooltip content=…><span className="inline-flex" tabIndex={0}><Button disabled …/></span></Tooltip>
 */

const DEFAULT_DELAY = 400
const TooltipDelayContext = createContext<number>(DEFAULT_DELAY)

export function TooltipProvider({
  delay = DEFAULT_DELAY,
  children,
}: {
  delay?: number
  children: ReactNode
}) {
  return (
    <TooltipDelayContext.Provider value={delay}>
      <BaseTooltip.Provider delay={delay}>{children}</BaseTooltip.Provider>
    </TooltipDelayContext.Provider>
  )
}

/** 提示气泡的样式（/dev/kit 的静态样张也用它） */
export const tooltipStyles = {
  popup: cn(
    "max-w-[min(320px,calc(100vw-16px))] border border-toast-line bg-toast px-2.5 py-1 font-sans text-caption font-medium text-toast-fg shadow-(--shadow-pop)",
    "origin-(--transform-origin) transition-[opacity,scale] duration-200 ease-ra",
    "data-ending-style:duration-120 data-starting-style:opacity-0 data-ending-style:opacity-0",
    "motion-safe:data-starting-style:scale-[0.98] motion-safe:data-ending-style:scale-[0.98]",
    "data-instant:transition-none",
  ),
}

export interface TooltipProps {
  content: ReactNode
  /** 悬停多久后出现（毫秒），默认 400 */
  delay?: number
  side?: "top" | "bottom" | "left" | "right"
  sideOffset?: number
  /** 不显示提示（例如移动端或没有内容时） */
  disabled?: boolean
  /** 触发元素：按钮、头像等。会经 Base UI 的 render 合并属性，组件需要把 props 和 ref 透传到 DOM */
  children: ReactElement
}

export function Tooltip({
  content,
  delay,
  side = "top",
  sideOffset = 8,
  disabled,
  children,
}: TooltipProps) {
  const providerDelay = useContext(TooltipDelayContext)
  const layerClass = usePopupLayerClass()
  return (
    <BaseTooltip.Root disabled={disabled}>
      <BaseTooltip.Trigger delay={delay ?? providerDelay} render={children} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner
          side={side}
          sideOffset={sideOffset}
          collisionPadding={8}
          className={layerClass}
        >
          <TooltipPopup>{content}</TooltipPopup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  )
}

function TooltipPopup({ children }: { children: ReactNode }) {
  const [ref, multiline] = useMultiline<HTMLDivElement>(28)
  return (
    <BaseTooltip.Popup
      ref={ref}
      data-testid="tooltip"
      className={cn(tooltipStyles.popup, multiline ? "rounded-md" : "rounded-full")}
    >
      {children}
    </BaseTooltip.Popup>
  )
}
