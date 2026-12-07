import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import type { AvailablePathLeg } from "./cache"
import { PathFlights } from "./pathFlights"
import { abortable, RouteScheduler, sharedRouteScheduler } from "./scheduler"

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((done) => {
    resolve = done
  })
  return { promise, resolve }
}

describe("process-wide route scheduler", () => {
  it("shares one scheduler instance rather than multiplying budgets per app", () => {
    expect(sharedRouteScheduler(1, 2)).toBe(sharedRouteScheduler(1, 2))
  })

  it("enforces start spacing and maximum active requests independently", async () => {
    const scheduler = new RouteScheduler(2, 2)
    const starts: number[] = []
    let active = 0
    let peak = 0
    const jobs = Array.from({ length: 5 }, () =>
      scheduler.run(async () => {
        starts.push(Date.now())
        active++
        peak = Math.max(peak, active)
        await new Promise((done) => setTimeout(done, 1200))
        active--
      }),
    )
    await vi.advanceTimersByTimeAsync(499)
    expect(starts).toHaveLength(1)
    await vi.advanceTimersByTimeAsync(1)
    expect(starts).toHaveLength(2)
    await vi.advanceTimersByTimeAsync(699)
    expect(starts).toHaveLength(2)
    await vi.runAllTimersAsync()
    await Promise.all(jobs)
    expect(peak).toBe(2)
    expect(starts.slice(1).every((at, i) => at - starts[i] >= 500)).toBe(true)
  })

  it("removes aborted queued jobs without executing them or blocking later tasks", async () => {
    const scheduler = new RouteScheduler(1, 1)
    const blocker = deferred<void>()
    const first = scheduler.run(() => blocker.promise)
    const controller = new AbortController()
    const cancelledTask = vi.fn().mockResolvedValue(undefined)
    const cancelled = expect(scheduler.run(cancelledTask, controller.signal)).rejects.toMatchObject(
      { name: "AbortError" },
    )
    const last = vi.fn().mockResolvedValue(undefined)
    const third = scheduler.run(last)
    controller.abort()
    await cancelled
    blocker.resolve()
    await first
    await vi.runAllTimersAsync()
    await third
    expect(cancelledTask).not.toHaveBeenCalled()
    expect(last).toHaveBeenCalledOnce()
  })

  it("a pre-aborted subscription never starts, and thrown tasks release concurrency", async () => {
    const scheduler = new RouteScheduler(1000, 1)
    const task = vi.fn().mockResolvedValue(undefined)
    await expect(scheduler.run(task, AbortSignal.abort())).rejects.toMatchObject({
      name: "AbortError",
    })
    expect(task).not.toHaveBeenCalled()
    await expect(
      scheduler.run(async () => {
        throw new Error("failure")
      }),
    ).rejects.toThrow("failure")
    const next = scheduler.run(task)
    await vi.runAllTimersAsync()
    await next
    expect(task).toHaveBeenCalledOnce()
  })
})

describe("path single-flight subscribers", () => {
  const leg: AvailablePathLeg = {
    geometrySource: "mock",
    source: "estimate",
    path: [
      { lat: 30, lng: 104 },
      { lat: 31, lng: 104 },
    ],
    distanceM: 100,
    durationS: 10,
    fetchedAt: 1,
    expiresAt: 2,
  }

  it("one cancellation does not abort a collaborator still waiting for the same key", async () => {
    const flights = new PathFlights()
    const result = deferred<AvailablePathLeg>()
    let sharedSignal!: AbortSignal
    const load = vi.fn((signal: AbortSignal) => {
      sharedSignal = signal
      return abortable(result.promise, signal)
    })
    const controller = new AbortController()
    const first = expect(flights.subscribe("a", load, controller.signal)).rejects.toMatchObject({
      name: "AbortError",
    })
    const second = flights.subscribe("a", load, new AbortController().signal)
    await vi.advanceTimersByTimeAsync(0)
    controller.abort()
    await first
    expect(sharedSignal.aborted).toBe(false)
    result.resolve(leg)
    expect(await second).toEqual(leg)
    expect(load).toHaveBeenCalledOnce()
  })

  it("last subscriber cancellation aborts work and a new subscriber can start afresh", async () => {
    const flights = new PathFlights()
    const result = deferred<AvailablePathLeg>()
    let sharedSignal!: AbortSignal
    const oldLoad = vi.fn((signal: AbortSignal) => {
      sharedSignal = signal
      return result.promise
    })
    const controller = new AbortController()
    const first = expect(flights.subscribe("a", oldLoad, controller.signal)).rejects.toMatchObject({
      name: "AbortError",
    })
    await vi.advanceTimersByTimeAsync(0)
    controller.abort()
    await first
    expect(sharedSignal.aborted).toBe(true)
    const fresh = vi.fn().mockResolvedValue(leg)
    await expect(flights.subscribe("a", fresh, new AbortController().signal)).resolves.toEqual(leg)
    result.resolve(leg)
    await vi.advanceTimersByTimeAsync(0)
    expect(fresh).toHaveBeenCalledOnce()
  })

  it("cleans failures for later retries without poisoning the flight key", async () => {
    const flights = new PathFlights()
    await expect(
      flights.subscribe(
        "a",
        async () => {
          throw new Error("failed")
        },
        new AbortController().signal,
      ),
    ).rejects.toThrow("failed")
    await expect(
      flights.subscribe("a", async () => leg, new AbortController().signal),
    ).resolves.toEqual(leg)
  })
})
