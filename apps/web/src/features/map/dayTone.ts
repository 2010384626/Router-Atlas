import { DAY_COLOR_COUNT } from "@route-atlas/core"
import type { DayTone } from "./adapters/types"

export function transitPalette(element: Element = document.documentElement) {
  const style = getComputedStyle(element)
  return {
    land: style.getPropertyValue("--map-land").trim(),
    walk: style.getPropertyValue("--ink-2").trim(),
  }
}

export function dayTone(colorIndex: number, element: Element = document.documentElement): DayTone {
  const index = ((Math.trunc(colorIndex) % DAY_COLOR_COUNT) + DAY_COLOR_COUNT) % DAY_COLOR_COUNT
  const style = getComputedStyle(element)
  return {
    fill: style.getPropertyValue(`--day-${index}`).trim(),
    on: style.getPropertyValue(`--day-${index}-on`).trim(),
    edge: style.getPropertyValue(`--day-${index}-text`).trim(),
  }
}
