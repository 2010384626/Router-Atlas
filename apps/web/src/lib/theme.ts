import { create } from "zustand"

/**
 * 主题（PLAN.md §10.5）。顺序：localStorage 的 ra.theme（用户手动选过）→ 跟随系统并监听变化。
 * 首屏的 data-theme 由 index.html 里的内联脚本在样式加载前设好，这里只接管之后的变化。
 */
export type Theme = "light" | "dark"

export const THEME_STORAGE_KEY = "ra.theme"

const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)")

function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)
    return value === "light" || value === "dark" ? value : null
  } catch {
    return null
  }
}

function systemTheme(): Theme {
  return darkQuery().matches ? "dark" : "light"
}

function initialTheme(): Theme {
  const fromDom = document.documentElement.dataset.theme
  if (fromDom === "light" || fromDom === "dark") return fromDom
  return readStoredTheme() ?? systemTheme()
}

let transitionTimer: number | undefined

function applyTheme(theme: Theme, animate: boolean) {
  const root = document.documentElement
  if (animate) {
    root.classList.add("theme-transition")
    window.clearTimeout(transitionTimer)
    transitionTimer = window.setTimeout(() => root.classList.remove("theme-transition"), 260)
  }
  root.dataset.theme = theme
  root.style.colorScheme = theme
  const bg = getComputedStyle(root).getPropertyValue("--bg").trim()
  if (bg) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg)
}

interface ThemeState {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: initialTheme(),
  setTheme: (theme) => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // 隐私模式等情况下写不进去：仍然切换，只是不持久化
    }
    applyTheme(theme, true)
    set({ theme })
  },
  toggleTheme: () => get().setTheme(get().theme === "dark" ? "light" : "dark"),
}))

/** 当前主题。 */
export function useTheme(): Theme {
  return useThemeStore((s) => s.theme)
}

/** 应用启动时调用一次：同步 DOM，并在用户没手动选过时跟随系统变化。 */
export function initTheme() {
  applyTheme(useThemeStore.getState().theme, false)
  darkQuery().addEventListener("change", () => {
    if (readStoredTheme()) return
    const theme = systemTheme()
    applyTheme(theme, true)
    useThemeStore.setState({ theme })
  })
}
