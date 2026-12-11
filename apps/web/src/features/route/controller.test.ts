import type { LatLng } from "@route-atlas/core"
import { QueryClient } from "@tanstack/react-query"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { DayRoutesController, type PathTransport } from "./controller"
import {
  PATH_BACKOFF_MS,
  PATH_DEBOUNCE_MS,
  PATH_TIMEOUT_MS,
  type PathCacheEntry,
  pathKey,
} from "./model"
import { day, idleUi, pointA, pointB, pointC, response, trip } from "./testFixtures"

vi.mock("@/lib/api", () => ({ api: vi.fn() }))
let client: QueryClient
const controllers: DayRoutesController[] = []
beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date("2026-12-07T02:00:00Z"))
  client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity, retry: false } } })
})
afterEach(() => {
  for (const controller of controllers.splice(0)) controller.dispose()
  client.clear()
  vi.useRealTimers()
})
function setup(send: PathTransport = async (_mode, points) => response(points)) {
  const transport = vi.fn(send)
  const controller = new DayRoutesController(client, transport)
  controllers.push(controller)
  return { controller, transport }
}
const settle = () => vi.advanceTimersByTimeAsync(PATH_DEBOUNCE_MS + 1)

describe("day route controller", () => {
  it("bounds retained pair caches across trips while keeping the current day's geometry", async () => {
    for (let index = 0; index < 505; index++) {
      const from = { lat: 25 + index / 1000, lng: 105 }
      const to = { lat: 26 + index / 1000, lng: 106 }
      client.setQueryData(pathKey("driving", from, to), { leg: response([from, to]).legs[0] })
    }
    const { controller } = setup()
    const snapshot = trip()
    controller.update("trip", snapshot, idleUi, true)
    await settle()
    expect(client.getQueryCache().findAll({ queryKey: ["route-path"] }).length).toBeLessThanOrEqual(
      500,
    )
    expect(controller.read("trip", snapshot, idleUi, true).current?.status).toBe("road")
    expect(client.getQueryData(pathKey("driving", pointA, pointB))).toBeDefined()
  })

  it("debounces only the current day; unchanged snapshots and cache-only revisits issue no requests", async () => {
    const { controller, transport } = setup()
    const snapshot = trip([day(), day("two", [pointB, pointA])])
    controller.update("trip", snapshot, idleUi, true)
    expect(controller.read("trip", snapshot, idleUi, true).current?.status).toBe("loading")
    await vi.advanceTimersByTimeAsync(399)
    expect(transport).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(2)
    expect(transport).toHaveBeenCalledTimes(1)
    expect(controller.read("trip", snapshot, idleUi, true).current?.status).toBe("road")
    controller.update("trip", structuredClone(snapshot), idleUi, true)
    await settle()
    expect(transport).toHaveBeenCalledTimes(1)
    const ui = { ...idleUi, focusedDayId: "two" }
    controller.update("trip", snapshot, ui, true)
    await settle()
    expect(transport).toHaveBeenCalledTimes(2)
    controller.update("trip", snapshot, idleUi, true)
    await settle()
    expect(transport).toHaveBeenCalledTimes(2)
  })

  it("reuses unchanged directed pairs immediately when appending, and merges shape and numbers once ready", async () => {
    const { controller, transport } = setup()
    const initial = trip([day("one", [pointA, pointB])])
    controller.update("trip", initial, idleUi, true)
    await settle()
    const snapshot = trip()
    controller.update("trip", snapshot, idleUi, true)
    const pending = controller.read("trip", snapshot, idleUi, true).current
    expect(pending?.legs.map(({ leg }) => leg.geometrySource)).toEqual(["road", "unavailable"])
    expect(pending?.total.estimate).toBe(true)
    await settle()
    expect(transport).toHaveBeenCalledTimes(2)
    expect(controller.read("trip", snapshot, idleUi, true).current?.total).toEqual({
      distanceM: 1000,
      durationS: 120,
      estimate: false,
    })
  })

  it("makes no request throughout drag and restores valid cache on cancel without a special refetch", async () => {
    const { controller, transport } = setup()
    const snapshot = trip()
    controller.update("trip", snapshot, idleUi, true)
    await settle()
    const before = controller.read("trip", snapshot, idleUi, true).current
    const dragging = {
      ...idleUi,
      dragPreview: { stopId: "one-0", groups: { one: ["one-1", "one-0", "one-2"] } },
    }
    controller.update("trip", snapshot, dragging, true)
    expect(controller.read("trip", snapshot, dragging, true).current?.status).toBe("preview")
    await vi.advanceTimersByTimeAsync(5_000)
    controller.update("trip", snapshot, idleUi, true)
    await settle()
    expect(transport).toHaveBeenCalledTimes(1)
    expect(controller.read("trip", snapshot, idleUi, true).current?.legs).toEqual(before?.legs)
    controller.update("trip", snapshot, dragging, true)
    const reordered = trip([
      {
        ...day(),
        stops: [day().stops[1], day().stops[0], day().stops[2]].filter((s) => s !== undefined),
      },
    ])
    controller.update("trip", reordered, idleUi, true)
    await settle()
    expect(transport).toHaveBeenCalledTimes(2)
  })

  it("cancels the active transport on drag, and a response ignoring abort cannot repopulate the cache", async () => {
    let finish: (value: unknown) => void = () => {}
    let signal: AbortSignal | undefined
    const { controller, transport } = setup((_mode, _points, abort) => {
      signal = abort
      return new Promise((resolve) => {
        finish = resolve
      })
    })
    const snapshot = trip()
    controller.update("trip", snapshot, idleUi, true)
    await settle()
    controller.update(
      "trip",
      snapshot,
      { ...idleUi, dragPreview: { stopId: "one-0", groups: { one: ["one-0", "one-1", "one-2"] } } },
      true,
    )
    expect(signal?.aborted).toBe(true)
    finish(response([pointA, pointB, pointC]))
    await settle()
    expect(transport).toHaveBeenCalledTimes(1)
    expect(client.getQueryData(pathKey("driving", pointA, pointB))).toBeUndefined()
    controller.update("trip", snapshot, idleUi, true)
    await settle()
    expect(transport).toHaveBeenCalledTimes(1)
  })

  it("rejects obsolete mode/day/deletion/unmount results even when the transport ignores abort", async () => {
    const pending: Array<{
      points: LatLng[]
      signal: AbortSignal
      resolve: (value: unknown) => void
    }> = []
    const { controller } = setup(
      (_mode, points, signal) =>
        new Promise((resolve) => pending.push({ points, signal, resolve })),
    )
    const original = trip()
    controller.update("trip", original, idleUi, true)
    await settle()
    const walking = trip([{ ...day(), mode: "walking" }])
    controller.update("trip", walking, idleUi, true)
    await settle()
    expect(pending[0]?.signal.aborted).toBe(true)
    pending[0]?.resolve(response(pending[0].points))
    pending[1]?.resolve(response(pending[1].points))
    await vi.advanceTimersByTimeAsync(0)
    expect(client.getQueryData(pathKey("driving", pointA, pointB))).toBeUndefined()
    expect(controller.read("trip", walking, idleUi, true).current?.status).toBe("road")
    controller.update("trip", original, idleUi, true)
    await settle()
    controller.update("trip", trip([]), idleUi, true)
    pending[2]?.resolve(response(pending[2].points))
    await vi.advanceTimersByTimeAsync(0)
    expect(client.getQueryData(pathKey("driving", pointA, pointB))).toBeUndefined()
    controller.update("trip", original, idleUi, true)
    await settle()
    controller.dispose()
    pending[3]?.resolve(response(pending[3].points))
    await vi.advanceTimersByTimeAsync(0)
    expect(client.getQueryData(pathKey("driving", pointA, pointB))).toBeUndefined()
  })

  it("enforces a 65s deadline and 60s manual retry cooldown, without polling", async () => {
    const { controller, transport } = setup(() => new Promise(() => {}))
    const snapshot = trip()
    controller.update("trip", snapshot, idleUi, true)
    await settle()
    await vi.advanceTimersByTimeAsync(PATH_TIMEOUT_MS)
    expect(controller.read("trip", snapshot, idleUi, true).current).toMatchObject({
      status: "schematic",
      loading: false,
      canRetry: false,
      reasons: ["upstream"],
    })
    controller.retry()
    await settle()
    expect(transport).toHaveBeenCalledTimes(1)
    await vi.advanceTimersByTimeAsync(PATH_BACKOFF_MS)
    expect(controller.read("trip", snapshot, idleUi, true).current?.canRetry).toBe(true)
    expect(transport).toHaveBeenCalledTimes(1)
    controller.retry()
    controller.retry()
    await settle()
    expect(transport).toHaveBeenCalledTimes(2)
  })

  it("stops automatic same-mode quota requests for the Shanghai day, but allows other modes and recovery", async () => {
    let restored = false
    const { controller, transport } = setup(async (_mode, points) =>
      restored
        ? response(points)
        : {
            legs: points.slice(1).map(() => ({
              geometrySource: "unavailable",
              source: "estimate",
              path: null,
              distanceM: 20,
              durationS: 10,
              reason: "quota",
            })),
          },
    )
    const snapshot = trip()
    controller.update("trip", snapshot, idleUi, true)
    await settle()
    const other = trip([day("two", [pointC, pointA])])
    controller.update("trip", other, idleUi, true)
    await vi.advanceTimersByTimeAsync(300_000)
    expect(transport).toHaveBeenCalledTimes(1)
    expect(controller.read("trip", other, idleUi, true).current?.reasons).toContain("quota")
    const walking = trip([{ ...day(), mode: "walking" }])
    controller.update("trip", walking, idleUi, true)
    await settle()
    expect(transport).toHaveBeenCalledTimes(2)
    restored = true
    controller.update("trip", snapshot, idleUi, true)
    controller.retry()
    await settle()
    expect(transport).toHaveBeenCalledTimes(3)
    expect(controller.read("trip", snapshot, idleUi, true).current?.status).toBe("road")
  })

  it("marks cached data stale at expiry without a network poll, retains it when refresh fails", async () => {
    let fail = false
    const { controller, transport } = setup(async (_mode, points) => {
      if (fail) throw new Error("Offline")
      return {
        legs: response(points).legs.map((leg) => ({ ...leg, expiresAt: Date.now() + 2_000 })),
      }
    })
    const snapshot = trip()
    controller.update("trip", snapshot, idleUi, true)
    await settle()
    await vi.advanceTimersByTimeAsync(3_000)
    expect(transport).toHaveBeenCalledTimes(1)
    expect(controller.read("trip", snapshot, idleUi, true).current?.status).toBe("stale")
    fail = true
    controller.update("trip", snapshot, idleUi, false)
    expect(controller.read("trip", snapshot, idleUi, false).current?.total.estimate).toBe(true)
    controller.update("trip", snapshot, idleUi, true)
    await settle()
    expect(transport).toHaveBeenCalledTimes(2)
    expect(controller.read("trip", snapshot, idleUi, true).current).toMatchObject({
      status: "stale",
      reasons: ["upstream"],
      total: { distanceM: 1000, durationS: 120, estimate: true },
    })
    expect(
      client.getQueryData<PathCacheEntry>(pathKey("driving", pointA, pointB))?.leg.geometrySource,
    ).toBe("road")
  })

  it("does not fetch empty/single/coincident days, or offline and optimization previews", async () => {
    const { controller, transport } = setup()
    for (const points of [[], [pointA], [pointA, pointA]]) {
      controller.update("trip", trip([day("one", points)]), idleUi, true)
      await settle()
    }
    controller.update("trip", trip(), idleUi, false)
    await settle()
    controller.update(
      "trip",
      trip(),
      { ...idleUi, optimizePreview: { dayId: "one", order: ["one-2", "one-1", "one-0"] } },
      true,
    )
    await settle()
    expect(transport).not.toHaveBeenCalled()
  })

  it.each([
    { transitSteps: undefined },
    { transitSteps: [{ kind: "walk", path: [], distanceM: 23, durationS: 45 }] },
  ])(
    "falls back only for a transit pair missing usable step geometry (%j)",
    async ({ transitSteps }) => {
      const { controller } = setup(async (_mode, points) => {
        const [first, second] = response(points).legs
        return {
          legs: [
            { ...first, transitSteps },
            {
              ...second,
              transitSteps: [
                {
                  kind: "walk",
                  distanceM: second.distanceM,
                  durationS: second.durationS,
                  path: second.path,
                },
              ],
            },
          ],
        }
      })
      const snapshot = trip([day("one", [pointA, pointB, pointC], "transit")])
      controller.update("trip", snapshot, idleUi, true)
      await settle()
      const current = controller.read("trip", snapshot, idleUi, true).current
      expect(current?.status).toBe("partial")
      expect(current?.legs.map(({ leg }) => leg.geometrySource)).toEqual(["unavailable", "road"])
      expect(current?.total.estimate).toBe(true)
    },
  )

  it("validates the entire response before storing any legs", async () => {
    const { controller } = setup(async (_mode, points) => ({
      legs: response(points).legs.slice(0, 1),
    }))
    controller.update("trip", trip(), idleUi, true)
    await settle()
    expect(
      controller
        .read("trip", trip(), idleUi, true)
        .current?.legs.every(({ leg }) => leg.geometrySource === "unavailable"),
    ).toBe(true)
  })
})
