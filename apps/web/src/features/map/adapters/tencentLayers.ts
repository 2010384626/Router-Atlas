import type { LatLng } from "@route-atlas/core"
import { EARTH_RADIUS_M } from "@route-atlas/core/geo"
import { samePaths } from "../routeEquality"
import {
  type TencentBaseMap,
  type TencentCircle,
  type TencentLatLng,
  type TencentMap,
  type TencentPolyline,
  type TencentSdk,
  tencentColor,
} from "./tencentSdk"
import type { MapOverlays } from "./types"

// The vector layers stay in GL's OVERLAY_AA group, below basemap text and DOM markers.
export const tencentLayerOrder = { ring: 1, outline: 2, arcs: 3, routes: 4 } as const

const passiveStrokes = {
  outline: { id: "walk-ring-outline", alpha: 0.45, dash: 4, zIndex: tencentLayerOrder.outline },
  arc: { id: "cross-day-arcs", alpha: 0.35, dash: 6, zIndex: tencentLayerOrder.arcs },
} as const

/** Sample the spherical destination at each bearing. At 500 m, 256 chords deviate < 4 cm. */
function walkPerimeter(sdk: TencentSdk, center: LatLng, radiusM: number): TencentLatLng[] {
  const rad = Math.PI / 180
  const cosLat = Math.cos(center.lat * rad)
  const sinLat = Math.sin(center.lat * rad)
  const cosDistance = Math.cos(radiusM / EARTH_RADIUS_M)
  const sinDistance = Math.sin(radiusM / EARTH_RADIUS_M)
  const samples = 256
  const rim = Array.from({ length: samples }, (_, i) => {
    const bearing = (2 * Math.PI * i) / samples
    const north = sinDistance * Math.cos(bearing)
    const east = sinDistance * Math.sin(bearing)
    const x = cosLat * cosDistance - sinLat * north
    const z = sinLat * cosDistance + cosLat * north
    const lat = Math.atan2(z, Math.hypot(x, east)) / rad
    const lng = ((center.lng + Math.atan2(east, x) / rad + 540) % 360) - 180
    return new sdk.LatLng(Number(lat.toFixed(6)), Number(lng.toFixed(6)))
  })
  rim.push(rim[0]) // exact closure, independent of all itinerary and cross-day paths
  return rim
}

export function tencentBaseMap(traffic: boolean): TencentBaseMap | TencentBaseMap[] {
  const vector: TencentBaseMap = {
    type: "vector",
    features: ["base", "building2d", "point", "label", "arrow"],
  }
  // TrafficBaseMap is part of the basemap stack, not a TMap.TrafficLayer constructor.
  return traffic ? [vector, { type: "traffic", features: ["base"] }] : vector
}

function optionalLayer(name: string, update: () => void, discard?: () => void) {
  try {
    update()
  } catch {
    // Do not propagate optional SDK failures into the editor, or log SDK errors containing URLs.
    discard?.()
    console.warn(`[Route Atlas] Tencent map layer unavailable: ${name}`)
  }
}

function release(layer: { destroy(): void } | null): null {
  if (layer) optionalLayer("cleanup", () => layer.destroy())
  return null
}

/** Passive, view-only layers. Nothing here shares geometry or animation state with routes. */
export class TencentWorkbenchLayers {
  private previous: MapOverlays | null = null
  private ring: TencentCircle | null = null
  private outline: TencentPolyline | null = null
  private arcs: TencentPolyline | null = null

  constructor(
    private sdk: TencentSdk,
    private map: TencentMap,
  ) {}

