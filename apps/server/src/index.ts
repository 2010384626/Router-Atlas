import { createServer } from "node:http"
import { resolve } from "node:path"
import { getRequestListener } from "@hono/node-server"
import { createApp } from "./app"
import { createDatabase } from "./db/client"
import { loadServerEnv } from "./env"
import { SERVER_DIRECTORY } from "./paths"

const env = loadServerEnv()
const database = createDatabase(env.DATABASE_URL)
const app = createApp({
  env,
  database,
  webDirectory: resolve(SERVER_DIRECTORY, "../web/dist"),
})
const server = createServer(getRequestListener(app.fetch))
app.collab.attach(server)
server.listen(env.PORT, () => {
  console.log(`[server] listening on http://localhost:${env.PORT}`)
})

let stopping = false
for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, async () => {
    if (stopping) return
    stopping = true
    const httpClosed = new Promise<void>((resolve) => server.close(() => resolve()))
    try {
      // server.close waits for upgraded sockets too. Stop accepting HTTP, drain direct
      // document operations, and close WebSockets before awaiting that callback.
      await app.collab.destroy()
      await httpClosed
      database.close()
      process.exitCode = 0
    } catch {
      console.error("[server] shutdown failed while persisting collaboration state")
      process.exitCode = 1
    }
  })
}
