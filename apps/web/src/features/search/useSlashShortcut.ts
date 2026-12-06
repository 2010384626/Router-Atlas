import { type RefObject, useEffect } from "react"

/**
 * 全局快捷键 "/" 聚焦搜索框（DESIGN.md §4.5）。
 * 页面上可能同时有多个搜索框（/dev/kit；编辑器里桌面与手机两套布局可能都渲染、只显示其一），
 * 所以只挂一个 document 监听，按挂载顺序取第一个可见的输入框。
 */
type SearchShortcutTarget = HTMLInputElement | HTMLButtonElement
const inputs = new Set<SearchShortcutTarget>()

function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.matches("input, textarea, select"))
  )
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key !== "/" || event.defaultPrevented || event.isComposing) return
  if (event.metaKey || event.ctrlKey || event.altKey) return
  if (isTypingTarget(event.target)) return
  // 菜单、对话框打开时不抢焦点
  if (document.activeElement?.closest('[role="menu"], [role="dialog"], [role="alertdialog"]'))
    return
  for (const input of inputs) {
    if (input.getClientRects().length === 0) continue
    event.preventDefault()
    if (input instanceof HTMLInputElement) {
      input.focus()
      input.select()
    } else {
      input.click()
    }
    return
  }
}

export function useSlashShortcut(ref: RefObject<SearchShortcutTarget | null>) {
  useEffect(() => {
    const input = ref.current
    if (!input) return
    if (inputs.size === 0) document.addEventListener("keydown", onKeyDown)
    inputs.add(input)
    return () => {
      inputs.delete(input)
      if (inputs.size === 0) document.removeEventListener("keydown", onKeyDown)
    }
  }, [ref])
}
