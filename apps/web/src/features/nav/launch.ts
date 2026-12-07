import { detectPlatform } from "../../lib/platform"

interface NavigationLinks {
  scheme?: string
  web: string
}

export interface LaunchNavigationOptions {
  onDesktop?: (web: string) => void
  /** Return false to show a first-use explanation before the user opens web. */
  onEmbeddedBrowser?: () => boolean | undefined
}

const EMBEDDED_HINT_KEY = "ra.navEmbeddedHint"
const FALLBACK_DELAY_MS = 1800
let embeddedHintShown = false
let activeCleanup: (() => void) | undefined
const noop = () => {}

/** Also cancel when a different button starts choosing an app, before a new launch exists. */
export function cancelPendingNavigation() {
  activeCleanup?.()
}

function showEmbeddedHintOnce(callback: LaunchNavigationOptions["onEmbeddedBrowser"]): boolean {
  if (!callback || embeddedHintShown) return true
  try {
    embeddedHintShown = window.sessionStorage.getItem(EMBEDDED_HINT_KEY) === "1"
  } catch {
    // Blocked storage still permits a once-per-page hint.
  }
  if (embeddedHintShown) return true
  embeddedHintShown = true
  try {
    window.sessionStorage.setItem(EMBEDDED_HINT_KEY, "1")
  } catch {
    // Keep the in-memory flag when persistence is unavailable.
  }
  return callback() !== false
}

function openWeb(web: string) {
  try {
    window.location.href = web
  } catch {
    // A sandboxed webview may forbid all navigation. Do not retry in a loop.
  }
}

/** Call synchronously from a user gesture; call the returned cleanup on unmount. */
export function launchNavigation(
  { scheme, web }: NavigationLinks,
  options: LaunchNavigationOptions = {},
): () => void {
  // Only the latest destination may fall back, even across different NavButtons.
  cancelPendingNavigation()
  if (typeof window === "undefined" || typeof document === "undefined") return noop

  const platform = detectPlatform()
  if (platform.os === "desktop") {
    try {
      // With noopener, null does not necessarily mean the popup was blocked.
      window.open(web, "_blank", "noopener,noreferrer")
    } catch {
      // The QR callback remains usable even if opening a tab is forbidden.
    }
    options.onDesktop?.(web)
    return noop
  }
  if (platform.embedded) {
    if (showEmbeddedHintOnce(options.onEmbeddedBrowser)) openWeb(web)
    return noop
  }
  if (!scheme) {
    openWeb(web)
    return noop
  }

  const page = document
  const browser = window
  if (page.visibilityState === "hidden") return noop
  let cancelled = false
  let timer: ReturnType<typeof setTimeout> | undefined

  function cleanup() {
    if (cancelled) return
    cancelled = true
    if (timer !== undefined) clearTimeout(timer)
    page.removeEventListener("visibilitychange", onVisibilityChange)
    browser.removeEventListener("pagehide", cleanup)
    if (activeCleanup === cleanup) activeCleanup = undefined
  }

  function onVisibilityChange() {
    if (page.visibilityState === "hidden") cleanup()
  }

  function fallback() {
    if (cancelled) return
    const visible = page.visibilityState !== "hidden"
    cleanup()
    if (visible) openWeb(web)
  }

  activeCleanup = cleanup
  page.addEventListener("visibilitychange", onVisibilityChange)
  browser.addEventListener("pagehide", cleanup)
  // Install both listeners and the timer before the scheme can hide the page.
  timer = setTimeout(fallback, FALLBACK_DELAY_MS)
  try {
    browser.location.href = scheme
  } catch {
    fallback()
  }
  return cleanup
}
