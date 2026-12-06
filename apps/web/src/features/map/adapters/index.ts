import { webEnv } from "@/lib/env"
import { MockMapAdapter } from "./mock"
import { TencentMapAdapter } from "./tencent"
import type { MapAdapter } from "./types"

let announced = false

export function createMapAdapter(): MapAdapter {
  const tencent = webEnv.mapProvider === "tencent" && Boolean(webEnv.tencentMapKey)
  if (!announced && import.meta.env.DEV) {
    console.info(`[Route Atlas] Map adapter: ${tencent ? "tencent" : "mock"}`)
    announced = true
  }
  if (tencent)
    return new TencentMapAdapter({
      key: webEnv.tencentMapKey,
      lightStyle: webEnv.tencentStyleLight,
      darkStyle: webEnv.tencentStyleDark,
    })
  return new MockMapAdapter()
}

export type { DayTone, MapAdapter, MapEvents, MapPadding, MarkerSpec, RouteSpec } from "./types"
