import { describe, expect, it } from "vitest"
import { parseServerEnv } from "./env"

describe("server environment", () => {
  const base = { SESSION_SECRET: "test-environment-secret-of-sufficient-length" }
  it("defaults to mock geographic services and validates numeric limits", () => {
    expect(parseServerEnv(base)).toMatchObject({
      GEO_PROVIDER: "mock",
      PORT: 8787,
      GEO_DAILY_LIMIT_SUGGEST: 800,
      GEO_DAILY_LIMIT_REVERSE: 800,
      GEO_DAILY_LIMIT_MATRIX_PAIRS: 4000,
    })
    expect(parseServerEnv({ ...base, GEO_DAILY_LIMIT_SUGGEST: "0" }).GEO_DAILY_LIMIT_SUGGEST).toBe(
      0,
    )
    expect(() => parseServerEnv({ ...base, PORT: "NaN" })).toThrow("PORT")
    expect(() => parseServerEnv({ ...base, GEO_DAILY_LIMIT_REVERSE: "-1" })).toThrow(
      "GEO_DAILY_LIMIT_REVERSE",
    )
  })
  it("requires secrets, signed Tencent credentials and an origin-only public URL", () => {
    expect(() => parseServerEnv({ SESSION_SECRET: "do-not-log-me" })).toThrow("SESSION_SECRET")
    expect(() => parseServerEnv({ SESSION_SECRET: "do-not-log-me" })).not.toThrow("do-not-log-me")
    expect(() => parseServerEnv({ ...base, GEO_PROVIDER: "tencent" })).toThrow(
      "TENCENT_WS_KEY, TENCENT_WS_SK",
    )
    expect(() => parseServerEnv({ ...base, PUBLIC_ORIGIN: "https://example.com/path" })).toThrow(
      "PUBLIC_ORIGIN",
    )
    expect(() => parseServerEnv({ ...base, PUBLIC_ORIGIN: "ftp://example.com" })).toThrow(
      "PUBLIC_ORIGIN",
    )
    expect(parseServerEnv({ ...base, PUBLIC_ORIGIN: "https://example.com/" }).PUBLIC_ORIGIN).toBe(
      "https://example.com",
    )
  })
})
