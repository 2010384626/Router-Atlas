import { describe, expect, it } from "vitest"
import { ERROR_CODES, isErrorCode } from "./errors"
import { ErrorBodySchema, ERROR_CODES as schemaCodes, isErrorCode as schemaGuard } from "./schema"

describe("dependency-free error vocabulary", () => {
  it("preserves the schema public exports used by the copy checker and server", () => {
    expect(schemaCodes).toBe(ERROR_CODES)
    expect(schemaGuard).toBe(isErrorCode)
    for (const code of ERROR_CODES) {
      expect(isErrorCode(code)).toBe(true)
      expect(ErrorBodySchema.safeParse({ error: { code, message: "diagnostic" } }).success).toBe(
        true,
      )
    }
  })

  it.each([undefined, null, false, 0, {}, [], "", "unauthorized", "NEW_UNKNOWN_CODE", "toString"])(
    "rejects unknown value %j",
    (value) => {
      expect(isErrorCode(value)).toBe(false)
    },
  )
})
