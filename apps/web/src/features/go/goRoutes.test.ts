import { QueryClient } from "@tanstack/react-query"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { DayRoutesController } from "@/features/route/controller"
import { PATH_DEBOUNCE_MS } from "@/features/route/model"
import { day, pointA, pointB, pointC, response, trip } from "@/features/route/testFixtures"
import { selectGoDay } from "./selection"
import { goRouteSnapshot, goRouteUi } from "./useGoRoutes"

vi.mock("@/lib/api", () => ({ api: vi.fn() }))
let client: QueryClient
let controller: DayRoutesController
beforeEach(() => {
  vi.useFakeTimers()
  client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity, retry: false } } })
})
afterEach(() => {
  controller?.dispose()
  client.clear()
  vi.useRealTimers()
})

describe("execution-mode day selection and route binding", () => {
  it("defaults only an absent day parameter, not an empty or invalid explicit one", () => {
    const snapshot = trip([day("first"), day("second")])
    expect(selectGoDay(snapshot, null).day?.id).toBe("first")
    expect(selectGoDay(snapshot, "second").number).toBe(2)
    expect(selectGoDay(snapshot, "").day).toBeNull()
    expect(selectGoDay(snapshot, "deleted").day).toBeNull()
    expect(selectGoDay(trip([]), null).day).toBeNull()
  })

  it("requests only the URL-selected day and derives the next leg and total from the same result", async () => {
    const send = vi.fn(async (_mode, points) => response(points))
    controller = new DayRoutesController(client, send)
    const snapshot = trip([
      day("first", [pointA, pointB]),
      day("selected", [pointC, pointB, pointA]),
    ])
    const selected = goRouteSnapshot(snapshot, "selected")
    controller.update("trip", selected, goRouteUi, true)
    await vi.advanceTimersByTimeAsync(PATH_DEBOUNCE_MS + 1)
    expect(send).toHaveBeenCalledTimes(1)
    expect(send.mock.calls[0]?.[1]).toEqual([pointC, pointB, pointA])
    const routes = controller.read("trip", selected, goRouteUi, true)
    expect(Object.keys(routes.days)).toEqual(["selected"])
    expect(routes.current?.legs[0]?.fromId).toBe("selected-0")
    expect(routes.current?.legs[0]?.toId).toBe("selected-1")
    expect(routes.current?.total).toEqual({ distanceM: 1000, durationS: 120, estimate: false })
  })

  it("never falls back to another day's route when the chosen day is invalid or deleted", async () => {
    const send = vi.fn(async (_mode, points) => response(points))
    controller = new DayRoutesController(client, send)
    for (const missing of [null, "", "deleted"]) {
      const selected = goRouteSnapshot(trip(), missing)
      controller.update("trip", selected, goRouteUi, true)
      expect(controller.read("trip", selected, goRouteUi, true).current).toBeNull()
      await vi.advanceTimersByTimeAsync(PATH_DEBOUNCE_MS + 1)
    }
    expect(send).not.toHaveBeenCalled()
  })

  it("cancels selected-day work on deletion without requesting another day or applying late results", async () => {
    let finish: (value: unknown) => void = () => {}
    let signal: AbortSignal | undefined
    const send = vi.fn((_mode, _points, requestSignal: AbortSignal) => {
      signal = requestSignal
      return new Promise((resolve) => {
        finish = resolve
      })
    })
    controller = new DayRoutesController(client, send)
    const original = trip([day("selected"), day("other", [pointC, pointA])])
    controller.update("trip", goRouteSnapshot(original, "selected"), goRouteUi, true)
    await vi.advanceTimersByTimeAsync(PATH_DEBOUNCE_MS + 1)
    const removed = goRouteSnapshot(
      trip(original.days.filter((day) => day.id !== "selected")),
      "selected",
    )
    controller.update("trip", removed, goRouteUi, true)
    expect(signal?.aborted).toBe(true)
    finish(response([pointA, pointB, pointC]))
    await vi.advanceTimersByTimeAsync(PATH_DEBOUNCE_MS + 1)
    expect(send).toHaveBeenCalledTimes(1)
    expect(controller.read("trip", removed, goRouteUi, true).current).toBeNull()
    expect(client.getQueryCache().findAll({ queryKey: ["route-path"] })).toHaveLength(0)
  })

  it("makes no path request for zero or one place", async () => {
    const send = vi.fn(async (_mode, points) => response(points))
    controller = new DayRoutesController(client, send)
    for (const points of [[], [pointA]]) {
      controller.update("trip", goRouteSnapshot(trip([day("one", points)]), "one"), goRouteUi, true)
      await vi.advanceTimersByTimeAsync(PATH_DEBOUNCE_MS + 1)
    }
    expect(send).not.toHaveBeenCalled()
  })
})
