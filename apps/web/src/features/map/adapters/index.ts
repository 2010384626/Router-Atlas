import { webEnv } from "@/lib/env"
import type { MapAdapter } from "./types"

let announced = false

/**
 * Keep MapCanvas's synchronous factory/pre-mount subscriptions, but load only the selected
 * provider when mount is called. SDK/chunk failures still reach MapCanvas's retry state, so
 * the itinerary remains usable. An unmounted/StrictMode-discarded shell never creates a map.
 */
export function createMapAdapter(): MapAdapter {
  const tencent = webEnv.mapProvider === "tencent" && Boolean(webEnv.tencentMapKey)
  let adapter: MapAdapter | undefined
  let destroyed = false
  const subscriptions = new Set<{ attach: (map: MapAdapter) => () => void; off?: () => void }>()
  let center = { lat: 0, lng: 0 }
  let zoom = 12
  return {
    async mount(element, init) {
      center = init.center
      zoom = init.zoom
      const create = tencent
        ? await import("./tencent").then(
            ({ TencentMapAdapter }) =>
              () =>
                new TencentMapAdapter({
                  key: webEnv.tencentMapKey,
                  lightStyle: webEnv.tencentStyleLight,
                  darkStyle: webEnv.tencentStyleDark,
                }),
          )
        : await import("./mock").then(
            ({ MockMapAdapter }) =>
              () =>
                new MockMapAdapter(),
          )
      if (destroyed) return
      if (!announced && import.meta.env.DEV) {
        console.info(`[Route Atlas] Map adapter: ${tencent ? "tencent" : "mock"}`)
        announced = true
      }
      adapter = create()
      for (const subscription of subscriptions) subscription.off = subscription.attach(adapter)
      await adapter.mount(element, init)
    },
    destroy() {
      destroyed = true
      for (const subscription of subscriptions) subscription.off?.()
      subscriptions.clear()
      adapter?.destroy()
      adapter = undefined
    },
    on(event, handler) {
      if (destroyed) return () => {}
      const subscription = {
        attach: (map: MapAdapter) => map.on(event, handler),
        off: adapter?.on(event, handler),
      }
      subscriptions.add(subscription)
      return () => {
        subscription.off?.()
        subscriptions.delete(subscription)
      }
    },
    setTheme: (theme) => adapter?.setTheme(theme),
    setPadding: (padding) => adapter?.setPadding(padding),
    flyTo: (target, options) => adapter?.flyTo(target, options),
    getCenter: () => adapter?.getCenter() ?? center,
    getZoom: () => adapter?.getZoom() ?? zoom,
    isInteracting: () => adapter?.isInteracting() ?? false,
    setMarkers: (markers) => adapter?.setMarkers(markers),
    setOverlays: (spec) => adapter?.setOverlays(spec),
    setRoutes: (routes, options) => adapter?.setRoutes(routes, options),
    animateRoutesTo: (routes, options) =>
      adapter?.animateRoutesTo(routes, options) ?? Promise.resolve(),
    project: (point) => adapter?.project(point) ?? null,
  }
}

export type { DayTone, MapAdapter, MapEvents, MapPadding, MarkerSpec, RouteSpec } from "./types"
