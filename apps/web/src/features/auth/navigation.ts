// Parse with browser URL semantics, not just a prefix check: dot segments can normalize to //.
const base = "https://return.invalid"

export function safeAuthNext(raw: string | null): string {
  if (!raw || !/^\/(?!\/)/.test(raw) || /[\\\s]/u.test(raw)) return "/"
  try {
    const url = new URL(raw, base)
    const path = decodeURIComponent(url.pathname)
    if (
      url.origin !== base ||
      !/^\/(?!\/)/.test(path) ||
      /[\\\s]/u.test(path) ||
      /%(?:25|2f|5c)/i.test(url.pathname) ||
      /^\/auth(?:\/|$)/i.test(path)
    )
      return "/"
    return url.pathname + url.search + url.hash
  } catch {
    return "/"
  }
}

export function authHref(location: { pathname: string; search: string; hash: string }): string {
  const next = safeAuthNext(location.pathname + location.search + location.hash)
  return `/auth?${new URLSearchParams({ next })}`
}
