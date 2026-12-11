import { describe, expect, it } from "vitest"
import {
  API_LIMITS,
  CreateTripBodySchema,
  codePointLength,
  ERROR_CODES,
  ErrorBodySchema,
  GuestBodySchema,
  LatLngSchema,
  LegsBodySchema,
  LegsResponseSchema,
  LIMITS,
  LoginBodySchema,
  MeSchema,
  OptimizeBodySchema,
  OptimizeResponseSchema,
  PatchMeBodySchema,
  PatchTripBodySchema,
  PlaceSchema,
  RegisterBodySchema,
  ResolveBatchBodySchema,
  TravelModeSchema,
  TripDetailSchema,
  TripListItemSchema,
  truncateCodePoints,
} from "./schema"

const CHENGDU = { name: "成都市", lat: 30.572815, lng: 104.066801 }
/** 一个码点、两个 UTF-16 码元 */
const EMOJI = "😀"

const points = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ id: `p${i}`, lat: 30 + i / 100, lng: 104 }))

describe("code point helpers", () => {
  it("counts code points, not UTF-16 units", () => {
    expect(codePointLength("")).toBe(0)
    expect(codePointLength("宽窄巷子")).toBe(4)
    expect(codePointLength(`${EMOJI}a`)).toBe(2)
  })

  it("truncates without splitting surrogate pairs", () => {
    expect(truncateCodePoints(EMOJI.repeat(70), 60)).toBe(EMOJI.repeat(60))
    expect(truncateCodePoints("abc", 60)).toBe("abc")
    // UTF-16 长度超过上限但码点数没有超过：原样返回
    expect(truncateCodePoints(EMOJI.repeat(40), 60)).toBe(EMOJI.repeat(40))
  })
})

describe("basic schemas", () => {
  it("LatLngSchema checks range and finiteness", () => {
    expect(LatLngSchema.safeParse({ lat: 90, lng: -180 }).success).toBe(true)
    for (const bad of [
      { lat: 90.1, lng: 0 },
      { lat: 0, lng: 180.5 },
      { lat: Number.NaN, lng: 0 },
      { lat: 0, lng: Number.POSITIVE_INFINITY },
      { lat: "30", lng: 104 },
      { lat: 30 },
    ]) {
      expect(LatLngSchema.safeParse(bad).success).toBe(false)
    }
  })

  it("TravelModeSchema accepts the four modes only", () => {
    for (const mode of ["driving", "walking", "bicycling", "transit"]) {
      expect(TravelModeSchema.safeParse(mode).success).toBe(true)
    }
    expect(TravelModeSchema.safeParse("flight").success).toBe(false)
  })

  it("PlaceSchema makes category optional", () => {
    const place = {
      id: "p1",
      name: "宽窄巷子",
      address: "青羊区",
      lat: 30.66,
      lng: 104.05,
      source: "mock",
    }
    expect(PlaceSchema.parse(place)).toEqual(place)
    expect(PlaceSchema.safeParse({ ...place, category: "景点" }).success).toBe(true)
    expect(PlaceSchema.safeParse({ ...place, source: undefined }).success).toBe(false)
  })
})

