import { codePointLength, LIMITS, ResolveBatchBodySchema } from "@route-atlas/core"
import { Hono } from "hono"
import { z } from "zod"
import type { AppEnv } from "../auth/types"
import type { GeoService } from "../geo/service"
import { ApiError } from "../lib/errors"
import type { SlidingWindowRateLimiter } from "../lib/rateLimit"
import { readJson } from "../lib/validation"

const Text = z
  .string()
  .trim()
  .min(1)
  .refine((value) => codePointLength(value) <= LIMITS.titleMax)
const Latitude = z.string().trim().min(1).transform(Number).pipe(z.number().min(-90).max(90))
const Longitude = z.string().trim().min(1).transform(Number).pipe(z.number().min(-180).max(180))
const SuggestQuery = z
  .object({ q: Text, region: Text.optional(), lat: Latitude.optional(), lng: Longitude.optional() })
  .refine((query) => (query.lat === undefined) === (query.lng === undefined))
const ReverseQuery = z.object({ lat: Latitude, lng: Longitude })

function query<T>(schema: z.ZodType<T>, value: unknown): T {
  const parsed = schema.safeParse(value)
  if (!parsed.success) throw new ApiError(400, "INVALID_REQUEST", "Invalid geographic query")
  return parsed.data
}

export interface GeoRouteDependencies {
  geo: GeoService
  limiter: SlidingWindowRateLimiter
}

export function createGeoRoutes({ geo, limiter }: GeoRouteDependencies) {
  const routes = new Hono<AppEnv>()
  routes.get("/geo/suggest", async (c) => {
    limiter.check(c.get("identity").id, "suggest", 60)
    const input = query(SuggestQuery, c.req.query())
    const near =
      input.lat !== undefined && input.lng !== undefined
        ? { lat: input.lat, lng: input.lng }
        : undefined
    return c.json(await geo.suggest(input.q, { region: input.region, near }))
  })
  routes.get("/geo/reverse", async (c) => {
    limiter.check(c.get("identity").id, "reverse", 60)
    return c.json(await geo.reverse(query(ReverseQuery, c.req.query())))
  })
  routes.post("/geo/resolve-batch", async (c) => {
    limiter.check(c.get("identity").id, "resolve-batch", 6)
    const input = await readJson(c, ResolveBatchBodySchema)
    return c.json(await geo.resolveBatch(input.lines, input.region))
  })
  routes.get("/geo/regions", async (c) => {
    // City lookup shares the suggest budget because both power autocomplete.
    limiter.check(c.get("identity").id, "suggest", 60)
    return c.json(await geo.regions(query(z.object({ q: Text }), c.req.query()).q))
  })
  return routes
}
