import type { Place } from "@route-atlas/core"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { queryClient } from "@/lib/query"
import { httpGeoClient } from "./httpGeoClient"

const { apiMock } = vi.hoisted(() => ({ apiMock: vi.fn() }))
vi.mock("@/lib/api", () => ({ api: apiMock, onGuest: () => () => {} }))

const places: Place[] = [
  { id: "one", name: "宽窄巷子", address: "成都", lat: 30.66, lng: 104.06, source: "mock" },
]

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((done) => {
    resolve = done
  })
  return { promise, resolve }
}

beforeEach(() => {
  queryClient.clear()
  apiMock.mockReset()
})

afterEach(() => {
  queryClient.clear()
})

describe("HTTP GeoClient Query cache", () => {
  it("shares a request and cached data while isolating one caller's cancellation", async () => {
    const pending = deferred<Place[]>()
    apiMock.mockReturnValue(pending.promise)
    const firstController = new AbortController()
    const first = httpGeoClient.suggest("宽窄", { region: "成都", signal: firstController.signal })
    const firstFailure = expect(first).rejects.toMatchObject({ name: "AbortError" })
    firstController.abort()
    await firstFailure
    // Reopening the same search before the old network call completes must work.
    const second = httpGeoClient.suggest("宽窄", { region: "成都" })
    const requestSignal = (apiMock.mock.calls[0]?.[1] as RequestInit | undefined)?.signal
    expect(requestSignal).toBeInstanceOf(AbortSignal)
    expect(requestSignal).not.toBe(firstController.signal)
    expect(requestSignal?.aborted).toBe(false)
    pending.resolve(places)
    expect(await second).toEqual(places)
    expect(await httpGeoClient.suggest("宽窄", { region: "成都" })).toEqual(places)
    expect(apiMock).toHaveBeenCalledTimes(1)
  })

  it("does not read cache or send a request for an already aborted caller", async () => {
    apiMock.mockResolvedValue(places)
    await httpGeoClient.suggest("宽窄")
    const controller = new AbortController()
    controller.abort()
    await expect(httpGeoClient.suggest("宽窄", { signal: controller.signal })).rejects.toBe(
      controller.signal.reason,
    )
    await expect(httpGeoClient.regions("上海", { signal: controller.signal })).rejects.toBe(
      controller.signal.reason,
    )
    expect(apiMock).toHaveBeenCalledTimes(1)
  })

  it("keys suggestions by city and proximity and encodes all request parameters", async () => {
    apiMock.mockResolvedValue(places)
    await httpGeoClient.suggest("park & cafe", {
      region: "成都",
      near: { lat: 30.66, lng: 104.06 },
    })
    await httpGeoClient.suggest("park & cafe", {
      region: "上海",
      near: { lat: 30.66, lng: 104.06 },
    })
    await httpGeoClient.suggest("park & cafe", {
      region: "成都",
      near: { lat: 31.66, lng: 104.06 },
    })
    expect(apiMock).toHaveBeenCalledTimes(3)
    const url = new URL(apiMock.mock.calls[0]?.[0] as string, "https://route-atlas.test")
    expect(url.searchParams.get("q")).toBe("park & cafe")
    expect(url.searchParams.get("region")).toBe("成都")
    expect(url.searchParams.get("lat")).toBe("30.66")
    expect(url.searchParams.get("lng")).toBe("104.06")
  })

  it("caches reverse lookups and city search independently", async () => {
    const regions = [{ name: "成都", lat: 30.66, lng: 104.06 }]
    apiMock.mockResolvedValueOnce(places[0]).mockResolvedValueOnce(regions)
    const point = { lat: 30.66, lng: 104.06 }
    expect(await httpGeoClient.reverse(point)).toEqual(places[0])
    expect(await httpGeoClient.reverse(point)).toEqual(places[0])
    expect(await httpGeoClient.regions("成都")).toEqual(regions)
    expect(await httpGeoClient.regions("成都")).toEqual(regions)
    expect(apiMock).toHaveBeenCalledTimes(2)
  })

  it("preserves quota errors, performs no automatic retry, and does not cache errors as data", async () => {
    const error = { code: "GEO_QUOTA", status: 503 }
    apiMock.mockRejectedValueOnce(error).mockResolvedValueOnce(places)
    await expect(httpGeoClient.suggest("宽窄")).rejects.toBe(error)
    expect(apiMock).toHaveBeenCalledTimes(1)
    expect(await httpGeoClient.suggest("宽窄")).toEqual(places)
    expect(apiMock).toHaveBeenCalledTimes(2)
  })

  it("lets explicit Query cancellation abort the underlying fetch", async () => {
    let requestSignal: AbortSignal | undefined
    apiMock.mockImplementation((_url: string, init: RequestInit) => {
      requestSignal = init.signal ?? undefined
      return new Promise((_resolve, reject) => {
        requestSignal?.addEventListener("abort", () => reject(requestSignal?.reason), {
          once: true,
        })
      })
    })
    const request = httpGeoClient.regions("成都")
    const failure = expect(request).rejects.toBeDefined()
    await queryClient.cancelQueries({ queryKey: ["geo", "regions", "成都"], exact: true })
    await failure
    expect(requestSignal?.aborted).toBe(true)
  })

  it("sends batch requests directly with the caller's signal and does not reuse their result", async () => {
    const controller = new AbortController()
    apiMock.mockResolvedValue([{ line: "宽窄", candidates: places }])
    await httpGeoClient.resolveBatch(["宽窄"], "成都", { signal: controller.signal })
    await httpGeoClient.resolveBatch(["宽窄"], "成都", { signal: controller.signal })
    expect(apiMock).toHaveBeenCalledTimes(2)
    expect(apiMock).toHaveBeenCalledWith("/geo/resolve-batch", {
      method: "POST",
      body: JSON.stringify({ lines: ["宽窄"], region: "成都" }),
      signal: controller.signal,
    })
  })
})
