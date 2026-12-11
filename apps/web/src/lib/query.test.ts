import type { Me } from "@route-atlas/core"
import { QueryObserver } from "@tanstack/react-query"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

vi.mock("./i18n", () => ({ i18n: { resolvedLanguage: "en" } }))

const oldMe: Me = {
  id: "old-user",
  nickname: "Traveler 1000",
  color: 1,
  isGuest: true,
  username: null,
}
const newMe: Me = {
  id: "new-user",
  nickname: "Traveler 2000",
  color: 2,
  isGuest: true,
  username: null,
}
const oldTrips = [{ id: "private-trip", title: "Private trip" }]
const cleanup: Array<() => void> = []

beforeEach(() => {
  vi.resetModules()
})

afterEach(() => {
  for (const dispose of cleanup.splice(0)) dispose()
  vi.unstubAllGlobals()
})

describe("guest identity cache integration", () => {
  it("updates an infinitely fresh me cache and clears old trip data before refetching it", async () => {
    const fetchMock = vi.fn(async (url: string) => {
      if (url === "/api/auth/guest") return Response.json(newMe)
      if (url === "/api/trips") return Response.json([])
      return Response.json(
        { error: { code: "NOT_FOUND", message: "Not a member" } },
        { status: 404 },
      )
    })
    vi.stubGlobal("fetch", fetchMock)
    const { queryClient } = await import("./query")
    const { api, ensureGuest } = await import("./api")
    cleanup.push(() => queryClient.clear())
    queryClient.setQueryData(["me"], oldMe)
    queryClient.setQueryData(["trips"], oldTrips)
    queryClient.setQueryData(["trip", "private-trip"], oldTrips[0])
    queryClient.setQueryData(["local-trip", "private-trip"], { stopCount: 6 })
    queryClient.setQueryData(["geo", "regions", "Chengdu"], [{ name: "Chengdu" }])
    const list = new QueryObserver(queryClient, {
      queryKey: ["trips"],
      queryFn: ({ signal }) => api("/trips", { signal }),
      staleTime: Infinity,
    })
    const detail = new QueryObserver(queryClient, {
      queryKey: ["trip", "private-trip"],
      queryFn: ({ signal }) => api("/trips/private-trip", { signal }),
      staleTime: Infinity,
    })
    const observedList: unknown[] = []
    const observedDetail: unknown[] = []
    cleanup.push(list.subscribe((value) => observedList.push(value.data)))
    cleanup.push(detail.subscribe((value) => observedDetail.push(value.data)))
    await ensureGuest()
    expect(queryClient.getQueryData(["me"])).toEqual(newMe)
    expect(observedList).toContain(undefined)
    expect(observedDetail).toContain(undefined)
    await vi.waitFor(() => {
      expect(queryClient.getQueryData(["trips"])).toEqual([])
      expect(queryClient.getQueryState(["trip", "private-trip"])?.status).toBe("error")
    })
    expect(queryClient.getQueryData(["trip", "private-trip"])).toBeUndefined()
    expect(queryClient.getQueryData(["local-trip", "private-trip"])).toBeUndefined()
    expect(queryClient.getQueryData(["geo", "regions", "Chengdu"])).toEqual([{ name: "Chengdu" }])
  })

  it("refreshes profile fields but keeps trip caches when guest returns the same identity", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({ ...oldMe, nickname: "Changed name" })),
    )
    const { queryClient } = await import("./query")
    const { ensureGuest } = await import("./api")
    cleanup.push(() => queryClient.clear())
    queryClient.setQueryData(["me"], oldMe)
    queryClient.setQueryData(["trips"], oldTrips)
    queryClient.setQueryData(["trip", "private-trip"], oldTrips[0])
    await ensureGuest()
    expect(queryClient.getQueryData<Me>(["me"])?.nickname).toBe("Changed name")
    expect(queryClient.getQueryData(["trips"])).toEqual(oldTrips)
    expect(queryClient.getQueryData(["trip", "private-trip"])).toEqual(oldTrips[0])
  })

  it("populates the first identity without resetting requests already loading on startup", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json(newMe)),
    )
    const { queryClient } = await import("./query")
    const { ensureGuest } = await import("./api")
    cleanup.push(() => queryClient.clear())
    const reset = vi.spyOn(queryClient, "resetQueries")
    await ensureGuest()
    expect(queryClient.getQueryData(["me"])).toEqual(newMe)
    expect(reset).not.toHaveBeenCalled()
  })

  it("does not replace identity or clear caches when guest creation fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({ error: { code: "INTERNAL" } }, { status: 500 })),
    )
    const { queryClient } = await import("./query")
    const { ensureGuest } = await import("./api")
    cleanup.push(() => queryClient.clear())
    queryClient.setQueryData(["me"], oldMe)
    queryClient.setQueryData(["trips"], oldTrips)
    await expect(ensureGuest()).rejects.toMatchObject({ code: "INTERNAL" })
    expect(queryClient.getQueryData(["me"])).toEqual(oldMe)
    expect(queryClient.getQueryData(["trips"])).toEqual(oldTrips)
  })
})
