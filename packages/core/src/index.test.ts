import { describe, expect, it } from "vitest"
import { CORE_SCHEMA_VERSION } from "./index"

describe("core", () => {
  it("exposes the trip document schema version", () => {
    expect(CORE_SCHEMA_VERSION).toBe(1)
  })
})
