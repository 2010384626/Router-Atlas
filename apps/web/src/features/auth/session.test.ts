import type { Me } from "@route-atlas/core"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

vi.mock("@/lib/i18n", () => ({ i18n: { resolvedLanguage: "en" } }))

const guest = { id: "guest", isGuest: true, username: null, nickname: "Traveler", color: 3 }
const account = {
  id: "account",
  isGuest: false,
  username: "traveler",
  nickname: "Traveler",
  color: 5,
}
const credentials = { username: "traveler", password: "example-passphrase" }
const cleanups: (() => void)[] = []

beforeEach(() => vi.resetModules())
afterEach(() => {
  for (const cleanup of cleanups.splice(0)) cleanup()
  vi.unstubAllGlobals()
})

async function setup(previous: Me = guest) {
  const { queryClient } = await import("@/lib/query")
  cleanups.push(() => queryClient.clear())
  queryClient.setQueryData(["me"], previous)
  queryClient.setQueryData(["trips"], [{ id: "private" }])
  queryClient.setQueryData(["trip", "private"], { role: "owner" })
  queryClient.setQueryData(["local-trip", "private"], { stopCount: 1 })
  const signal = vi.fn()
  vi.stubGlobal("localStorage", { setItem: signal })
  return { queryClient, signal, ...(await import("./session")) }
}

describe("session changes", () => {
  it.each(["login", "register"] as const)(
    "adopts the %s identity and rechecks membership even with the same uid",
    async (mode) => {
      const next = mode === "login" ? account : { ...account, id: guest.id }
      const { queryClient, authenticate, signal } = await setup()
      vi.stubGlobal(
        "fetch",
        vi.fn(async (url: string) => Response.json(url === "/api/auth/guest" ? guest : next)),
      )
      expect(await authenticate(mode, credentials)).toEqual(next)
      expect(queryClient.getQueryData(["me"])).toEqual(next)
      for (const key of [["trips"], ["trip", "private"], ["local-trip", "private"]])
        expect(queryClient.getQueryData(key)).toBeUndefined()
      expect(signal).toHaveBeenCalledTimes(1)
      expect(JSON.stringify(signal.mock.calls)).not.toContain(next.username)
    },
  )

  it("retains the guest and their authorized data on a failed login", async () => {
    const { queryClient, authenticate, signal } = await setup()
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) =>
        url === "/api/auth/guest"
          ? Response.json(guest)
          : Response.json({ error: { code: "INVALID_CREDENTIALS" } }, { status: 401 }),
      ),
    )
    await expect(authenticate("login", credentials)).rejects.toMatchObject({
      code: "INVALID_CREDENTIALS",
    })
    expect(queryClient.getQueryData(["me"])).toEqual(guest)
    expect(queryClient.getQueryData(["trip", "private"])).toEqual({ role: "owner" })
    expect(signal).not.toHaveBeenCalled()
  })

  it.each([true, false])(
    "never keeps account data after logout (guest bootstrap succeeds: %s)",
    async (ok) => {
      const { queryClient, signOut, signal } = await setup(account)
      vi.stubGlobal(
        "fetch",
        vi.fn(async (url: string) => {
          if (url === "/api/auth/logout") return new Response(null, { status: 204 })
          if (ok) return Response.json(guest)
          throw new TypeError("network unavailable")
        }),
      )
      await signOut()
      expect(queryClient.getQueryData(["me"])).toEqual(ok ? guest : undefined)
      expect(queryClient.getQueryData(["trips"])).toBeUndefined()
      expect(queryClient.getQueryData(["trip", "private"])).toBeUndefined()
      expect(signal).toHaveBeenCalledTimes(1)
    },
  )
})
