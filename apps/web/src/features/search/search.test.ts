import type { Place } from "@route-atlas/core"
import { createMockGeoClient } from "@route-atlas/core/mockGeo"
import { afterEach, describe, expect, it, vi } from "vitest"
import { confirmOnce, resolveBatch, selectedBatchPlaces } from "./batchImport"
import type { GeoClient } from "./GeoClient"
import { addTargets, batchLinesFromPaste, isGeoQuota, normalizeBatchLines } from "./searchUtils"
import { scheduleSuggestions } from "./suggestions"

const place = (id: string): Place => ({
  id,
  name: id,
  address: id,
  lat: 30,
  lng: 104,
  source: "mock",
})
const baseClient: GeoClient = createMockGeoClient()
function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (error: unknown) => void
  const promise = new Promise<T>((yes, no) => {
    resolve = yes
    reject = no
  })
  return { promise, resolve, reject }
}

// All request helpers are independent of a DOM/test renderer; their effect cleanup is exercised here.
afterEach(() => {
  vi.useRealTimers()
})

describe("paste and targets", () => {
  it("only intercepts multiline pastes and normalizes CRLF, CR and empty rows", () => {
    expect(batchLinesFromPaste("宽窄巷子")).toBeNull()
    expect(batchLinesFromPaste(" 宽窄巷子\r\n\n 锦里古街\r 武侯祠 ")).toEqual([
      "宽窄巷子",
      "锦里古街",
      "武侯祠",
    ])
    expect(batchLinesFromPaste(" \n ")).toEqual([])
  })
  it("enforces thirty rows and sixty Unicode code points per row", () => {
    const lines = normalizeBatchLines(Array.from({ length: 31 }, () => "😀".repeat(65)))
    expect(lines).toHaveLength(30)
    expect(lines[0]).toBe("😀".repeat(60))
  })
  it("preserves all day targets and offers exactly one pool, even for an empty trip", () => {
    const day = { id: "day", n: 1, color: 2, title: "Custom" }
    expect(addTargets([day, { id: "pool", n: 0, color: 0 }])).toEqual([
      { kind: "day", ...day },
      { kind: "pool", id: "pool" },
    ])
    expect(addTargets([])).toEqual([{ kind: "pool", id: "pool" }])
  })
  it("recognizes quota errors without trusting upstream messages", () => {
    expect(isGeoQuota({ code: "GEO_QUOTA" })).toBe(true)
    expect(isGeoQuota({ error: { code: "GEO_QUOTA", message: "secret upstream detail" } })).toBe(
      true,
    )
    expect(isGeoQuota(new Error("GEO_QUOTA"))).toBe(false)
  })
})

describe("suggestion requests", () => {
  it("waits for the full 250ms before invoking the client", async () => {
    vi.useFakeTimers()
    const suggest = vi.fn().mockResolvedValue([place("one")])
    const state = vi.fn()
    const cancel = scheduleSuggestions({ ...baseClient, suggest }, "query", "region", state)
    expect(state).toHaveBeenLastCalledWith({
      query: "query",
      region: "region",
      status: "loading",
      results: [],
    })
    await vi.advanceTimersByTimeAsync(249)
    expect(suggest).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(1)
    expect(suggest).toHaveBeenCalledTimes(1)
    expect(suggest).toHaveBeenCalledWith("query", {
      region: "region",
      signal: expect.any(AbortSignal),
    })
    expect(state).toHaveBeenLastCalledWith({
      query: "query",
      region: "region",
      status: "ready",
      results: [place("one")],
    })
    cancel()
  })
  it("cancels pending debounce work when a new input arrives", async () => {
    vi.useFakeTimers()
    const suggest = vi.fn().mockResolvedValue([])
    const client = { ...baseClient, suggest }
    const cancel = scheduleSuggestions(client, "old", "city", vi.fn())
    await vi.advanceTimersByTimeAsync(100)
    cancel()
    const stop = scheduleSuggestions(client, "new", "city", vi.fn())
    await vi.advanceTimersByTimeAsync(250)
    expect(suggest).toHaveBeenCalledTimes(1)
    expect(suggest.mock.calls[0]?.[0]).toBe("new")
    stop()
  })
  it("never publishes late results even if a client ignores cancellation", async () => {
    vi.useFakeTimers()
    const pending = deferred<Place[]>()
    const suggest = vi.fn().mockReturnValue(pending.promise)
    const state = vi.fn()
    const cancel = scheduleSuggestions({ ...baseClient, suggest }, "old", "city", state)
    await vi.advanceTimersByTimeAsync(250)
    cancel()
    expect(suggest.mock.calls[0]?.[1].signal.aborted).toBe(true)
    pending.resolve([place("stale")])
    await vi.advanceTimersByTimeAsync(0)
    expect(state).toHaveBeenCalledTimes(1)
  })
  it.each([
    [{ code: "GEO_QUOTA" }, "quota"],
    [new Error("network"), "error"],
  ])("localizes errors as state %s", async (error, expected) => {
    vi.useFakeTimers()
    const state = vi.fn()
    const cancel = scheduleSuggestions(
      { ...baseClient, suggest: vi.fn().mockRejectedValue(error) },
      "query",
      "city",
      state,
    )
    await vi.advanceTimersByTimeAsync(250)
    expect(state.mock.lastCall?.[0].status).toBe(expected)
    expect(state.mock.lastCall?.[0]).not.toHaveProperty("message")
    cancel()
  })
  it("handles synchronously thrown client errors", async () => {
    vi.useFakeTimers()
    const state = vi.fn()
    scheduleSuggestions(
      {
        ...baseClient,
        suggest: () => {
          throw new Error("sync")
        },
      },
      "query",
      "city",
      state,
    )
    await vi.advanceTimersByTimeAsync(250)
    expect(state.mock.lastCall?.[0].status).toBe("error")
  })
  it("does not request an empty query", async () => {
    vi.useFakeTimers()
    const suggest = vi.fn()
    const state = vi.fn()
    scheduleSuggestions({ ...baseClient, suggest }, "", "city", state)
    await vi.advanceTimersByTimeAsync(250)
    expect(suggest).not.toHaveBeenCalled()
    expect(state.mock.lastCall?.[0].status).toBe("idle")
  })
  it("caps upstream results to ten", async () => {
    vi.useFakeTimers()
    const state = vi.fn()
    scheduleSuggestions(
      {
        ...baseClient,
        suggest: async () => Array.from({ length: 15 }, (_, i) => place(String(i))),
      },
      "q",
      "city",
      state,
    )
    await vi.advanceTimersByTimeAsync(250)
    expect(state.mock.lastCall?.[0].results).toHaveLength(10)
  })
})