describe("identity bodies", () => {
  it("GuestBodySchema takes zh-CN or en", () => {
    expect(GuestBodySchema.parse({ locale: "zh-CN" })).toEqual({ locale: "zh-CN" })
    expect(GuestBodySchema.safeParse({ locale: "en" }).success).toBe(true)
    expect(GuestBodySchema.safeParse({ locale: "zh" }).success).toBe(false)
    expect(GuestBodySchema.safeParse({}).success).toBe(false)
  })

  it("normalizes ASCII usernames, preserves passwords exactly and validates optional nicknames", () => {
    const password = "  🔑🌍星Ab "
    expect(
      RegisterBodySchema.parse({ username: "AbC_9-X", password, nickname: "  游客  " }),
    ).toEqual({ username: "abc_9-x", password, nickname: "游客" })
    expect(LoginBodySchema.parse({ username: "A".repeat(24), password })).toEqual({
      username: "a".repeat(24),
      password,
    })
    for (const username of ["ab", "x".repeat(25), "a b", " aB", "xyé", "ab/c", "abc\n"]) {
      expect(RegisterBodySchema.safeParse({ username, password }).success).toBe(false)
    }
    for (const nickname of [" ", EMOJI.repeat(21)]) {
      expect(RegisterBodySchema.safeParse({ username: "abc", password, nickname }).success).toBe(
        false,
      )
    }
    expect(
      RegisterBodySchema.safeParse({ username: "abc", password: EMOJI.repeat(7) }).success,
    ).toBe(false)
    expect(
      RegisterBodySchema.safeParse({ username: "abc", password: EMOJI.repeat(8) }).success,
    ).toBe(true)
  })

  it("PatchMeBodySchema trims and allows 1–20 code points", () => {
    expect(PatchMeBodySchema.parse({ nickname: "  小王  " })).toEqual({ nickname: "小王" })
    expect(
      PatchMeBodySchema.safeParse({ nickname: EMOJI.repeat(LIMITS.nicknameMax) }).success,
    ).toBe(true)
    expect(
      PatchMeBodySchema.safeParse({ nickname: EMOJI.repeat(LIMITS.nicknameMax + 1) }).success,
    ).toBe(false)
    expect(PatchMeBodySchema.safeParse({ nickname: "   " }).success).toBe(false)
    expect(PatchMeBodySchema.safeParse({ nickname: 7 }).success).toBe(false)
  })
})

describe("trip bodies", () => {
  it("CreateTripBodySchema trims the title and region name", () => {
    expect(
      CreateTripBodySchema.parse({
        title: "  成都三日  ",
        region: { ...CHENGDU, name: " 成都市 " },
      }),
    ).toEqual({ title: "成都三日", region: CHENGDU })
  })

  it("limits titles to 60 code points", () => {
    const ok = "长".repeat(LIMITS.titleMax)
    expect(CreateTripBodySchema.safeParse({ title: ok, region: CHENGDU }).success).toBe(true)
    expect(CreateTripBodySchema.safeParse({ title: `${ok}长`, region: CHENGDU }).success).toBe(
      false,
    )
    expect(PatchTripBodySchema.safeParse({ title: EMOJI.repeat(60) }).success).toBe(true)
    expect(PatchTripBodySchema.safeParse({ title: EMOJI.repeat(61) }).success).toBe(false)
    expect(PatchTripBodySchema.safeParse({ title: " \n " }).success).toBe(false)
  })

  it("rejects a bad region", () => {
    expect(CreateTripBodySchema.safeParse({ title: "x" }).success).toBe(false)
    expect(
      CreateTripBodySchema.safeParse({ title: "x", region: { ...CHENGDU, lat: 120 } }).success,
    ).toBe(false)
    expect(
      CreateTripBodySchema.safeParse({ title: "x", region: { ...CHENGDU, name: "" } }).success,
    ).toBe(false)
  })
})

describe("ResolveBatchBodySchema", () => {
  it("trims, truncates to 60 code points and drops blank lines", () => {
    const long = EMOJI.repeat(70)
    expect(
      ResolveBatchBodySchema.parse({ lines: ["  宽窄巷子 ", "", "   ", long], region: " 成都市 " }),
    ).toEqual({ lines: ["宽窄巷子", EMOJI.repeat(API_LIMITS.resolveLineMax)], region: "成都市" })
  })

  it("allows 1–30 non-blank lines; region is optional", () => {
    const lines = Array.from({ length: API_LIMITS.resolveLinesMax }, (_, i) => `地点${i}`)
    expect(ResolveBatchBodySchema.safeParse({ lines }).success).toBe(true)
    expect(ResolveBatchBodySchema.safeParse({ lines: [...lines, "", " "] }).success).toBe(true)
    expect(ResolveBatchBodySchema.safeParse({ lines: [...lines, "地点30"] }).success).toBe(false)
    expect(ResolveBatchBodySchema.safeParse({ lines: [] }).success).toBe(false)
    expect(ResolveBatchBodySchema.safeParse({ lines: ["", "  "] }).success).toBe(false)
    expect(ResolveBatchBodySchema.safeParse({ lines: ["ok", 3] }).success).toBe(false)
  })
})

