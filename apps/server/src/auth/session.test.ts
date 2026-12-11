import { Hono } from "hono"
import { describe, expect, it } from "vitest"
import { parseServerEnv } from "../env"
import { SessionManager } from "./session"

describe("production session Cookie transport policy", () => {
  it.each([
    ["http://localhost", false],
    ["http://localhost:8787", false],
    ["http://127.0.0.1", false],
    ["http://127.9.8.7", false],
    ["http://[::1]", false],
    ["https://localhost", true],
    ["https://127.0.0.1", true],
    ["https://route-atlas.example", true],
  ] as const)("derives Secure only from trusted production config: %s", async (origin, secure) => {
    const manager = new SessionManager(
      parseServerEnv({
        NODE_ENV: "production",
        PUBLIC_ORIGIN: origin,
        SESSION_SECRET: "session-test-secret-at-least-32-characters",
      }),
    )
    const app = new Hono().post("/session", async (c) => {
      await manager.set(c, { id: "fixture-user", isGuest: true })
      return c.json({ ok: true })
    })
    // Both the actual request URL and proxy/Host headers are deliberately untrusted.
    for (const hostname of ["localhost", "127.0.0.1", "attacker.example"]) {
      const response = await app.request(`http://${hostname}/session`, {
        method: "POST",
        headers: {
          host: hostname,
          "x-forwarded-host": "localhost",
          "x-forwarded-proto": "http",
          forwarded: "host=localhost;proto=http",
        },
      })
      const cookie = response.headers.get("set-cookie") ?? ""
      expect(response.status).toBe(200)
      expect(cookie.includes("; Secure")).toBe(secure)
      expect(cookie).toContain("; HttpOnly")
      expect(cookie).toContain("; SameSite=Lax")
      expect(cookie).toContain("; Path=/")
      expect(cookie).not.toContain("; Domain=")
    }
  })
})
