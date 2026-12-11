// Cookies are shared by tabs; the notification contains no user data or credentials.
const key = "ra.session.change"
let announcedHere: string | null = null

function version(): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function announceSessionChange(): void {
  try {
    const stamp = `${Date.now()}:${Math.random()}`
    localStorage.setItem(key, stamp)
    announcedHere = stamp
  } catch {
    // No shared storage: the current tab has already adopted the new session.
  }
}

export function onSessionChange(callback: () => void): () => void {
  let seen = version()
  const refresh = () => {
    const stamp = version()
    if (stamp === seen) return
    seen = stamp
    if (stamp !== announcedHere) callback()
  }
  const changed = (event: StorageEvent) => {
    if (event.key === key) refresh()
  }
  const restored = (event: PageTransitionEvent) => {
    // Don't tear down an unchanged offline editor when returning from a navigation app.
    if (event.persisted) refresh()
  }
  window.addEventListener("storage", changed)
  window.addEventListener("pageshow", restored)
  return () => {
    window.removeEventListener("storage", changed)
    window.removeEventListener("pageshow", restored)
  }
}
