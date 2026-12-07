import { createUndoManager } from "@route-atlas/core"
import { useCallback, useEffect, useEffectEvent, useRef, useSyncExternalStore } from "react"
import type * as Y from "yjs"
import { useTripUi } from "./uiStore"

/**
 * 撤销 / 重做（PLAN.md §5.3）：每个文档一个 Y.UndoManager（core 的 createUndoManager：
 * 追踪 days 与 stops，只追踪 LOCAL_ORIGIN，captureTimeout 500ms）。
 *
 * 管理器按文档缓存，工具栏按钮、快捷键、删除提示里的"撤销"拿到的都是同一个实例；
 * 它监听文档的 destroy 并随之销毁，缓存跟着文档被回收（WeakMap）。
 */
const managers = new WeakMap<Y.Doc, Y.UndoManager>()

export function getUndoManager(doc: Y.Doc): Y.UndoManager {
  let manager = managers.get(doc)
  if (!manager) {
    manager = createUndoManager(doc)
    managers.set(doc, manager)
  }
  return manager
}

/** 撤销栈 / 重做栈变化的事件（新一步、弹出、合并进上一步、清空） */
export const UNDO_STACK_EVENTS = [
  "stack-item-added",
  "stack-item-popped",
  "stack-item-updated",
  "stack-cleared",
] as const

export interface UndoRedo {
  canUndo: boolean
  canRedo: boolean
  undo: () => void
  redo: () => void
}

export interface UseUndoRedoOptions {
  /** 是否注册全局快捷键（默认是）。同一页面只能有一处注册 */
  shortcuts?: boolean
  readOnly?: boolean
}

/**
 * canUndo / canRedo 随撤销栈实时变化；undo / redo 引用稳定。
 * 默认注册全局快捷键：Ctrl/⌘+Z 撤销，Ctrl/⌘+Shift+Z 与 Ctrl+Y 重做（见 undoShortcutOf）。
 */
export function useUndoRedo(
  doc: Y.Doc,
  { shortcuts = true, readOnly = false }: UseUndoRedoOptions = {},
): UndoRedo {
  const manager = getUndoManager(doc)
  const canWrite = useRef(!readOnly)
  canWrite.current = !readOnly

  const subscribe = useCallback(
    (onChange: () => void) => {
      for (const name of UNDO_STACK_EVENTS) manager.on(name, onChange)
      return () => {
        for (const name of UNDO_STACK_EVENTS) manager.off(name, onChange)
      }
    },
    [manager],
  )
  // 两个布尔值压成一个数字：原始值，没变化时 useSyncExternalStore 不会重渲染
  const flags = useSyncExternalStore(
    subscribe,
    () => (manager.canUndo() ? 1 : 0) | (manager.canRedo() ? 2 : 0),
  )

  const undo = useCallback(() => {
    if (canWrite.current && !doc.isDestroyed) manager.undo()
  }, [manager, doc])
  const redo = useCallback(() => {
    if (canWrite.current && !doc.isDestroyed) manager.redo()
  }, [manager, doc])

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const action = undoShortcutOf(event)
    if (!action || !shouldHandleShortcut(event)) return
    event.preventDefault()
    if (action === "undo") undo()
    else redo()
  })

  useEffect(() => {
    if (!shortcuts || readOnly) return
    const listener = (event: KeyboardEvent) => onKeyDown(event)
    window.addEventListener("keydown", listener)
    return () => window.removeEventListener("keydown", listener)
  }, [shortcuts, readOnly])

  return {
    canUndo: !readOnly && (flags & 1) !== 0,
    canRedo: !readOnly && (flags & 2) !== 0,
    undo,
    redo,
  }
}

type ShortcutEvent = Pick<
  KeyboardEvent,
  | "key"
  | "code"
  | "ctrlKey"
  | "metaKey"
  | "shiftKey"
  | "altKey"
  | "isComposing"
  | "defaultPrevented"
>

/**
 * 按键 → 撤销 / 重做：Ctrl/⌘+Z 撤销；Ctrl/⌘+Shift+Z 重做；Ctrl+Y 重做（Windows 习惯）。
 * 字母优先按 key 判断（AZERTY、Dvorak 等布局按字符），非拉丁布局（key 不是 a–z）退回物理键位 code。
 */
export function undoShortcutOf(event: ShortcutEvent): "undo" | "redo" | null {
  if (event.defaultPrevented || event.isComposing || event.altKey) return null
  if (!event.ctrlKey && !event.metaKey) return null
  const letter = letterOf(event)
  if (letter === "z") return event.shiftKey ? "redo" : "undo"
  if (letter === "y" && event.ctrlKey && !event.metaKey && !event.shiftKey) return "redo"
  return null
}

function letterOf(event: ShortcutEvent): string {
  const key = event.key.length === 1 ? event.key.toLowerCase() : ""
  if (key >= "a" && key <= "z") return key
  return event.code.startsWith("Key") ? event.code.slice(3).toLowerCase() : key
}

/**
 * 这些时候不接管快捷键：
 * - 焦点在输入框、文本框、下拉框或可编辑区域里：交给浏览器做文字的撤销；
 * - 焦点在对话框里：对话框背后的行程不应该在它打开时变化（例如删除一天的确认框）；
 * - 正在拖拽：撤销会让拖拽中的列表与文档对不上。
 */
function shouldHandleShortcut(event: KeyboardEvent): boolean {
  if (useTripUi.getState().dragPreview !== null) return false
  const target = event.target
  if (!(target instanceof HTMLElement)) return true
  if (target.isContentEditable) return false
  return target.closest('input, textarea, select, [role="dialog"], [role="alertdialog"]') === null
}