describe("route bodies", () => {
  it("LegsBodySchema takes 2–41 points", () => {
    const at = (n: number) => points(n).map(({ lat, lng }) => ({ lat, lng }))
    expect(LegsBodySchema.safeParse({ mode: "walking", points: at(2) }).success).toBe(true)
    expect(LegsBodySchema.safeParse({ mode: "walking", points: at(41) }).success).toBe(true)
    expect(LegsBodySchema.safeParse({ mode: "walking", points: at(1) }).success).toBe(false)
    expect(LegsBodySchema.safeParse({ mode: "walking", points: at(42) }).success).toBe(false)
    expect(LegsBodySchema.safeParse({ mode: "transit", points: at(2) }).success).toBe(true)
    expect(LegsBodySchema.safeParse({ mode: "flight", points: at(2) }).success).toBe(false)
  })

  it("OptimizeBodySchema takes 3–40 points with unique ids and both lock flags", () => {
    const body = { mode: "driving", points: points(3), lockStart: true, lockEnd: false }
    expect(OptimizeBodySchema.safeParse(body).success).toBe(true)
    expect(OptimizeBodySchema.safeParse({ ...body, points: points(40) }).success).toBe(true)
    expect(OptimizeBodySchema.safeParse({ ...body, points: points(2) }).success).toBe(false)
    expect(OptimizeBodySchema.safeParse({ ...body, points: points(41) }).success).toBe(false)
    const duplicate = [...points(3), { id: "p0", lat: 31, lng: 104 }]
    expect(OptimizeBodySchema.safeParse({ ...body, points: duplicate }).success).toBe(false)
    expect(OptimizeBodySchema.safeParse({ ...body, lockEnd: undefined }).success).toBe(false)
  })
})

describe("response schemas", () => {
  it("MeSchema checks the peer color", () => {
    const guest = { id: "u1", username: null, isGuest: true, nickname: "旅行者1234", color: 7 }
    expect(MeSchema.parse(guest)).toEqual(guest)
    expect(MeSchema.safeParse({ ...guest, username: "account", isGuest: false }).success).toBe(true)
    expect(MeSchema.safeParse({ ...guest, color: 8 }).success).toBe(false)
    expect(MeSchema.safeParse({ ...guest, isGuest: undefined }).success).toBe(false)
  })

  it("TripListItemSchema and TripDetailSchema", () => {
    const item = {
      id: "t1",
      title: "成都三日",
      regionName: "成都市",
      dayCount: 3,
      stopCount: 12,
      role: "editor",
      updatedAt: 1_765_000_000_000,
    }
    expect(TripListItemSchema.parse(item)).toEqual(item)
    expect(TripListItemSchema.safeParse({ ...item, role: "admin" }).success).toBe(false)
    expect(
      TripDetailSchema.safeParse({ id: "t1", title: "x", role: "viewer", initialState: "AAA=" })
        .success,
    ).toBe(true)
    expect(
      TripDetailSchema.safeParse({
        id: "t1",
        title: "x",
        role: "owner",
        editUrl: "/join/a",
        initialState: "AAA=",
      }).success,
    ).toBe(true)
  })

  it("legs and optimize responses", () => {
    expect(
      LegsResponseSchema.safeParse({ legs: [{ distanceM: 850, durationS: 120, source: "road" }] })
        .success,
    ).toBe(true)
    expect(
      LegsResponseSchema.safeParse({ legs: [{ distanceM: 850, durationS: 120, source: "guess" }] })
        .success,
    ).toBe(false)
    const totals = { distanceM: 1000, durationS: 600 }
    expect(
      OptimizeResponseSchema.safeParse({
        order: ["a", "b", "c"],
        before: totals,
        after: totals,
        improved: false,
        source: "estimate",
      }).success,
    ).toBe(true)
  })

  it("ErrorBodySchema accepts every known code and nothing else", () => {
    for (const code of ERROR_CODES) {
      expect(ErrorBodySchema.safeParse({ error: { code, message: "m" } }).success).toBe(true)
    }
    expect(ErrorBodySchema.safeParse({ error: { code: "TEAPOT", message: "m" } }).success).toBe(
      false,
    )
  })
})
