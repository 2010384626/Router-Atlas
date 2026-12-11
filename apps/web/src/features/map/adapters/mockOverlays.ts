import type { LatLng } from "@route-atlas/core"
import { EARTH_RADIUS_M, MAX_MERCATOR_LATITUDE } from "@route-atlas/core/geo"
import type { MapOverlays } from "./types"

const SVG = "http://www.w3.org/2000/svg"
export const NO_OVERLAYS: MapOverlays = {
  walkRingCenter: null,
  showTraffic: false,
  crossDayArcs: [],
  arcColor: "",
}

/** Local Web Mercator scale at the selected latitude, in CSS pixels (not device pixels). */
export function radiusPixels(metres: number, latitude: number, zoom: number) {
  const lat = Math.min(Math.abs(latitude), MAX_MERCATOR_LATITUDE) * (Math.PI / 180)
  return (metres * 256 * 2 ** zoom) / (2 * Math.PI * EARTH_RADIUS_M * Math.cos(lat))
}

/** A separate, non-interactive SVG beneath routes. A new M command starts each day's link. */
export class MockOverlayLayer {
  readonly element = document.createElementNS(SVG, "svg")
  private circle = document.createElementNS(SVG, "circle")
  private arcs = document.createElementNS(SVG, "path")

  constructor() {
    this.element.classList.add("ra-map-overlays")
    this.element.setAttribute("aria-hidden", "true")
    this.circle.dataset.testid = "walk-ring"
    this.arcs.dataset.testid = "cross-day-arcs"
  }

  update(spec: MapOverlays) {
    if (spec.walkRingCenter) {
      this.circle.setAttribute("fill", spec.walkRingCenter.color)
      this.circle.setAttribute("stroke", spec.walkRingCenter.color)
      if (!this.circle.parentNode) this.element.prepend(this.circle)
    } else this.circle.remove()
    if (spec.crossDayArcs.length) {
      this.arcs.setAttribute("stroke", spec.arcColor)
      if (!this.arcs.parentNode) this.element.append(this.arcs)
    } else this.arcs.remove()
    // No simulated or upstream traffic: the requested state is exposed in __raMap only.
  }

  draw(spec: MapOverlays, zoom: number, project: (p: LatLng) => { x: number; y: number } | null) {
    const ring = spec.walkRingCenter
    if (ring) {
      const p = project(ring.position)
      if (p) {
        this.circle.setAttribute("cx", String(p.x))
        this.circle.setAttribute("cy", String(p.y))
        this.circle.setAttribute("r", String(radiusPixels(ring.radiusM, ring.position.lat, zoom)))
      }
    }
    if (spec.crossDayArcs.length) {
      const commands: string[] = []
      const halfWorld = 128 * 2 ** zoom
      for (const path of spec.crossDayArcs) {
        let previousX: number | undefined
        for (const point of path) {
          const p = project(point)
          if (!p) continue
          const move = previousX === undefined || Math.abs(p.x - previousX) > halfWorld
          commands.push(`${move ? "M" : "L"}${p.x.toFixed(2)},${p.y.toFixed(2)}`)
          previousX = p.x
        }
      }
      this.arcs.setAttribute("d", commands.join(" "))
    }
  }
}
