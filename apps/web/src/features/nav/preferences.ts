import type { NavApp } from "@route-atlas/core"
import { create } from "zustand"

export const NAV_APP_STORAGE_KEY = "ra.navApp"

function readApp(): NavApp | null {
  try {
    const value = localStorage.getItem(NAV_APP_STORAGE_KEY)
    return value === "amap" || value === "baidu" || value === "tencent" ? value : null
  } catch {
    return null
  }
}

interface NavPreferences {
  app: NavApp | null
  setApp: (app: NavApp | null) => void
}

/** Store the plain app id, not a Zustand envelope, to keep the specified key portable. */
export function createNavPreferences() {
  return create<NavPreferences>((set) => ({
    app: readApp(),
    setApp: (app) => {
      try {
        if (app) localStorage.setItem(NAV_APP_STORAGE_KEY, app)
        else localStorage.removeItem(NAV_APP_STORAGE_KEY)
      } catch {
        // Storage may be disabled; navigation and the current session still work.
      }
      set({ app })
    },
  }))
}

export const useNavPreferences = createNavPreferences()