describe("batch requests and confirmation", () => {
  it("resolves rows with a maximum of three candidates and keeps unmatched rows", async () => {
    const state = vi.fn()
    const stop = resolveBatch(
      {
        ...baseClient,
        resolveBatch: async () => [
          { line: "one", candidates: [1, 2, 3, 4].map((i) => place(String(i))) },
        ],
      },
      ["one", "two"],
      "city",
      state,
    )
    await vi.waitFor(() => expect(state.mock.lastCall?.[0].status).toBe("ready"))
    expect(state.mock.lastCall?.[0].rows).toEqual([
      { line: "one", candidates: [1, 2, 3].map((i) => place(String(i))) },
      { line: "two", candidates: [] },
    ])
    stop()
  })
  it("does not publish a cancelled batch result", async () => {
    const pending = deferred<{ line: string; candidates: Place[] }[]>()
    const state = vi.fn()
    const request = vi.fn().mockReturnValue(pending.promise)
    const cancel = resolveBatch({ ...baseClient, resolveBatch: request }, ["one"], "city", state)
    await Promise.resolve()
    cancel()
    pending.resolve([{ line: "one", candidates: [place("old")] }])
    await pending.promise
    await Promise.resolve()
    expect(state).toHaveBeenCalledTimes(1)
    expect(request.mock.calls[0]?.[2].signal.aborted).toBe(true)
  })
  it("does not publish a cancelled error", async () => {
    const pending = deferred<{ line: string; candidates: Place[] }[]>()
    const state = vi.fn()
    const cancel = resolveBatch(
      { ...baseClient, resolveBatch: () => pending.promise },
      ["one"],
      "city",
      state,
    )
    await Promise.resolve()
    cancel()
    pending.reject(new Error("stale"))
    await Promise.resolve()
    await Promise.resolve()
    await Promise.resolve()
    expect(state).toHaveBeenCalledTimes(1)
  })
  it.each([
    [{ error: { code: "GEO_QUOTA" } }, "quota"],
    [new Error("network"), "error"],
  ])("handles batch failure %s", async (error, expected) => {
    const state = vi.fn()
    resolveBatch(
      {
        ...baseClient,
        resolveBatch: async () => {
          throw error
        },
      },
      ["one"],
      "city",
      state,
    )
    await vi.waitFor(() => expect(state.mock.lastCall?.[0].status).toBe(expected))
    expect(state.mock.lastCall?.[0].rows).toEqual([{ line: "one", candidates: [] }])
  })
  it("only confirms selected places, respecting skip, missing candidates and duplicate lines", () => {
    const rows = [
      { line: "same", candidates: [place("a"), place("b")] },
      { line: "same", candidates: [place("c")] },
      { line: "missing", candidates: [] },
    ]
    expect(selectedBatchPlaces(rows, [1, -1, 0])).toEqual([place("b")])
    expect(selectedBatchPlaces(rows, [0, 0, 5])).toEqual([place("a"), place("c")])
    expect(selectedBatchPlaces(rows, [])).toEqual([])
  })
  it("allows another confirmation after the caller rejects an import", () => {
    const onConfirm = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true)
    const confirm = confirmOnce(onConfirm)
    expect(confirm([place("a")])).toBe(false)
    expect(confirm([place("b")])).toBe(true)
    expect(confirm([place("c")])).toBe(false)
    expect(onConfirm).toHaveBeenCalledTimes(2)
  })
  it("calls confirmation only once and never confirms an empty selection", () => {
    const onConfirm = vi.fn()
    const confirm = confirmOnce(onConfirm)
    expect(confirm([])).toBe(false)
    expect(confirm([place("a")])).toBe(true)
    expect(confirm([place("b")])).toBe(false)
    expect(onConfirm).toHaveBeenCalledExactlyOnceWith([place("a")])
  })
})
