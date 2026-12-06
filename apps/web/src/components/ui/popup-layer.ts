import { createContext, useContext } from "react"

/**
 * 弹层所在的层级（DESIGN.md §2.9：popover 40 < dialog 50）。
 * 对话框里打开的菜单、Popover、提示属于对话框这一层，必须压在对话框之上；
 * DialogContent 用 PopupLayerContext 标记它的子树，弹层组件据此换成 dialog + 1。
 * （Base UI 的弹层都 portal 到 body，但 React context 会穿过 portal 传下去。）
 */
export const PopupLayerContext = createContext<"base" | "dialog">("base")

/** 弹层定位容器的 z-index 工具类 */
export function usePopupLayerClass() {
  return useContext(PopupLayerContext) === "dialog"
    ? "z-[calc(var(--z-dialog)+1)]"
    : "z-(--z-popover)"
}
