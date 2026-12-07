import { QueryClient } from "@tanstack/react-query"
import { afterEach, describe, expect, it } from "vitest"
import { deriveDayRoute, pathKey } from "./model"
import { shareDayRoute } from "./sharing"
import { day, pointA, pointB, response } from "./testFixtures"

const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } })
afterEach(() => client.clear())
const options = {
  now: Date.now(),
  preview: false,
  loading: false,
  offline: false,
  target: false,
  blocked: false,
  quota: false,
}

describe("day route structural sharing", () => {
  it("reuses unchanged fallback values and cached geometry, without sharing changed status or numbers", () => {
    const current = day()
    const first = deriveDayRoute(client, "trip", current, options)
    expect(shareDayRoute(first, deriveDayRoute(client, "trip", current, options))).toBe(first)
    const loading = deriveDayRoute(client, "trip", current, { ...options, loading: true })
    expect(shareDayRoute(first, loading)).toBe(loading)
    client.setQueryData(pathKey(current.mode, pointA, pointB), {
      leg: response([pointA, pointB]).legs[0],
    })
    const road = deriveDayRoute(client, "trip", current, options)
    expect(shareDayRoute(first, road)).toBe(road)
    expect(shareDayRoute(road, deriveDayRoute(client, "trip", current, options))).toBe(road)
    const otherTrip = deriveDayRoute(client, "other", current, options)
    expect(shareDayRoute(road, otherTrip)).toBe(otherTrip)
  })
})
