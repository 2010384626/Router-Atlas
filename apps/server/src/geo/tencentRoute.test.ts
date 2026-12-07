import { createHash } from "node:crypto"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { A, B, routePath, routeResponse } from "./fixtures/routes"
import { NoRoute, QuotaExceeded, UpstreamError } from "./provider"
import { RouteScheduler } from "./scheduler"
import { ROUTE_ATTEMPT_TIMEOUT, ROUTE_UPSTREAM_BYTES, TencentGeoProvider } from "./tencent"

function setup(payload: unknown = routeResponse) {
  const fetch = vi
    .fn<typeof globalThis.fetch>()
    .mockImplementation(async () => Response.json(payload))
  const quota = { consume: vi.fn(), exhaust: vi.fn() }
  const sleep = vi.fn().mockResolvedValue(undefined)
  const geo = new TencentGeoProvider({
    key: "test-key",
    sk: "test-sk",
    fetch,
    quota,
    sleep,
    routeScheduler: new RouteScheduler(1000, 2),
  })
  return { geo, fetch, quota, sleep }
}

beforeEach(() => {
  vi.spyOn(console, "warn").mockImplementation(() => {})
})
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("Tencent recommended routes", () => {
  it.each(["driving", "walking", "bicycling"] as const)(
    "converts %s minutes, keeps snapped endpoints and signs the trailing slash",
    async (mode) => {
      const { geo, fetch, quota } = setup()
      expect(await geo.route(mode, A, B)).toEqual({
        path: routePath,
        distanceM: 1234.5,
        durationS: 135,
      })
      const url = new URL(String(fetch.mock.calls[0][0]))
      expect(url.pathname).toBe(`/ws/direction/v1/${mode}/`)
      expect(url.searchParams.get("from")).toBe("30.663519,104.053628")
      expect(url.searchParams.get("to")).toBe("30.641741,104.049256")
      const entries = [...url.searchParams.entries()]
        .filter(([key]) => key !== "sig")
        .sort(([a], [b]) => a.localeCompare(b))
      expect(url.searchParams.get("sig")).toBe(
        createHash("md5")
          .update(
            `${url.pathname}?${entries.map(([key, value]) => `${key}=${value}`).join("&")}test-sk`,
          )
          .digest("hex"),
      )
      for (const [key, value] of Object.entries({
        policy: "LEAST_TIME",
        get_mp: "0",
        get_speed: "0",
        no_step: "1",
      })) {
        expect(url.searchParams.get(key)).toBe(mode === "driving" ? value : null)
      }
      for (const key of ["waypoints", "waypoint_order", "from_poi", "to_poi"])
        expect(url.searchParams.has(key)).toBe(false)
      expect(quota.consume).toHaveBeenCalledExactlyOnceWith(`route:${mode}`, 1)
    },
  )

  it("selects the first valid recommendation and never mixes its totals and geometry", async () => {
    const good = routeResponse.result.routes[0]
    const { geo } = setup({
      status: 0,
      result: {
        routes: [{ distance: -1 }, { ...good, polyline: [30] }, good, { ...good, distance: 999 }],
      },
    })
    expect(await geo.route("walking", A, B)).toEqual({
      path: routePath,
      distanceM: good.distance,
      durationS: good.duration * 60,
    })
  })

  it.each([326, 333, 373, 377, 378, 384])(
    "maps official no-route status %i without retry",
    async (status) => {
      const { geo, fetch, sleep } = setup({ status, message: "not exposed" })
      await expect(geo.route("walking", A, B)).rejects.toBeInstanceOf(NoRoute)
      expect(fetch).toHaveBeenCalledOnce()
      expect(sleep).not.toHaveBeenCalled()
    },
  )

  it("distinguishes empty recommendations from invalid responses and access failures", async () => {
    await expect(
      setup({ status: 0, result: { routes: [] } }).geo.route("driving", A, B),
    ).rejects.toBeInstanceOf(NoRoute)
    for (const response of [
      { status: 0 },
      { status: 0, result: { routes: [null] } },
      { status: 113, message: "private detail" },
      { status: 0, result: { routes: [{ ...routeResponse.result.routes[0], duration: 1e308 }] } },
    ])
      await expect(setup(response).geo.route("driving", A, B)).rejects.toBeInstanceOf(UpstreamError)
  })

  it("schedules and reserves both attempts on 120, including the one-second backoff", async () => {
    vi.useFakeTimers()
    const { geo, fetch, quota, sleep } = setup()
    sleep.mockImplementation((ms) => new Promise((resolve) => setTimeout(resolve, ms)))
    const starts: number[] = []
    fetch.mockImplementation(async () => {
      starts.push(Date.now())
      return Response.json(starts.length === 1 ? { status: 120 } : routeResponse)
    })
    const result = geo.route("driving", A, B)
    await vi.advanceTimersByTimeAsync(999)
    expect(fetch).toHaveBeenCalledOnce()
    await vi.advanceTimersByTimeAsync(1)
    await expect(result).resolves.toMatchObject({ durationS: 135 })
    expect(quota.consume).toHaveBeenCalledTimes(2)
    expect(starts[1] - starts[0]).toBeGreaterThanOrEqual(1000)
  })

  it("does not retry past a quota denial or a repeated 120", async () => {
    vi.useFakeTimers()
    const limited = setup({ status: 120 })
    limited.quota.consume
      .mockImplementationOnce(() => {})
      .mockImplementation(() => {
        throw new QuotaExceeded()
      })
    const result = expect(limited.geo.route("driving", A, B)).rejects.toBeInstanceOf(QuotaExceeded)
    await vi.runAllTimersAsync()
    await result
    expect(limited.fetch).toHaveBeenCalledOnce()
    const repeated = setup({ status: 120 })
    const failed = expect(repeated.geo.route("driving", A, B)).rejects.toBeInstanceOf(UpstreamError)
    await vi.runAllTimersAsync()
    await failed
    expect(repeated.fetch).toHaveBeenCalledTimes(2)
  })

  it("exhausts only the specified mode on 121", async () => {
    const { geo, quota, fetch } = setup({ status: 121 })
    await expect(geo.route("bicycling", A, B)).rejects.toBeInstanceOf(QuotaExceeded)
    expect(quota.exhaust).toHaveBeenCalledExactlyOnceWith("route:bicycling")
    expect(fetch).toHaveBeenCalledOnce()
  })

  it("limits each attempt to eight seconds even if a test transport ignores abort", async () => {
    vi.useFakeTimers()
    const { geo, fetch } = setup()
    fetch.mockImplementation(() => new Promise(() => {}))
    const result = expect(geo.route("walking", A, B)).rejects.toBeInstanceOf(UpstreamError)
    await vi.advanceTimersByTimeAsync(ROUTE_ATTEMPT_TIMEOUT - 1)
    expect(fetch.mock.calls[0][1]?.signal?.aborted).toBe(false)
    await vi.advanceTimersByTimeAsync(1)
    await result
    expect(fetch.mock.calls[0][1]?.signal?.aborted).toBe(true)
    expect(fetch).toHaveBeenCalledOnce()
  })

  it("covers streamed-body timeout, not only response headers", async () => {
    vi.useFakeTimers()
    const { geo, fetch } = setup()
    const cancel = vi.fn()
    fetch.mockImplementation(
      async () =>
        new Response(
          new ReadableStream({
            start(controller) {
              controller.enqueue(new TextEncoder().encode('{"status":'))
            },
            cancel,
          }),
        ),
    )
    const result = expect(geo.route("walking", A, B)).rejects.toBeInstanceOf(UpstreamError)
    await vi.advanceTimersByTimeAsync(ROUTE_ATTEMPT_TIMEOUT)
    await result
    expect(cancel).toHaveBeenCalledOnce()
  })

  it.each([true, false])(
    "rejects over two MiB with content-length=%s and cancels the stream",
    async (hasLength) => {
      const { geo, fetch } = setup()
      const cancel = vi.fn()
      fetch.mockImplementation(
        async () =>
          new Response(
            new ReadableStream({
              start(controller) {
                controller.enqueue(new Uint8Array(ROUTE_UPSTREAM_BYTES + 1))
              },
              cancel,
            }),
            hasLength
              ? { headers: { "content-length": String(ROUTE_UPSTREAM_BYTES + 1) } }
              : undefined,
          ),
      )
      await expect(geo.route("walking", A, B)).rejects.toBeInstanceOf(UpstreamError)
      expect(cancel).toHaveBeenCalledOnce()
    },
  )

  it("rejects malformed JSON and HTTP failures without logging transport URLs or payloads", async () => {
    const { geo, fetch } = setup()
    fetch
      .mockImplementationOnce(async () => new Response("private invalid json"))
      .mockImplementationOnce(async () => new Response("private error", { status: 500 }))
      .mockRejectedValueOnce(new Error("private signed-url?key=x&sig=y"))
    vi.useFakeTimers()
    for (let i = 0; i < 3; i++) {
      const result = expect(geo.route("walking", A, B)).rejects.toMatchObject({
        code: "UPSTREAM_ERROR",
      })
      await vi.runAllTimersAsync()
      await result
    }
    expect(JSON.stringify(vi.mocked(console.warn).mock.calls)).not.toMatch(/private|key=x|sig=y/)
  })
})
