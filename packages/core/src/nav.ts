import type { LatLng, TravelMode } from "./types"

export type NavApp = "amap" | "baidu" | "tencent"

export interface NavLinks {
  scheme?: string
  web: string
}

const AMAP_MODE: Record<TravelMode, string> = {
  driving: "car",
  walking: "walk",
  bicycling: "ride",
}

const TENCENT_MODE: Record<TravelMode, string> = {
  driving: "drive",
  walking: "walk",
  bicycling: "bike",
}

/** Replace lone UTF-16 surrogates so user text cannot make encodeURIComponent throw. */
function encodeValue(value: string): string {
  return encodeURIComponent(value.replace(/[\uD800-\uDFFF]/gu, "�"))
}

function encodeName(name: string): string {
  const cleaned = name.replace(/[|;,&=\r\n\u0085\p{Zl}\p{Zp}]/gu, "")
  return encodeValue(Array.from(cleaned).slice(0, 30).join(""))
}

/**
 * PLAN §9.1: forward GCJ-02 unchanged; let the maps app locate the origin.
 * This module only builds links, without browser APIs, geolocation or environment access.
 */
export function buildNavLinks(
  app: NavApp,
  dest: LatLng & { name: string },
  mode: TravelMode,
  opts: { tencentReferer: string },
): NavLinks {
  const name = encodeName(dest.name)

  switch (app) {
    case "amap":
      // https://lbs.amap.com/api/uri-api/guide/travel/route
      // Amap alone takes longitude first; callnative handles mobile app launching.
      return {
        web: `https://uri.amap.com/navigation?to=${dest.lng},${dest.lat},${name}&mode=${AMAP_MODE[mode]}&src=routeatlas&callnative=1`,
      }

    case "baidu": {
      // Direction requires origin on web, Android and iOS. All three document marker
      // with lat,lng and gcj02, so hand off the place without assuming an origin or mode.
      // https://lbsyun.baidu.com/docs/webapi?title=mapadjustment/uri/web
      // https://lbsyun.baidu.com/docs/webapi?title=mapadjustment/uri/andriod
      // https://lbsyun.baidu.com/docs/webapi?title=mapadjustment/uri/ios
      const marker = `location=${dest.lat},${dest.lng}&title=${name}&content=${name}`
      return {
        scheme: `baidumap://map/marker?${marker}&coord_type=gcj02&src=webapp.routeatlas.web`,
        web: `https://api.map.baidu.com/marker?${marker}&output=html&coord_type=gcj02&src=webapp.routeatlas.web`,
      }
    }

    case "tencent": {
      // Verified 2026-12-07: web lists bus/drive/walk, not bike (walk is mobile-only).
      // https://lbs.qq.com/webApi/uriV1/uriGuide/uriWebRoute
      // The native URI requires CurrentLocation; bike is not supported on HarmonyOS yet.
      // https://lbs.qq.com/webApi/uriV1/uriGuide/uriMobileRoute
      const nativeMode = TENCENT_MODE[mode]
      const webMode = mode === "bicycling" ? "walk" : nativeMode
      const referer = encodeValue(opts.tencentReferer.trim() || "routeatlas")
      const destination = `to=${name}&tocoord=${dest.lat},${dest.lng}&referer=${referer}`
      return {
        scheme: `qqmap://map/routeplan?type=${nativeMode}&fromcoord=CurrentLocation&${destination}`,
        web: `https://apis.map.qq.com/uri/v1/routeplan?type=${webMode}&${destination}`,
      }
    }
  }
}
