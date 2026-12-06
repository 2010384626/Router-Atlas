import { createContext, useContext } from "react"

/**
 * EditorShell 提供给面板内部组件（主要是 PanelHeader）的状态。
 * 顶栏是通过插槽传进来的，拿不到滚动区域的状态，所以经由 context 传递。
 */
export interface PanelContextValue {
  /** 列表已经离开顶部：顶栏底部显示渐隐阴影（DESIGN.md §4.3） */
  scrolled: boolean
  /** 收起面板；不在 EditorShell 里（例如 /dev/kit 单独展示）时为 undefined */
  collapse?: () => void
}

export const PanelContext = createContext<PanelContextValue>({ scrolled: false })

export function usePanelContext() {
  return useContext(PanelContext)
}
