import { useSyncExternalStore } from "react"

/**
 * 编辑器的三种摆法（DESIGN.md §3）：桌面 ≥ 1024、平板 768–1023、手机 < 768。
 * 断点与 Tailwind 的 md（48rem）/ lg（64rem）一致。
 *
 * 用 JS 判断而不是只靠 md: / lg: 工具类：两套布局同时渲染再用 CSS 隐藏一套，
 * 会让行程列表（panelBody）渲染两遍，data-testid 也会重复。
 */
export type EditorLayout = "desktop" | "tablet" | "mobile"
export type WideLayout = Exclude<EditorLayout, "mobile">

/** 面板与视口边缘的距离（§3.1） */
export const PANEL_INSET = 16
/** 面板宽度：桌面 380、平板 340（§3.1、§3.2） */
export const PANEL_WIDTH: Record<WideLayout, number> = { desktop: 380, tablet: 340 }
/** 搜索胶囊宽度：桌面 420、平板 360；空间不够时会收窄（见 EditorShell） */
export const SEARCH_WIDTH: Record<WideLayout, number> = { desktop: 420, tablet: 360 }
/** 收起时面板额外多移出的距离，让 --shadow-panel 的投影也一起离开视口 */
export const PANEL_HIDE_EXTRA = 32

/** 手机抽屉的吸附点（§5.5）。 */
export type DrawerSnap = "collapsed" | "half" | "full"

/**
 * 各吸附点的抽屉高度，相对 EditorShell 的根元素（视口模式下根元素就是整个视口，
 * 用百分比而不是 vh，是为了在 /dev/kit 的固定尺寸预览框里同样成立，也避开手机浏览器地址栏伸缩）。
 */
export const DRAWER_HEIGHT: Record<DrawerSnap, string> = {
  collapsed: "calc(120px + env(safe-area-inset-bottom))",
  half: "52%",
  full: "calc(100% - 56px - env(safe-area-inset-top))",
}

export const DRAWER_SNAPS: readonly DrawerSnap[] = ["collapsed", "half", "full"]

/** Keep the 120px summary above the home indicator; full height leaves the safe top bar free. */
export function drawerHeights(height: number, safeTop = 0, safeBottom = 0) {
  const full = Math.max(0, height - 56 - safeTop)
  const collapsed = Math.min(full, 120 + safeBottom)
  return { collapsed, half: Math.max(collapsed, Math.min(full, height * 0.52)), full }
}

/** Velocity is in height px/s (up is positive), not pointer coordinates. */
export function drawerSnapAt(
  height: number,
  velocity: number,
  heights: Record<DrawerSnap, number>,
): DrawerSnap {
  if (velocity > 500) return DRAWER_SNAPS.find((snap) => heights[snap] > height + 1) ?? "full"
  if (velocity < -500)
    return [...DRAWER_SNAPS].reverse().find((snap) => heights[snap] < height - 1) ?? "collapsed"
  return DRAWER_SNAPS.reduce((nearest, snap) =>
    Math.abs(heights[snap] - height) < Math.abs(heights[nearest] - height) ? snap : nearest,
  )
}

export function drawerKeySnap(snap: DrawerSnap, key: string): DrawerSnap | null {
  const index = DRAWER_SNAPS.indexOf(snap)
  if (key === "Home") return "collapsed"
  if (key === "End") return "full"
  if (key === "ArrowUp") return DRAWER_SNAPS[Math.min(2, index + 1)]
  if (key === "ArrowDown") return DRAWER_SNAPS[Math.max(0, index - 1)]
  return null
}

/** The list keeps native scrolling unless the gesture is moving the sheet at an edge. */
export function shouldDragDrawer(snap: DrawerSnap, scrollTop: number, deltaY: number) {
  return snap !== "full" || (scrollTop <= 0 && deltaY > 0)
}

/** 手机顶栏占的高度：12px 上边距 + 44px 控件，再加顶部安全区（§3.3） */
export const MOBILE_TOP_BAR_HEIGHT = "calc(env(safe-area-inset-top) + 56px)"

const DESKTOP_QUERY = "(min-width: 64rem)"
const TABLET_QUERY = "(min-width: 48rem)"

function subscribe(onChange: () => void) {
  const queries = [window.matchMedia(DESKTOP_QUERY), window.matchMedia(TABLET_QUERY)]
  for (const query of queries) query.addEventListener("change", onChange)
  return () => {
    for (const query of queries) query.removeEventListener("change", onChange)
  }
}

function getSnapshot(): EditorLayout {
  if (window.matchMedia(DESKTOP_QUERY).matches) return "desktop"
  if (window.matchMedia(TABLET_QUERY).matches) return "tablet"
  return "mobile"
}

function getServerSnapshot(): EditorLayout {
  return "desktop"
}

/** 当前视口对应的布局；传入 force 时直接用它（/dev/kit 在任意视口下展示三种布局）。 */
export function useEditorLayout(force?: EditorLayout): EditorLayout {
  const detected = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return force ?? detected
}
