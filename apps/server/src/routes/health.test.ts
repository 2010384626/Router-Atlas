import { describe, expect, it } from "vitest"
import { createApp } from "../app"

describe("GET /api/health", () => {
  it("reports ok with the package version", async () => {
    const res = await createApp().request("/api/health")
    expect(res.status).toBe(200)
    const body = (await res.json()) as { ok: boolean; version: string }
    expect(body.ok).toBe(true)
    expect(body.version).toMatch(/^\d+\.\d+\.\d+/)
  })
})
