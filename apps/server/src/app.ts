import { Hono } from "hono"
import { bodyLimit } from "hono/body-limit"
import { sessionMiddleware } from "./auth/middleware"
import { SessionManager } from "./auth/session"
import type { AppEnv } from "./auth/types"
import { CollaborationServer } from "./collab/hocuspocus"
import type { ServerDatabase } from "./db/client"
import type { ServerEnv } from "./env"
import { createGeoService, type GeoService } from "./geo/service"
import { ApiError } from "./lib/errors"
import { SlidingWindowRateLimiter } from "./lib/rateLimit"
import { createAuthRoutes } from "./routes/auth"
import { createGeoRoutes } from "./routes/geo"
import { healthRoutes } from "./routes/health"
import { createMeRoutes } from "./routes/me"
import { createRouteRoutes } from "./routes/route"
import { createTripRoutes } from "./routes/trips"

export interface AppOptions {
  env: ServerEnv
  database: ServerDatabase
  geo?: GeoService
  now?: () => number
  collab?: CollaborationServer
}

/** 组装 HTTP 应用。单独导出，便于集成测试直接调用 app.request()。 */
export function createApp({
  env,
  database,
  geo: providedGeo,
  now = Date.now,
  collab: providedCollab,
}: AppOptions) {
  const app = new Hono<AppEnv>().basePath("/api")
  const sessions = new SessionManager(env, now)
  const limiter = new SlidingWindowRateLimiter(now)
  const geo = providedGeo ?? createGeoService(database, env, { now })
  const identity = { env, database, sessions, now }
  const collab = providedCollab ?? new CollaborationServer({ env, database, now })

  app.onError((error, c) => {
    if (error instanceof ApiError) {
      return c.json({ error: { code: error.code, message: error.message } }, error.status)
    }
    // Do not log thrown URLs, query values, cookies, tokens, or arbitrary upstream payloads.
    console.error("[server] unhandled request failure")
    return c.json({ error: { code: "INTERNAL", message: "Internal server error" } }, 500)
  })
  app.notFound((c) => c.json({ error: { code: "NOT_FOUND", message: "Resource not found" } }, 404))
  app.use("*", async (c, next) => {
    c.header("Cache-Control", "no-store")
    await next()
  })
  app.use(
    "*",
    bodyLimit({
      maxSize: 64 * 1024,
      onError: () => {
        throw new ApiError(413, "PAYLOAD_TOO_LARGE", "Request body is too large")
      },
    }),
  )
  app.route("/", healthRoutes)
  app.route("/", createAuthRoutes(identity))
  app.use("*", sessionMiddleware(database, sessions, now))
  app.route("/", createMeRoutes(identity))
  app.route("/", createTripRoutes({ ...identity, collab }))
  app.route("/", createGeoRoutes({ geo, limiter }))
  app.route("/", createRouteRoutes({ geo, limiter }))
  return Object.assign(app, { collab })
}
