import { cssSpring } from "@/features/itinerary/springCss"
import { dur, ease } from "@/lib/motion"
import type { MarkerSpec } from "./adapters/types"
import "./map.css"

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function createMarkerEl(spec: MarkerSpec): HTMLDivElement {
  const el = document.createElement("div")
  if (spec.kind === "transit-node") {
    el.className = "ra-transit-node"
    el.dataset.testid = "transit-node"
    el.setAttribute("aria-hidden", "true")
    updateMarkerEl(el, spec)
    return el
  }
  el.className = "ra-marker"
  el.dataset.testid = "map-marker"
  el.style.setProperty("--marker-spring-duration", `${cssSpring.snappy.duration}ms`)
  el.style.setProperty("--marker-spring-ease", cssSpring.snappy.easing)
  for (const name of ["halo", "pulse"]) {
    const span = document.createElement("span")
    span.className = `ra-marker-${name}`
    span.setAttribute("aria-hidden", "true")
    el.append(span)
  }
  const tag = document.createElement("button")
  tag.type = "button"
  tag.className = "ra-marker-day-tag"
  tag.dataset.testid = "map-day-tag"
  el.append(tag)
  const button = document.createElement("button")
  button.type = "button"
  button.className = "ra-marker-button"
  button.dataset.testid = "map-marker-button"
  const disc = document.createElement("span")
  disc.className = "ra-marker-disc"
  const number = document.createElement("span")
  number.className = "ra-marker-number"
  const plus = document.createElement("span")
  plus.className = "ra-marker-plus"
  plus.setAttribute("aria-hidden", "true")
  disc.append(number, plus)
  button.append(disc)
  el.append(button)
  for (const name of ["name", "peer"]) {
    const span = document.createElement("span")
    span.className = `ra-marker-${name}`
    span.setAttribute("aria-hidden", "true")
    el.append(span)
  }
  updateMarkerEl(el, spec)
  return el
}

export function updateMarkerEl(el: HTMLElement, spec: MarkerSpec): void {
  const wasPreview = el.dataset.kind === "preview"
  el.dataset.markerId = spec.id
  el.dataset.kind = spec.kind
  el.dataset.dimmed = String(Boolean(spec.dimmed))
  if (spec.dayId) el.dataset.dayId = spec.dayId
  else delete el.dataset.dayId
  if (spec.kind === "transit-node") {
    el.style.borderColor = spec.tone?.edge ?? "var(--ink-2)"
    return
  }
  el.dataset.selected = String(Boolean(spec.selected))
  el.dataset.hovered = String(Boolean(spec.hovered))
  el.dataset.peer = String(Boolean(spec.peerColor))
  el.dataset.peerDragging = String(Boolean(spec.peerDragging))
  el.dataset.doubleDigit = String((spec.label?.length ?? 0) > 1)
  el.style.setProperty("--marker-fill", spec.tone?.fill ?? "var(--brand)")
  el.style.setProperty("--marker-on", spec.tone?.on ?? "var(--on-brand)")
  el.style.setProperty("--marker-edge", spec.tone?.edge ?? "var(--brand-text)")
  el.style.setProperty("--marker-peer", spec.peerColor ?? "transparent")
  const button = el.querySelector<HTMLButtonElement>(".ra-marker-button")
  if (button) {
    const name = spec.name ?? spec.label ?? spec.id
    button.setAttribute("aria-label", spec.peerLabel ? `${name} · ${spec.peerLabel}` : name)
    button.setAttribute("aria-pressed", String(Boolean(spec.selected)))
    button.tabIndex = spec.kind === "preview" ? -1 : 0
  }
  const number = el.querySelector<HTMLElement>(".ra-marker-number")
  const nextLabel = spec.kind === "stop" ? (spec.label ?? "") : ""
  if (number && number.textContent !== nextLabel) {
    const previous = number.textContent
    for (const animation of number.getAnimations()) animation.cancel()
    el.querySelector(".ra-marker-number-old")?.remove()
    number.textContent = nextLabel
    if (wasPreview && nextLabel && !prefersReducedMotion()) {
      number.animate([{ opacity: 0 }, { opacity: 1 }], { duration: dur.base * 1000 })
    }
    if (previous && nextLabel && !prefersReducedMotion()) {
      const old = document.createElement("span")
      old.className = "ra-marker-number-old"
      old.textContent = previous
      old.setAttribute("aria-hidden", "true")
      number.parentElement?.append(old)
      const options = { duration: dur.base * 1000, easing: `cubic-bezier(${ease.join(",")})` }
      number.animate([{ transform: "translateY(100%)" }, { transform: "translateY(0)" }], options)
      const animation = old.animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-100%)", opacity: 0 }],
        options,
      )
      animation.onfinish = () => old.remove()
    }
  }
  const tag = el.querySelector<HTMLButtonElement>(".ra-marker-day-tag")
  if (tag) {
    tag.textContent = spec.dayTag ?? ""
    tag.hidden = !spec.dayTag || !spec.dayId
    tag.dataset.dayId = spec.dayId ?? ""
  }
  const peer = el.querySelector<HTMLElement>(".ra-marker-peer")
  if (peer) peer.title = spec.peerName ?? ""
  const name = el.querySelector<HTMLElement>(".ra-marker-name")
  if (name)
    name.textContent = Array.from(spec.name ?? "")
      .slice(0, 16)
      .join("")
}
