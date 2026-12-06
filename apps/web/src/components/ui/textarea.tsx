import {
  type ComponentProps,
  type Ref,
  type RefCallback,
  useCallback,
  useLayoutEffect,
  useRef,
} from "react"
import { cn } from "@/lib/utils"

/**
 * 多行输入框（DESIGN.md §4.4 的备注框）：--surface 底、1px --line、--r-sm、内边距 8 10、body 字号；
 * 聚焦时描边变 --brand。自动增高，超过 maxRows 行（默认 6）后在框内滚动。
 */
export type TextareaProps = ComponentProps<"textarea"> & {
  /** 自动增高的上限行数，超过后滚动。默认 6 */
  maxRows?: number
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") ref(value)
  else if (ref) ref.current = value
}

export function Textarea({
  maxRows = 6,
  rows = 1,
  className,
  onInput,
  ref,
  ...props
}: TextareaProps) {
  const innerRef = useRef<HTMLTextAreaElement | null>(null)

  const resize = useCallback(() => {
    const el = innerRef.current
    if (!el) return
    const style = getComputedStyle(el)
    const lineHeight = Number.parseFloat(style.lineHeight) || 22
    const borders =
      Number.parseFloat(style.borderTopWidth) + Number.parseFloat(style.borderBottomWidth)
    const padding = Number.parseFloat(style.paddingTop) + Number.parseFloat(style.paddingBottom)
    const min = lineHeight * Math.max(1, el.rows) + padding + borders
    const max = lineHeight * maxRows + padding + borders
    // 先压到 0 再量内容高度：height: auto 在 flex / grid 里会被拉伸，量不准
    el.style.height = "0px"
    const natural = el.scrollHeight + borders
    el.style.height = `${Math.min(Math.max(natural, min), max)}px`
    el.style.overflowY = natural > max ? "auto" : "hidden"
  }, [maxRows])

  // 受控用法：值变化后重新计算高度
  // biome-ignore lint/correctness/useExhaustiveDependencies: props.value 是触发重算的信号
  useLayoutEffect(() => {
    resize()
  }, [resize, props.value])

  // 宽度变化（换语言、面板伸缩）会改变折行，跟着重算
  useLayoutEffect(() => {
    const el = innerRef.current
    if (!el || typeof ResizeObserver === "undefined") return
    let lastWidth = el.offsetWidth
    const observer = new ResizeObserver(() => {
      if (el.offsetWidth === lastWidth) return
      lastWidth = el.offsetWidth
      resize()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [resize])

  const setRef: RefCallback<HTMLTextAreaElement> = useCallback(
    (node) => {
      innerRef.current = node
      assignRef(ref, node)
    },
    [ref],
  )

  return (
    <textarea
      ref={setRef}
      rows={rows}
      data-testid="textarea"
      onInput={(event) => {
        resize()
        onInput?.(event)
      }}
      className={cn(
        "block w-full min-w-0 resize-none rounded-sm border border-line bg-surface px-2.5 py-2",
        "text-body text-ink placeholder:text-ink-3",
        "transition-colors duration-200 ease-ra",
        "focus-visible:border-brand focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-brand",
        "disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
      {...props}
    />
  )
}
