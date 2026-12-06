import { describe, expect, it } from "vitest"
import { mockPlaces, mockRegions } from "./fixtures/places"
import { createMockGeoClient } from "./mockGeo"
import { PlaceSchema } from "./schema"

const client = createMockGeoClient()

describe("mock geo fixtures", () => {
  it("covers at least thirty named, unique places in each required city", () => {
    expect(mockPlaces.filter((place) => place.region === "成都").length).toBeGreaterThanOrEqual(30)
    expect(mockPlaces.filter((place) => place.region === "上海").length).toBeGreaterThanOrEqual(30)
    expect(new Set(mockPlaces.map((place) => place.id)).size).toBe(mockPlaces.length)
    for (const place of mockPlaces) {
      expect(PlaceSchema.safeParse(place).success).toBe(true)
      expect(place.name).not.toBe("")
      expect(place.address).not.toBe("")
      expect(place.category).toBeTruthy()
      expect(place.lat).toBe(Number(place.lat.toFixed(6)))
      expect(place.lng).toBe(Number(place.lng.toFixed(6)))
    }
  })
})

describe("mock suggestions", () => {
  it("matches Chinese substrings and returns plain Place objects", async () => {
    const result = await client.suggest("宽窄")
    expect(result.map((place) => place.name)).toEqual(["宽窄巷子"])
    expect(result[0]).not.toHaveProperty("region")
    expect(result[0]?.source).toBe("mock")
  })

  it("trims and case-folds the query", async () => {
    expect((await client.suggest("  skp  ")).map((place) => place.name)).toEqual(["成都SKP"])
  })

  it("limits identical names to the requested city, with or without the city suffix", async () => {
    const all = await client.suggest("人民公园")
    expect(all.filter((place) => place.name === "人民公园")).toHaveLength(2)
    const chengdu = await client.suggest("人民公园", { region: "成都" })
    expect(chengdu).toHaveLength(2)
    expect(chengdu.every((place) => place.address.includes("成都"))).toBe(true)
    const shanghai = await client.suggest("人民公园", { region: "上海市" })
    expect(shanghai).toHaveLength(1)
    expect(shanghai[0]?.address).toContain("上海")
    expect(await client.suggest("人民公园", { region: "北京" })).toEqual([])
  })

  it("returns at most ten matches and nothing for blank or unknown input", async () => {
    expect(await client.suggest("上海")).toHaveLength(10)
    expect(await client.suggest("   ")).toEqual([])
    expect(await client.suggest("not-a-fixture")).toEqual([])
  })

  it("ranks exact names before address substrings", async () => {
    const results = await client.suggest("人民公园", { region: "成都" })
    expect(results[0]?.name).toBe("人民公园")
  })

  it("uses near coordinates to break match ties deterministically", async () => {
    const near = mockRegions[1]
    const first = await client.suggest("人民公园", { near })
    expect(first[0]?.address).toContain("上海")
    expect(await client.suggest("人民公园", { near })).toEqual(first)
  })

  it("does not let consumer mutations change future results", async () => {
    const first = await client.suggest("宽窄")
    first[0].name = "changed"
    expect((await client.suggest("宽窄"))[0]?.name).toBe("宽窄巷子")
  })
})

describe("mock reverse", () => {
  it("returns the closest fixture for a nearby map click", async () => {
    const place = mockPlaces[0]
    const result = await client.reverse({ lat: place.lat + 0.00001, lng: place.lng })
    expect(result.id).toBe(place.id)
    expect(result.name).toBe(place.name)
    expect(result.lat).toBe(place.lat)
  })

  it("keeps remote points at their rounded coordinates and leaves naming to the UI", async () => {
    const result = await client.reverse({ lat: 39.12345678, lng: 116.12345678 })
    expect(result).toMatchObject({
      name: "",
      address: "",
      lat: 39.123457,
      lng: 116.123457,
      source: "mock",
    })
    expect(await client.reverse(result)).toEqual(result)
  })
})

describe("mock batch resolution", () => {
  it("keeps input order and unmatched rows, with at most three candidates per row", async () => {
    const result = await client.resolveBatch(["宽窄", "博物", "does-not-exist"], "成都")
    expect(result.map((row) => row.line)).toEqual(["宽窄", "博物", "does-not-exist"])
    expect(result[0]?.candidates[0]?.name).toBe("宽窄巷子")
    expect(result[1]?.candidates).toHaveLength(3)
    expect(result[2]?.candidates).toEqual([])
  })

  it("applies region filtering to every row", async () => {
    const result = await client.resolveBatch(["人民公园", "宽窄"], "上海")
    expect(result[0]?.candidates).toHaveLength(1)
    expect(result[0]?.candidates[0]?.address).toContain("上海")
    expect(result[1]?.candidates).toHaveLength(0)
  })

  it("trims empty rows, clamps to thirty, and truncates by Unicode code point", async () => {
    const result = await client.resolveBatch([
      " ",
      ...Array.from({ length: 35 }, () => ` ${"😀".repeat(65)} `),
    ])
    expect(result).toHaveLength(30)
    expect(Array.from(result[0].line)).toHaveLength(60)
    expect(result[0].line.endsWith("😀")).toBe(true)
    expect(await client.resolveBatch([])).toEqual([])
  })
})

describe("mock city search and cancellation", () => {
  it("searches the cities by substring and returns copies", async () => {
    expect(await client.regions("成")).toEqual([{ name: "成都", lat: 30.657315, lng: 104.065846 }])
    expect((await client.regions("上海市"))[0]?.name).toBe("上海")
    expect(await client.regions("北京")).toEqual([])
    const regions = await client.regions("")
    expect(regions).toHaveLength(2)
    regions[0].name = "changed"
    expect((await client.regions("成"))[0]?.name).toBe("成都")
  })

  it("supports structural cancellation without importing DOM types", async () => {
    const signal = { aborted: true }
    for (const request of [
      () => client.suggest("宽窄", { signal }),
      () => client.reverse(mockRegions[0], { signal }),
      () => client.resolveBatch(["宽窄"], "成都", { signal }),
      () => client.regions("成", { signal }),
    ])
      await expect(request()).rejects.toMatchObject({ name: "AbortError" })
  })

  it("observes cancellation immediately after invocation", async () => {
    const signal = { aborted: false }
    const pending = client.suggest("宽窄", { signal })
    signal.aborted = true
    await expect(pending).rejects.toMatchObject({ name: "AbortError" })
  })
})
