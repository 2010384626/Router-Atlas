import { Hono } from "hono"
import { healthRoutes } from "./routes/health"

/** 组装 HTTP 应用。单独导出，便于集成测试直接调用 app.request()。 */
export function createApp() {
  const app = new Hono().basePath("/api")
  app.route("/", healthRoutes)
  return app
}
