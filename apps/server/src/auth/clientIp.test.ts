import { once } from "node:events"
import { createServer } from "node:http"
import { getRequestListener } from "@hono/node-server"
import { expect, it } from "vitest"
import { createApp } from "../app"
import { createDatabase } from "../db/client"
import { parseServerEnv } from "../env"

it.each([undefined, "192.0.2.33", "::ffff:127.0.0.1", "localhost"])(
  "rate limits register + login by the real peer or one configured proxy (%s)",
  async (proxy) => {
    let clock = Date.now()
    const env = parseServerEnv({
      NODE_ENV: "test",
      SESSION_SECRET: "client-ip-test-fixture-at-least-32-chars",
      AUTH_TRUSTED_PROXY: proxy,
    })
    const database = createDatabase(":memory:")
    const app = createApp({ env, database, now: () => clock })
    const server = createServer(getRequestListener(app.fetch))
    try {
      server.listen(0, "127.0.0.1")
      await once(server, "listening")
      const addr = server.address()
      if (!addr || typeof addr === "string") throw new Error("Expected TCP port")
      const base = `http://127.0.0.1:${addr.port}/api/auth`
      const send = (action: string, ip: string, extraHeaders?: Record<string, string>) =>
        fetch(`${base}/${action}`, {
          method: "POST",
          body: "{}",
          headers: { "content-type": "application/json", "x-forwarded-for": ip, ...extraHeaders },
        })
      for (let i = 0; i < 10; i++) {
        const register = i % 2 === 0
        const result = await send(
          register ? "register" : "login",
          i % 2 === 0 ? "192.0.2.1" : "::ffff:c000:201",
          { "x-real-ip": `192.0.2.${i}`, forwarded: `for=192.0.2.${i}`, cookie: `ra_session=${i}` },
        )
        expect(result.status).toBe(register ? 400 : 401)
      }
      const limited = await send("register", "192.0.2.1")
      expect(limited.status).toBe(429)
      expect(await limited.json()).toMatchObject({ error: { code: "RATE_LIMITED" } })
      const trusted = proxy === "localhost" || proxy === "::ffff:127.0.0.1"
      expect((await send("login", "192.0.2.2")).status).toBe(trusted ? 401 : 429)
      // A list or non-IP is never an independent bucket, even from the trusted hop.
      if (trusted) {
        for (let i = 0; i < 10; i++)
          expect((await send("login", `192.0.2.${i}, 192.0.2.1`)).status).toBe(401)
        expect((await send("login", "not-an-ip")).status).toBe(429)
      }
      clock += 60_000
      expect((await send("register", "192.0.2.1")).status).toBe(400)
    } finally {
      await app.collab.destroy()
      await new Promise<void>((resolve) => server.close(() => resolve()))
      database.close()
    }
  },
)
