import { LegsBodySchema, OptimizeBodySchema, PathBodySchema } from "@route-atlas/core"
import { Hono } from "hono"
import type { AppEnv } from "../auth/types"
import { readJson } from "../lib/validation"
import type { GeoRouteDependencies } from "./geo"

export function createRouteRoutes({ geo, limiter }: GeoRouteDependencies) {
  const routes = new Hono<AppEnv>()
  routes.post("/route/legs", async (c) => {
    limiter.check(c.get("identity").id, "legs", 60)
    const input = await readJson(c, LegsBodySchema)
    return c.json({ legs: await geo.legs(input.mode, input.points) })
  })
  routes.post("/route/path", async (c) => {
    limiter.check(c.get("identity").id, "path", 12)
    const input = await readJson(c, PathBodySchema)
    return c.json({ legs: await geo.path(input.mode, input.points, c.req.raw.signal) })
  })
  routes.post("/route/optimize", async (c) => {
    limiter.check(c.get("identity").id, "optimize", 12)
    const input = await readJson(c, OptimizeBodySchema)
    return c.json(await geo.optimize(input))
  })
  return routes
}
