import { describe, expect, it, vi } from "vitest"

// Count calls through to the real Node implementations: wall-clock thresholds are unreliable.
const calls = vi.hoisted(() => ({ derive: vi.fn(), compare: vi.fn() }))
vi.mock("node:crypto", async (loadOriginal) => {
  const original = await loadOriginal<typeof import("node:crypto")>()
  return {
    ...original,
    scrypt: (...args: Parameters<typeof original.scrypt>) => {
      calls.derive()
      return original.scrypt(...args)
    },
    timingSafeEqual: (...args: Parameters<typeof original.timingSafeEqual>) => {
      calls.compare()
      return original.timingSafeEqual(...args)
    },
  }
})

import { hashPassword, verifyPassword } from "./password"

describe("scrypt password storage", () => {
  it("uses a fresh 16-byte salt, preserves password bytes, and never skips the KDF or comparison on a miss", async () => {
    const password = " padded pAss 🔒 "
    const first = await hashPassword(password)
    const second = await hashPassword(password)
    expect(first).toMatch(/^scrypt\$[0-9a-f]{32}\$[0-9a-f]{128}$/)
    expect(first.split("$")[1]).not.toBe(second.split("$")[1])
    for (const [candidate, stored, expected] of [
      [password, first, true],
      [password.trim(), first, false],
      [password, undefined, false],
      [password, "bad record", false],
    ] as const) {
      calls.derive.mockClear()
      calls.compare.mockClear()
      expect(await verifyPassword(candidate, stored)).toBe(expected)
      expect(calls.derive).toHaveBeenCalledTimes(1)
      expect(calls.compare).toHaveBeenCalledTimes(1)
    }
  })
})
