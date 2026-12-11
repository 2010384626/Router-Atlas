import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const language = vi.hoisted(() => ({ resolvedLanguage: "en" as string | undefined }))
vi.mock("./i18n", () => ({ i18n: language }))

const me = { id: "guest-id", nickname: "Traveler 1234", color: 2 }
const unauthorized = () =>
  Response.json({ error: { code: "UNAUTHORIZED", message: "Session expired" } }, { status: 401 })

function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason: unknown) => void
  const promise = new Promise<T>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise
    reject = rejectPromise
  })
  return { promise, resolve, reject }
}

beforeEach(() => {
  vi.resetModules()
  language.resolvedLanguage = "en"
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("API guest recovery", () => {
  it("shares one guest request between concurrent 401 responses and retries each request once", async () => {
    const guest = deferred<Response>()
    const guestStarted = deferred<void>()
    const attempts = new Map<string, number>()
    const fetchMock = vi.fn(async (url: string) => {
      if (url === "/api/auth/guest") {
        guestStarted.resolve()
        return guest.promise
      }
      const count = (attempts.get(url) ?? 0) + 1
      attempts.set(url, count)
      return count === 1 ? unauthorized() : Response.json({ path: url })
    })
    vi.stubGlobal("fetch", fetchMock)
    const { api } = await import("./api")
    const trips = api("/trips")
    const profile = api("/me")
    await guestStarted.promise
    guest.resolve(Response.json(me))
    expect(await Promise.all([trips, profile])).toEqual([
      { path: "/api/trips" },
      { path: "/api/me" },
    ])
    expect(fetchMock.mock.calls.filter(([url]) => url === "/api/auth/guest")).toHaveLength(1)
    expect(attempts).toEqual(
      new Map([
        ["/api/trips", 2],
        ["/api/me", 2],
      ]),
    )
  })

  it("does not start another guest request for a late 401 from the same concurrent batch", async () => {
    const late = deferred<Response>()
    const attempts = new Map<string, number>()
    const fetchMock = vi.fn(async (url: string) => {
      if (url === "/api/auth/guest") return Response.json(me)
      const count = (attempts.get(url) ?? 0) + 1
      attempts.set(url, count)
      if (url === "/api/me" && count === 1) return late.promise
      if (url === "/api/trips" && count === 1) return unauthorized()
      return Response.json({ path: url })
    })
    vi.stubGlobal("fetch", fetchMock)
    const { api } = await import("./api")
    const trips = api("/trips")
    const profile = api("/me")
    await trips
    late.resolve(unauthorized())
    await profile
    expect(fetchMock.mock.calls.filter(([url]) => url === "/api/auth/guest")).toHaveLength(1)
  })

  it("does not bootstrap a guest or replay a rejected password", async () => {
    const fetchMock = vi.fn(async () =>
      Response.json({ error: { code: "INVALID_CREDENTIALS" } }, { status: 401 }),
    )
    vi.stubGlobal("fetch", fetchMock)
    const { api } = await import("./api")
    await expect(api("/auth/login", { method: "POST" })).rejects.toMatchObject({
      code: "INVALID_CREDENTIALS",
      status: 401,
    })
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it("does not replay registration as a different guest when the original session is retired", async () => {
    const calls = vi.fn(async (url: string) =>
      url === "/api/auth/guest" ? Response.json(me) : unauthorized(),
    )
    vi.stubGlobal("fetch", calls)
    const { api } = await import("./api")
    await expect(api("/auth/register", { method: "POST" })).rejects.toMatchObject({
      code: "UNAUTHORIZED",
    })
    expect(calls.mock.calls.map(([path]) => path)).toEqual(["/api/auth/register"])
  })

  it("does not loop when the retried request is still unauthorized", async () => {
    const fetchMock = vi.fn(async (url: string) =>
      url === "/api/auth/guest" ? Response.json(me) : unauthorized(),
    )
    vi.stubGlobal("fetch", fetchMock)
    const { api } = await import("./api")
    await expect(api("/trips")).rejects.toMatchObject({ code: "UNAUTHORIZED", status: 401 })
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
      "/api/trips",
      "/api/auth/guest",
      "/api/trips",
    ])
  })

  it("propagates guest failure without retrying it, and allows a later recovery attempt", async () => {
    let guestCalls = 0
    const fetchMock = vi.fn(async (url: string) => {
      if (url === "/api/auth/guest") {
        guestCalls++
        return guestCalls === 1
          ? Response.json(
              { error: { code: "INTERNAL", message: "Database unavailable" } },
              { status: 500 },
            )
          : Response.json(me)
      }
      return unauthorized()
    })
    vi.stubGlobal("fetch", fetchMock)
    const { api, ensureGuest } = await import("./api")
    await expect(api("/trips")).rejects.toMatchObject({ code: "INTERNAL", status: 500 })
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(await ensureGuest()).toEqual(me)
    expect(guestCalls).toBe(2)
  })

  it.each([
    ["zh-CN", "zh-CN"],
    ["en", "en"],
    [undefined, "en"],
  ])("creates a guest with UI locale %s mapped to %s", async (locale, expected) => {
    language.resolvedLanguage = locale
    const fetchMock = vi.fn(async () => Response.json(me))
    vi.stubGlobal("fetch", fetchMock)
    const { ensureGuest } = await import("./api")
    const first = ensureGuest()
    expect(ensureGuest()).toBe(first)
    await first
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/auth/guest",
      expect.objectContaining({
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({ locale: expected }),
      }),
    )
  })
})

describe("API errors and cancellation", () => {
  it.each([200, 503])(
    "classifies a broken response stream after %s headers as NETWORK",
    async (status) => {
      const body = new ReadableStream({
        start(controller) {
          controller.error(new TypeError("Connection terminated"))
        },
      })
      vi.stubGlobal(
        "fetch",
        vi.fn(async () => new Response(body, { status })),
      )
      const { api } = await import("./api")
      await expect(api("/trips")).rejects.toMatchObject({ code: "NETWORK", message: "NETWORK" })
    },
  )

  it("preserves cancellation during response body consumption", async () => {
    const controller = new AbortController()
    const error = new DOMException("Cancelled", "AbortError")
    const response = new Response("{}")
    vi.spyOn(response, "json").mockImplementation(async () => {
      controller.abort(error)
      throw error
    })
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => response),
    )
    const { api } = await import("./api")
    await expect(api("/trips", { signal: controller.signal })).rejects.toBe(error)
  })

  it("exposes only known error codes and never the server message", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        Response.json(
          {
            error: { code: "GEO_QUOTA", message: "Sensitive upstream diagnostic" },
          },
          { status: 503 },
        ),
      )
      .mockResolvedValueOnce(
        Response.json(
          {
            error: { code: "UNRECOGNIZED", message: "Sensitive internal diagnostic" },
          },
          { status: 500 },
        ),
      )
    vi.stubGlobal("fetch", fetchMock)
    const { api, errorCode } = await import("./api")
    const known = await api("/geo/suggest").catch((error: unknown) => error)
    expect(known).toMatchObject({ code: "GEO_QUOTA", message: "GEO_QUOTA", status: 503 })
    expect(errorCode(known)).toBe("GEO_QUOTA")
    const unknown = await api("/trips").catch((error: unknown) => error)
    expect(unknown).toMatchObject({ code: "INTERNAL", message: "INTERNAL", status: 500 })
    expect(errorCode(new Error("Sensitive"))).toBe("INTERNAL")
  })

  it("maps non-JSON errors and network rejection without leaking their payload", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response("Private proxy diagnostic", { status: 502 }))
      .mockRejectedValueOnce(new TypeError("Failed to fetch private URL"))
    vi.stubGlobal("fetch", fetchMock)
    const { api } = await import("./api")
    await expect(api("/trips")).rejects.toMatchObject({
      code: "INTERNAL",
      message: "INTERNAL",
      status: 502,
    })
    await expect(api("/trips")).rejects.toMatchObject({ code: "NETWORK", message: "NETWORK" })
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it("preserves AbortError and does not try to recover an aborted request", async () => {
    const controller = new AbortController()
    const error = new DOMException("Cancelled", "AbortError")
    const fetchMock = vi.fn(async () => {
      controller.abort(error)
      throw error
    })
    vi.stubGlobal("fetch", fetchMock)
    const { api } = await import("./api")
    await expect(api("/trips", { signal: controller.signal })).rejects.toBe(error)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it("does not retry a caller aborted while the shared guest request was pending", async () => {
    const guest = deferred<Response>()
    const guestStarted = deferred<void>()
    const controller = new AbortController()
    const abort = new DOMException("Cancelled", "AbortError")
    const fetchMock = vi.fn(async (url: string) => {
      if (url === "/api/auth/guest") {
        guestStarted.resolve()
        return guest.promise
      }
      return unauthorized()
    })
    vi.stubGlobal("fetch", fetchMock)
    const { api } = await import("./api")
    const request = api("/trips", { signal: controller.signal })
    await guestStarted.promise
    controller.abort(abort)
    const rejected = expect(request).rejects.toBe(abort)
    guest.resolve(Response.json(me))
    await rejected
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual(["/api/trips", "/api/auth/guest"])
  })

  it("supports successful no-content responses and preserves Headers input", async () => {
    const fetchMock = vi.fn(async () => new Response(null, { status: 204 }))
    vi.stubGlobal("fetch", fetchMock)
    const { api } = await import("./api")
    expect(
      await api("/trips/trip-id", {
        method: "PATCH",
        headers: new Headers({ "X-Request-ID": "request-id" }),
        body: JSON.stringify({ title: "New title" }),
      }),
    ).toBeUndefined()
    const init = (fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1]
    const headers = new Headers(init.headers)
    expect(headers.get("Content-Type")).toBe("application/json")
    expect(headers.get("X-Request-ID")).toBe("request-id")
    expect(init.credentials).toBe("same-origin")
  })
})
