import { afterEach, describe, expect, it } from "vitest"
import { createApp } from "../app"
import { createDatabase, type ServerDatabase } from "../db/client"
import { parseServerEnv } from "../env"

let database: ServerDatabase | undefined
afterEach(() => database?.close())

describe("GET /api/health", () => {
  it("reports ok with the package version", async () => {
    database = createDatabase(":memory:")
    const env = parseServerEnv({
      NODE_ENV: "test",
      SESSION_SECRET: "test-secret-for-health-at-least-32-characters",
    })
    const res = await createApp({ env, database }).request("/api/health")
    expect(res.status).toBe(200)
    const body = (await res.json()) as { ok: boolean; version: string }
    expect(body.ok).toBe(true)
    expect(body.version).toMatch(/^\d+\.\d+\.\d+/)
  })
})
