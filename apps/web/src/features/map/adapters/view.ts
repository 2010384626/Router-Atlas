import type { LatLng } from "@route-atlas/core"
import { mercatorDeltaX, mercatorProject, mercatorUnproject } from "@route-atlas/core/geo"
import type { MapPadding, RouteSpec } from "./types"

export const MIN_ZOOM = 2
export const MAX_ZOOM = 20
export const EMPTY_PADDING: MapPadding = { top: 0, right: 0, bottom: 0, left: 0 }

export interface Viewport {
  width: number
  height: number
  padding: MapPadding
}

export function clampZoom(zoom: number): number {
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom))
}

export function visibleArea({ width, height, padding: p }: Viewport) {
  const left = Math.min(Math.max(0, p.left), Math.max(0, width - 1))
  const top = Math.min(Math.max(0, p.top), Math.max(0, height - 1))
  const right = Math.max(left + 1, width - Math.max(0, p.right))
  const bottom = Math.max(top + 1, height - Math.max(0, p.bottom))
  return { left, top, right, bottom, x: (left + right) / 2, y: (top + bottom) / 2 }
}

export function projectPoint(p: LatLng, center: LatLng, zoom: number, viewport: Viewport) {
  const point = mercatorProject(p)
  const origin = mercatorProject(center)
  const area = visibleArea(viewport)
  const scale = 256 * 2 ** zoom
  return {
    x: area.x + mercatorDeltaX(origin.x, point.x) * scale,
    y: area.y + (point.y - origin.y) * scale,
  }
}

export function unprojectPoint(
  point: { x: number; y: number },
  center: LatLng,
  zoom: number,
  viewport: Viewport,
): LatLng {
  const origin = mercatorProject(center)
  const area = visibleArea(viewport)
  const scale = 256 * 2 ** zoom
  return mercatorUnproject({
    x: origin.x + (point.x - area.x) / scale,
    y: origin.y + (point.y - area.y) / scale,
  })
}

export function fitPoints(points: readonly LatLng[], viewport: Viewport) {
  const first = points[0]
  if (!first) return null
  const origin = mercatorProject(first)
  let minX = origin.x
  let maxX = origin.x
  let minY = origin.y
  let maxY = origin.y
  for (const p of points.slice(1)) {
    const projected = mercatorProject(p)
    const x = origin.x + mercatorDeltaX(origin.x, projected.x)
    minX = Math.min(minX, x)
    maxX = Math.max(maxX, x)
    minY = Math.min(minY, projected.y)
    maxY = Math.max(maxY, projected.y)
  }
  const area = visibleArea(viewport)
  const width = Math.max(1, area.right - area.left - 64)
  const height = Math.max(1, area.bottom - area.top - 64)
  const zx = maxX === minX ? 15 : Math.log2(width / ((maxX - minX) * 256))
  const zy = maxY === minY ? 15 : Math.log2(height / ((maxY - minY) * 256))
  return {
    center: mercatorUnproject({ x: (minX + maxX) / 2, y: (minY + maxY) / 2 }),
    zoom: clampZoom(Math.min(zx, zy, 15)),
  }
}

export function interpolatePosition(a: LatLng, b: LatLng, t: number): LatLng {
  const from = mercatorProject(a)
  const to = mercatorProject(b)
  return mercatorUnproject({
    x: from.x + mercatorDeltaX(from.x, to.x) * t,
    y: from.y + (to.y - from.y) * t,
  })
}

/** Reveal a prefix of the existing polyline; its bends never change while it is drawn. */
export function tracePath(path: LatLng[], progress: number): LatLng[] {
  if (progress >= 1 || path.length < 2) return path
  const first = path[0]
  if (!first) return []
  if (progress <= 0) return [first]
  const projected = path.map(mercatorProject)
  const lengths = projected.slice(1).map((point, index) => {
    const previous = projected[index] ?? point
    return Math.hypot(mercatorDeltaX(previous.x, point.x), point.y - previous.y)
  })
  let remaining = lengths.reduce((sum, length) => sum + length, 0) * progress
  const visible = [first]
  for (const [index, length] of lengths.entries()) {
    const a = path[index]
    const b = path[index + 1]
    if (!a || !b) continue
    if (remaining < length) {
      visible.push(interpolatePosition(a, b, remaining / length))
      break
    }
    visible.push(b)
    remaining -= length
  }
  return visible
}

function samplePath(path: LatLng[], fraction: number): LatLng | undefined {
  const index = fraction * (path.length - 1)
  const a = path[Math.floor(index)]
  const b = path[Math.ceil(index)]
  return a && b ? interpolatePosition(a, b, index % 1) : a
}

export function interpolateRoutes(
  from: RouteSpec[],
  to: RouteSpec[],
  progress: number,
): RouteSpec[] {
  if (progress >= 1) return to
  const previous = new Map(from.map((route) => [route.id, route]))
  return to.map((route) => {
    // SDK paths have arbitrary point counts and must never be stretched into another road.
    if (route.kind !== "schematic") return route
    const oldRoute = previous.get(route.id)
    const oldPaths = oldRoute?.kind === "schematic" ? oldRoute.paths : []
    const length = Math.max(route.paths.length, oldPaths.length)
    const paths: LatLng[][] = []
    for (let i = 0; i < length; i++) {
      const next = route.paths[i] ?? route.paths.at(-1) ?? []
      const old = oldPaths[i] ?? oldPaths.at(-1) ?? (next[0] ? [next[0]] : [])
      const target = next.length ? next : old[0] ? [old[0]] : []
      const count = Math.max(old.length, target.length, 2)
      const path: LatLng[] = []
      for (let j = 0; j < count; j++) {
        const a = samplePath(old, j / (count - 1))
        const b = samplePath(target, j / (count - 1))
        if (a && b) path.push(interpolatePosition(a, b, progress))
      }
      if (path.length) paths.push(path)
    }
    return { ...route, paths }
  })
}
