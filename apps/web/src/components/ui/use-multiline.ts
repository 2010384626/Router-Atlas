import { type RefCallback, useCallback, useRef, useState } from "react"

/**
 * 判断一个胶囊形元素是否折成了多行：高度超过单行高度时返回 true。
 * 用于 Toast 与提示气泡"单行胶囊、多行 --r-md"的规则（DESIGN.md §4.8）。
 * 用 offsetHeight（不受缩放动画影响），并随尺寸变化更新。
 */
export function useMultiline<T extends HTMLElement>(
  singleLineMaxHeight: number,
): [RefCallback<T>, boolean] {
  const [multiline, setMultiline] = useState(false)
  const observerRef = useRef<ResizeObserver | null>(null)

  const ref = useCallback<RefCallback<T>>(
    (node) => {
      observerRef.current?.disconnect()
      observerRef.current = null
      if (!node) return
      const check = () => setMultiline(node.offsetHeight > singleLineMaxHeight)
      check()
      if (typeof ResizeObserver !== "undefined") {
        const observer = new ResizeObserver(check)
        observer.observe(node)
        observerRef.current = observer
      }
    },
    [singleLineMaxHeight],
  )

  return [ref, multiline]
}
