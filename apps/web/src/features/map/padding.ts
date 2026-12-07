import type { MapAdapter, MapPadding } from "./adapters/types"

const LAYOUT_PARTS =
  '[data-testid="trip-panel"], [data-testid="mobile-drawer"], [data-testid="editor-mobile-top"]'

/** Observe only the shell and layout nodes, never the marker/SVG subtree we update ourselves. */
export function observeMapPadding(
  host: HTMLElement,
  adapter: MapAdapter,
  onChange?: (padding: MapPadding) => void,
): () => void {
  const shell = host.closest<HTMLElement>('[data-testid="editor-shell"]')
  if (!shell) return () => {}
  const probe = document.createElement("div")
  Object.assign(probe.style, {
    position: "absolute",
    visibility: "hidden",
    pointerEvents: "none",
    top: "var(--map-pad-top, 0px)",
    right: "var(--map-pad-right, 0px)",
    bottom: "var(--map-pad-bottom, 0px)",
    left: "var(--map-pad-left, 0px)",
  })
  host.append(probe)
  let frame = 0
  let parts: HTMLElement[] = []
  let previous = ""
  const moving = () =>
    shell.querySelector('[data-testid="mobile-drawer"][data-moving="true"]') !== null
  const update = () => {
    frame = 0
    if (moving()) return
    const rect = host.getBoundingClientRect()
    const area = probe.getBoundingClientRect()
    const padding: MapPadding = {
      left: Math.max(0, area.left - rect.left),
      right: Math.max(0, rect.right - area.right),
      top: Math.max(0, area.top - rect.top),
      bottom: Math.max(0, rect.bottom - area.bottom),
    }
    for (const part of parts) {
      const bounds = part.getBoundingClientRect()
      if (!bounds.width || !bounds.height) continue
      switch (part.dataset.testid) {
        case "trip-panel":
          if (getComputedStyle(part).opacity !== "0")
            padding.left = Math.max(padding.left, Math.min(rect.width, bounds.right - rect.left))
          break
        case "mobile-drawer": {
          const settled = Number(part.dataset.settledHeight)
          padding.bottom = Number.isFinite(settled)
            ? Math.min(rect.height, settled)
            : Math.max(padding.bottom, Math.min(rect.height, rect.bottom - bounds.top))
          break
        }
        case "editor-mobile-top":
          padding.top = Math.max(padding.top, Math.min(rect.height, bounds.bottom - rect.top))
          break
      }
    }
    for (const key of Object.keys(padding) as (keyof MapPadding)[])
      padding[key] = Math.round(padding[key])
    const value = JSON.stringify(padding)
    if (value !== previous) {
      previous = value
      adapter.setPadding(padding)
      onChange?.(padding)
      if (shell.dataset.layout === "mobile")
        shell.dispatchEvent(
          new CustomEvent("ra:drawer-padding", { bubbles: true, detail: padding }),
        )
    }
  }
  const schedule = () => {
    if (moving()) return
    if (!frame) frame = requestAnimationFrame(update)
  }
  const resize = new ResizeObserver(schedule)
  const layout = new MutationObserver(schedule)
  const bind = () => {
    resize.disconnect()
    layout.disconnect()
    resize.observe(host)
    resize.observe(shell)
    parts = [...shell.querySelectorAll<HTMLElement>(LAYOUT_PARTS)]
    for (const part of parts) {
      resize.observe(part)
      layout.observe(part, {
        attributes: true,
        attributeFilter: [
          "style",
          "class",
          "data-snap",
          "data-moving",
          "data-settled-height",
          "inert",
        ],
      })
    }
    schedule()
  }
  const changes = new MutationObserver((records) => {
    if (records.some((record) => record.type === "childList")) bind()
    else schedule()
  })
  changes.observe(shell, {
    childList: true,
    attributes: true,
    attributeFilter: ["style", "data-layout", "data-collapsed"],
  })
  bind()
  update()
  return () => {
    cancelAnimationFrame(frame)
    changes.disconnect()
    layout.disconnect()
    resize.disconnect()
    probe.remove()
  }
}