  set(spec: MapOverlays) {
    const before = this.previous
    this.previous = spec
    if (spec.showTraffic !== (before?.showTraffic ?? false))
      optionalLayer("traffic", () => this.map.setBaseMap(tencentBaseMap(spec.showTraffic)))

    const ring = spec.walkRingCenter
    const oldRing = before?.walkRingCenter
    const moved =
      ring?.position.lat !== oldRing?.position.lat ||
      ring?.position.lng !== oldRing?.position.lng ||
      ring?.radiusM !== oldRing?.radiusM
    const recolored = ring?.color !== oldRing?.color
    if (!ring) this.clearRing()
    else if (moved || recolored)
      optionalLayer("walk ring", () => this.setRing(ring, moved, recolored), this.clearRing)

    const changed = !samePaths(spec.crossDayArcs, before?.crossDayArcs ?? [])
    const rethemed = spec.arcColor !== before?.arcColor
    if (!spec.crossDayArcs.some((path) => path.length >= 2)) this.arcs = release(this.arcs)
    else if (changed || rethemed)
      optionalLayer(
        "cross-day arcs",
        () => this.setArcs(spec, changed, rethemed),
        () => {
          this.arcs = release(this.arcs)
        },
      )
  }

  private setRing(
    ring: NonNullable<MapOverlays["walkRingCenter"]>,
    moved: boolean,
    recolored: boolean,
  ) {
    const styles = () => ({
      ring: new this.sdk.CircleStyle({
        color: tencentColor(ring.color, 0.1),
        // CircleStyle cannot dash its border; draw just its native metre-based fill.
        showBorder: false,
      }),
    })
    const geometries = () => [
      {
        id: "walk-ring",
        styleId: "ring",
        center: this.latLng(ring.position),
        radius: ring.radiusM,
      },
    ]
    if (!this.ring) {
      this.ring = new this.sdk.MultiCircle({
        map: this.map,
        zIndex: tencentLayerOrder.ring,
        disableInteractive: true,
        styles: styles(),
        geometries: geometries(),
      })
    } else {
      if (recolored) this.ring.setStyles(styles())
      if (moved) this.ring.setGeometries(geometries())
    }
    this.outline = this.dashedLine(
      this.outline,
      "outline",
      ring.color,
      () => [walkPerimeter(this.sdk, ring.position, ring.radiusM)],
      moved,
      recolored,
    )
  }

  private clearRing = () => {
    this.outline = release(this.outline)
    this.ring = release(this.ring)
  }

  private setArcs(spec: MapOverlays, changed: boolean, rethemed: boolean) {
    this.arcs = this.dashedLine(
      this.arcs,
      "arc",
      spec.arcColor,
      // Nested paths are disjoint SDK lines: never bridge across the end of one arc.
      () =>
        spec.crossDayArcs
          .filter((path) => path.length >= 2)
          .map((path) => path.map((point) => this.latLng(point))),
      changed,
      rethemed,
    )
  }

  private dashedLine(
    layer: TencentPolyline | null,
    styleId: keyof typeof passiveStrokes,
    color: string,
    paths: () => TencentLatLng[][],
    geometryChanged: boolean,
    colorChanged: boolean,
  ): TencentPolyline {
    const { id, alpha, dash, zIndex } = passiveStrokes[styleId]
    const styles = () => ({
      [styleId]: new this.sdk.PolylineStyle({
        color: tencentColor(color, alpha),
        width: 2, // GL line widths must be integers (the SVG walk outline is 1.5px).
        dashArray: [dash, dash],
        lineCap: "butt",
        borderWidth: 0,
        showArrow: false,
      }),
    })
    const geometries = () => [{ id, styleId, paths: paths() }]
    if (!layer)
      return new this.sdk.MultiPolyline({
        map: this.map,
        zIndex,
        disableInteractive: true,
        enableSimplify: false,
        styles: styles(),
        geometries: geometries(),
      })
    if (colorChanged) layer.setStyles(styles())
    if (geometryChanged) layer.setGeometries(geometries())
    return layer
  }

  private latLng(p: LatLng) {
    return new this.sdk.LatLng(p.lat, p.lng)
  }

  destroy() {
    this.clearRing()
    this.arcs = release(this.arcs)
    this.previous = null
    // Traffic belongs to Map.destroy(); do not reload a vector basemap while unmounting.
  }
}
