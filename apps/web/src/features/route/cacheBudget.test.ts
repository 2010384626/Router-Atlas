import { QueryClient } from "@tanstack/react-query"
import { afterEach, describe, expect, it } from "vitest"
import { prunePathCache } from "./cacheBudget"
import { pathKey } from "./model"
import { day, pointA, pointB, pointC, response } from "./testFixtures"

const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } })
afterEach(() => client.clear())

describe("browser path cache budget", () => {
  it("prefers current pairs over newer history and evicts complete entries within a byte budget", () => {
    const first = { leg: response([pointA, pointB]).legs[0] }
    const second = { leg: response([pointB, pointC]).legs[0] }
    client.setQueryData(pathKey("driving", pointA, pointB), first, { updatedAt: 1 })
    client.setQueryData(pathKey("driving", pointB, pointC), second, { updatedAt: 2 })
    client.setQueryData(["trips"], ["unrelated"])
    const result = prunePathCache(client, day("one", [pointA, pointB]), {
      entries: 500,
      bytes: JSON.stringify(first).length,
    })
    expect(result).toEqual({ entries: 1, bytes: JSON.stringify(first).length })
    expect(client.getQueryData(pathKey("driving", pointA, pointB))).toEqual(first)
    expect(client.getQueryData(pathKey("driving", pointB, pointC))).toBeUndefined()
    expect(client.getQueryData(["trips"])).toEqual(["unrelated"])
  })

  it("keeps the newest refreshed history when no day is active", () => {
    client.setQueryData(
      pathKey("driving", pointA, pointB),
      { leg: response([pointA, pointB]).legs[0] },
      { updatedAt: 1 },
    )
    client.setQueryData(
      pathKey("driving", pointB, pointC),
      { leg: response([pointB, pointC]).legs[0] },
      { updatedAt: 2 },
    )
    expect(prunePathCache(client, undefined, { entries: 1, bytes: 100_000 }).entries).toBe(1)
    expect(client.getQueryData(pathKey("driving", pointB, pointC))).toBeDefined()
  })

  it("does not exempt an oversized current geometry from the hard budget", () => {
    client.setQueryData(pathKey("driving", pointA, pointB), {
      leg: response([pointA, pointB]).legs[0],
    })
    expect(prunePathCache(client, day(), { entries: 500, bytes: 1 })).toEqual({
      entries: 0,
      bytes: 0,
    })
  })
})
