/** Minimal boundary for the documented Tencent JavaScript API GL. No SDK globals escape here. */
export interface TencentLatLng {
  getLat(): number
  getLng(): number
}

export type TencentBaseMap =
  | { type: "vector"; features: string[] }
  | { type: "traffic"; features: ["base"] }

export interface TencentMapOptions {
  center: TencentLatLng
  zoom: number
  minZoom: number
  maxZoom: number
  viewMode: "2D"
  showControl: false
  mapStyleId: string
  baseMap: TencentBaseMap | TencentBaseMap[]
}

export type TencentListener = (event?: unknown) => void

export interface TencentMap {
  setCenter(center: TencentLatLng): unknown
  setZoom(zoom: number): unknown
  setOffset(offset: { x: number; y: number }): unknown
  setMapStyleId(id: string): unknown
  setBaseMap(baseMap: TencentBaseMap | TencentBaseMap[]): unknown
  getCenter(): TencentLatLng
  getZoom(): number
  projectToContainer(point: TencentLatLng): { x: number; y: number }
  on(event: string, listener: TencentListener): unknown
  off(event: string, listener: TencentListener): unknown
  destroy(): void
}

export interface TencentOverlayOptions {
  map: TencentMap
  isStopPropagation: boolean
}

export interface TencentOverlay {
  getMap(): TencentMap | null
  destroy(): unknown
  onInit(options: TencentOverlayOptions): void
  onDestroy(): void
  createDOM(): HTMLElement
  updateDOM(): void
}

export interface TencentLineGeometry {
  id: string
  styleId: string
  paths: TencentLatLng[][]
  rank?: number
}

export interface TencentLineStyleOptions {
  color: string
  width: number
  borderColor?: string
  borderWidth: number
  lineCap: "round" | "butt"
  showArrow: boolean
  dashArray: [number, number]
  arrowOptions?: { width: number; height: number; space: number; animSpeed: number }
}

export interface TencentCircleGeometry {
  id: string
  styleId: string
  center: TencentLatLng
  /** Tencent takes metres, not pixels or degrees. */
  radius: number
}

export interface TencentCircleStyleOptions {
  color: string
  showBorder: boolean
}

interface TencentGeometryOptions<G> {
  map: TencentMap
  styles: Record<string, object>
  geometries: G[]
  disableInteractive: true
  zIndex: number
}

export interface TencentPolylineOptions extends TencentGeometryOptions<TencentLineGeometry> {
  enableSimplify: false
}

export type TencentCircleOptions = TencentGeometryOptions<TencentCircleGeometry>

export interface TencentGeometryLayer<G> {
  setStyles(styles: Record<string, object>): unknown
  setGeometries(geometries: G[]): unknown
  destroy(): void
}

export type TencentPolyline = TencentGeometryLayer<TencentLineGeometry>
export type TencentCircle = TencentGeometryLayer<TencentCircleGeometry>

export interface TencentSdk {
  Map: new (el: HTMLElement, options: TencentMapOptions) => TencentMap
  LatLng: new (lat: number, lng: number) => TencentLatLng
  DOMOverlay: new (options: TencentOverlayOptions) => TencentOverlay
  MultiPolyline: new (options: TencentPolylineOptions) => TencentPolyline
  PolylineStyle: new (options: TencentLineStyleOptions) => object
  MultiCircle: new (options: TencentCircleOptions) => TencentCircle
  CircleStyle: new (options: TencentCircleStyleOptions) => object
}

/** Resolved theme tokens, with decimal alpha (GL rejects exponent notation during a fade). */
export function tencentColor(color: string, opacity: number): string {
  const alpha = Math.max(0, Math.min(1, opacity))
  if (alpha >= 1) return color
  const alphaText = alpha.toFixed(6).replace(/\.?0+$/, "")
  const hex = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(color)
  if (hex)
    return `rgba(${Number.parseInt(hex[1] ?? "0", 16)},${Number.parseInt(hex[2] ?? "0", 16)},${Number.parseInt(hex[3] ?? "0", 16)},${alphaText})`
  const rgb = /^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/.exec(color)
  return rgb ? `rgba(${rgb[1]},${rgb[2]},${rgb[3]},${alphaText})` : color
}

declare global {
  interface Window {
    TMap?: TencentSdk
    __raTencentLoaded?: () => void
  }
}

let pending: Promise<TencentSdk> | null = null
// The official bundle is ~2.2 MB. Observed proxy downloads exceed 15s; keep a finite
// download timeout separate from map initialization and progressive tile fetching.
const SDK_TIMEOUT_MS = 30_000

/** Shared by StrictMode mounts; a failed load can be retried without reloading the page. */
export function loadTencentSdk(key: string): Promise<TencentSdk> {
  if (window.TMap?.Map && window.TMap.DOMOverlay && window.TMap.MultiPolyline)
    return Promise.resolve(window.TMap)
  if (pending) return pending
  pending = new Promise<TencentSdk>((resolve, reject) => {
    const script = document.createElement("script")
    script.async = true
    script.dataset.raTencentSdk = "true"
    const url = new URL("https://map.qq.com/api/gljs")
    url.searchParams.set("v", "1.exp")
    url.searchParams.set("key", key)
    url.searchParams.set("callback", "__raTencentLoaded")
    script.src = url.href
    let done = false
    const cleanup = () => {
      clearTimeout(timer)
      script.onerror = null
      delete window.__raTencentLoaded
    }
    const fail = () => {
      if (done) return
      done = true
      cleanup()
      script.remove()
      pending = null
      // Never include the SDK URL (which contains the browser key) in errors/logs.
      reject(new Error("Map SDK failed to load"))
    }
    const timer = window.setTimeout(fail, SDK_TIMEOUT_MS)
    window.__raTencentLoaded = () => {
      if (done) return
      const sdk = window.TMap
      if (!sdk?.Map || !sdk.DOMOverlay || !sdk.MultiPolyline) {
        fail()
        return
      }
      done = true
      cleanup()
      resolve(sdk)
    }
    script.onerror = fail
    document.head.append(script)
  })
  return pending
}
