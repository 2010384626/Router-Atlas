import { LegsBodySchema } from "@route-atlas/core"
import { Hono } from "hono"
import type { AppEnv } from "../auth/types"
import { readJson } from "../lib/validation"
import type { GeoRouteDependencies } from "./geo"

export function createRouteRoutes({ geo, limiter }: GeoRouteDependencies) {
  const routes = new Hono<AppEnv>()
  routes.post("/route/legs", async (c) => {
    limiter.check(c.get("uid"), "legs", 60)
    const input = await readJson(c, LegsBodySchema)
    return c.json({ legs: await geo.legs(input.mode, input.points) })
  })
  return routes
}
