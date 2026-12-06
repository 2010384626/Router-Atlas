import { createHash } from "node:crypto"
import { afterEach, describe, expect, it, vi } from "vitest"
import {
  districtResponse,
  matrixResponse,
  reverseResponse,
  suggestionResponse,
} from "./fixtures/tencent"
import { QuotaExceeded, UpstreamError } from "./provider"
import { buildTencentUrl, TencentGeoProvider } from "./tencent"

const A = { lat: 30.663519, lng: 104.053628 }
const B = { lat: 30.641741, lng: 104.049256 }

function provider(payload: unknown) {
  const fetch = vi
    .fn<typeof globalThis.fetch>()
    .mockImplementation(async () => Response.json(payload))
  const quota = { consume: vi.fn(), exhaust: vi.fn() }
  const sleep = vi.fn().mockResolvedValue(undefined)
  return {
    geo: new TencentGeoProvider({ key: "test-key", sk: "test-sk", fetch, quota, sleep }),
    fetch,
    quota,
    sleep,
  }
}

afterEach(() => vi.restoreAllMocks())

describe("Tencent WebService adapter", () => {
  it("signs raw values with exact path, sorts parameters, then encodes each value", () => {
    const path = "/ws/geocoder/v1/"
    const url = new URL(
      buildTencentUrl(path, { location: "30,104", key: "test", keyword: "A&B#宽" }, "secret"),
    )
    expect(url.searchParams.get("sig")).toBe(
      createHash("md5")
        .update(`${path}?key=test&keyword=A&B#宽&location=30,104secret`)
        .digest("hex"),
    )
    expect(url.searchParams.get("keyword")).toBe("A&B#宽")
    expect(url.href).toContain("%26")
    expect(url.href).toContain("%23")
    expect(url.pathname).toBe(path)
  })

  it("maps suggestions to six-decimal GCJ-02 Places and limits paging", async () => {
    const { geo, fetch, quota } = provider(suggestionResponse)
    expect(await geo.suggest("宽窄", { region: "成都", near: A })).toEqual([
      {
        id: "poi-kuanzhai",
        name: "宽窄巷子",
        address: "四川省成都市青羊区",
        category: "风景名胜",
        ...A,
        source: "tencent",
      },
    ])
    const url = new URL(String(fetch.mock.calls[0][0]))
    expect(url.searchParams.get("page_size")).toBe("10")
    expect(url.searchParams.get("page_index")).toBe("1")
    expect(url.searchParams.get("region_fix")).toBe("1")
    expect(url.searchParams.get("location")).toBe("30.663519,104.053628")
    expect(fetch.mock.calls[0][1]?.headers).toEqual({ "x-legacy-url-decode": "no" })
    expect(quota.consume).toHaveBeenCalledWith("suggest", 1)
  })

  it("prefers the first POI name and falls back to the recommended address", async () => {
    const { geo } = provider(reverseResponse)
    expect(await geo.reverse(B)).toMatchObject({
      name: "宽窄巷子",
      ...A,
      address: reverseResponse.result.address,
    })
    const fallback = provider({
      ...reverseResponse,
      result: { ...reverseResponse.result, pois: [] },
    })
    expect(await fallback.geo.reverse(B)).toMatchObject({ name: "宽窄巷子附近", ...B })
    const plain = provider({ status: 0, result: { address: "A street" } })
    expect(await plain.geo.reverse(B)).toMatchObject({ name: "A street", ...B })
  })

  it("accepts the optional reverse POI fields and keeps the queried coordinate when needed", async () => {
    const noLocation = provider({
      status: 0,
      result: { address: "A street", pois: [{ id: "poi", title: "A place" }] },
    })
    expect(await noLocation.geo.reverse(A)).toMatchObject({ name: "A place", ...A })
    const noName = provider({
      status: 0,
      result: { address: "A street", formatted_addresses: { recommend: "A corner" }, pois: [{}] },
    })
    expect(await noName.geo.reverse(A)).toMatchObject({ name: "A corner", ...A })
  })

  it("preserves asymmetric matrix rows and counts origin-destination pairs", async () => {
    const { geo, fetch, quota } = provider(matrixResponse)
    expect(await geo.matrix("driving", [A, B], [A, B])).toEqual([
      [
        { distanceM: 0, durationS: 0 },
        { distanceM: 3200, durationS: 480 },
      ],
      [
        { distanceM: 3600, durationS: 540 },
        { distanceM: 0, durationS: 0 },
      ],
    ])
    const url = new URL(String(fetch.mock.calls[0][0]))
    expect(url.searchParams.get("from")).toBe("30.663519,104.053628;30.641741,104.049256")
    expect(url.searchParams.get("mode")).toBe("driving")
    expect(quota.consume).toHaveBeenCalledWith("matrix", 4)
  })

  it("rejects cells without road duration and rejects a wrong matrix shape", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {})
    const noRoad = provider({
      status: 0,
      result: { rows: [{ elements: [{ distance: 20, status: 4 }] }] },
    })
    await expect(noRoad.geo.matrix("walking", [A], [B])).rejects.toBeInstanceOf(UpstreamError)
    const wrongShape = provider(matrixResponse)
    await expect(wrongShape.geo.matrix("walking", [A], [B])).rejects.toBeInstanceOf(UpstreamError)
  })

  it("checks matrix limits before calling the upstream", async () => {
    const { geo, fetch } = provider(matrixResponse)
    await expect(
      geo.matrix("walking", Array(26).fill(A), Array(26).fill(B)),
    ).rejects.toBeInstanceOf(UpstreamError)
    expect(fetch).not.toHaveBeenCalled()
  })

  it("returns only cities including municipalities and direct-administered counties", async () => {
    const { geo } = provider(districtResponse)
    expect((await geo.regions("city")).map((row) => row.name)).toEqual(["成都", "上海", "济源"])
    expect((await geo.regions("city"))[1]).toMatchObject({ lat: 31.2304, lng: 121.4737 })
  })

  it("backs off once for 120 and reserves usage for each attempt", async () => {
    const { geo, fetch, sleep, quota } = provider({ status: 120 })
    fetch
      .mockResolvedValueOnce(Response.json({ status: 120 }))
      .mockResolvedValueOnce(Response.json(suggestionResponse))
    await expect(geo.suggest("宽窄")).resolves.toHaveLength(1)
    expect(sleep).toHaveBeenCalledOnce()
    expect(sleep).toHaveBeenCalledWith(1_000)
    expect(fetch).toHaveBeenCalledTimes(2)
    expect(quota.consume).toHaveBeenCalledTimes(2)
  })

  it("does not retry repeated 120 or any other upstream error", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {})
    const limited = provider({ status: 120 })
    limited.fetch.mockImplementation(async () => Response.json({ status: 120 }))
    await expect(limited.geo.suggest("x")).rejects.toBeInstanceOf(UpstreamError)
    expect(limited.fetch).toHaveBeenCalledTimes(2)
    const failed = provider({ status: 111, message: "sensitive upstream details" })
    await expect(failed.geo.suggest("x")).rejects.toMatchObject({
      code: "UPSTREAM_ERROR",
      message: "The geographic service is unavailable",
    })
    expect(failed.fetch).toHaveBeenCalledOnce()
  })

  it("turns 121 into a persistent exhausted-quota signal without retry", async () => {
    const { geo, quota, fetch, sleep } = provider({ status: 121 })
    await expect(geo.reverse(A)).rejects.toBeInstanceOf(QuotaExceeded)
    expect(quota.exhaust).toHaveBeenCalledWith("reverse")
    expect(fetch).toHaveBeenCalledOnce()
    expect(sleep).not.toHaveBeenCalled()
  })

  it("sanitizes network failures and malformed upstream payloads", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
    const failed = provider(suggestionResponse)
    failed.fetch.mockRejectedValue(new Error("private signed URL"))
    await expect(failed.geo.suggest("x")).rejects.toMatchObject({ code: "UPSTREAM_ERROR" })
    const malformed = provider({ status: 0, data: [{ location: { lat: 999, lng: 104 } }] })
    await expect(malformed.geo.suggest("x")).rejects.toBeInstanceOf(UpstreamError)
    expect(JSON.stringify(warn.mock.calls)).not.toContain("private")
  })
})
