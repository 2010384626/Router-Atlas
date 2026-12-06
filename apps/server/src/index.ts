import { serve } from "@hono/node-server"
import { createApp } from "./app"
import { createDatabase } from "./db/client"
import { loadServerEnv } from "./env"

const env = loadServerEnv()
const database = createDatabase(env.DATABASE_URL)
const app = createApp({ env, database })

const server = serve({ fetch: app.fetch, port: env.PORT }, (info) => {
  console.log(`[server] listening on http://localhost:${info.port}`)
})

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => {
    server.close(() => {
      database.close()
      process.exit(0)
    })
  })
}
