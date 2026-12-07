import { type ReactNode, type Ref, type UIEvent, useRef } from "react"
import { cn } from "@/lib/utils"

export interface PanelScrollAreaProps {
  ref?: Ref<HTMLDivElement>
  children?: ReactNode
  className?: string
  /** 滚动位置跨过顶部时回调（true = 已离开顶部），用来显示顶栏下的渐隐阴影 */
  onScrolledChange?: (scrolled: boolean) => void
}

/**
 * 面板 / 抽屉里的滚动列表（DESIGN.md §3.1 的"列表（滚动）"）。只负责滚动，不加内边距：
 * 行程列表（ItineraryList）自带样张 .list 的内边距（上 4、左右 8、下 8），放别的内容时自己加。
 * 滚动条隐藏，滚动的提示交给顶栏的渐隐阴影。
 */
export function PanelScrollArea({
  ref,
  children,
  className,
  onScrolledChange,
}: PanelScrollAreaProps) {
  const scrolledRef = useRef(false)

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const next = event.currentTarget.scrollTop > 0
    if (next === scrolledRef.current) return
    scrolledRef.current = next
    onScrolledChange?.(next)
  }

  return (
    <div
      ref={ref}
      data-testid="panel-scroll"
      onScroll={handleScroll}
      className={cn(
        "relative min-h-0 flex-1 overflow-y-auto overscroll-contain",
        "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      {children}
    </div>
  )
}

/**
 * 列表滚动后，顶栏（或手机抽屉的摘要行）底部出现的 8px 向下渐隐阴影（DESIGN.md §4.3）。
 * 放在 position: relative 的顶栏里，贴着它的下边缘向下画。
 * 颜色取 --scrim：白天约 9% 的冷调墨色；黑夜约 34% 的黑（按 §2.7 的 ×2.2 只有 20%，
 * 在深色面板上几乎看不出来，所以再加深一档）。
 */
export function ScrollFade({ visible }: { visible: boolean }) {
  return (
    <span
      aria-hidden="true"
      data-testid="scroll-fade"
      data-visible={visible || undefined}
      className={cn(
        "pointer-events-none absolute inset-x-0 top-full h-2 bg-linear-to-b from-scrim/25 to-transparent dark:from-scrim/60",
        "opacity-0 transition-opacity duration-200 ease-ra",
        visible && "opacity-100",
      )}
    />
  )
}

/**
 * 面板顶栏背后的一层淡光晕：--wash，高 120px，向下自然消失（DESIGN.md §3.1）。
 * 放在面板的最底层（面板需要 position: relative），顶栏和列表都画在它上面。
 */
export function PanelWash() {
  return (
    <div
      aria-hidden="true"
      className="wash pointer-events-none absolute inset-x-0 top-0 h-[120px] [mask-image:linear-gradient(var(--ink),transparent)]"
    />
  )
}
