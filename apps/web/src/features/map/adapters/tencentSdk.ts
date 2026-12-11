/** Minimal boundary for the documented Tencent JavaScript API GL. No SDK globals escape here. */
export interface TencentLatLng {
  getLat(): number
  getLng(): number
}

export interface TencentMapOptions {
  center: TencentLatLng
  zoom: number
  minZoom: number
  maxZoom: number
  viewMode: "2D"
  showControl: false
  mapStyleId: string
  baseMap: { type: "vector"; features: string[] }
}

export type TencentListener = (event?: unknown) => void

export interface TencentMap {
  setCenter(center: TencentLatLng): unknown
  setZoom(zoom: number): unknown
  setOffset(offset: { x: number; y: number }): unknown
  setMapStyleId(id: string): unknown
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
  borderColor: string
  borderWidth: number
  lineCap: "round" | "butt"
  showArrow: boolean
  dashArray: [number, number]
  arrowOptions?: { width: number; height: number; space: number; animSpeed: number }
}

export interface TencentPolylineOptions {
  map: TencentMap
  styles: Record<string, object>
  geometries: TencentLineGeometry[]
  disableInteractive: true
  enableSimplify: false
}

export interface TencentPolyline {
  setStyles(styles: Record<string, object>): unknown
  setGeometries(geometries: TencentLineGeometry[]): unknown
  destroy(): void
}

export interface TencentSdk {
  Map: new (el: HTMLElement, options: TencentMapOptions) => TencentMap
  LatLng: new (lat: number, lng: number) => TencentLatLng
  DOMOverlay: new (options: TencentOverlayOptions) => TencentOverlay
  MultiPolyline: new (options: TencentPolylineOptions) => TencentPolyline
  PolylineStyle: new (options: TencentLineStyleOptions) => object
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
