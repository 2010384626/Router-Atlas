import {
  addStop,
  initTripDoc,
  LOCAL_ORIGIN,
  type OptimizeResponse,
  removeDay,
  toSnapshot,
  updateDay,
  updateStop,
} from "@route-atlas/core"
import { afterEach, describe, expect, it, vi } from "vitest"
import * as Y from "yjs"
import { getUndoManager } from "@/features/trip/useUndoRedo"
import { createOrderOptimizer, orderFingerprint, validOrderResult } from "./optimizer"
import { savingsMessage } from "./savings"

function fixture(previewMs = 700) {
  const doc = new Y.Doc()
  initTripDoc(doc, { title: "Trip", regionName: "City", regionLat: 30.6, regionLng: 104.06 })
  const dayId = toSnapshot(doc).days[0].id
  for (let i = 0; i < 6; i++)
    addStop(
      doc,
      { name: `Place ${i}`, address: "", lat: 30.6 + i / 100, lng: 104.06 },
      { dayId },
      "local",
    )
  const original = toSnapshot(doc).days[0].stops.map((stop) => stop.id)
  const result: OptimizeResponse = {
    order: [original[0], original[2], original[4], original[1], original[3], original[5]],
    before: { distanceM: 10000, durationS: 1000 },
    after: { distanceM: 8000, durationS: 800 },
    improved: true,
    source: "road",
  }
  const callbacks = {
    focus: vi.fn(),
    running: vi.fn(),
    preview: vi.fn(),
    changed: vi.fn(),
    unchanged: vi.fn(),
    failed: vi.fn(),
    committed: vi.fn(),
    canWrite: vi.fn(() => true),
    request: vi.fn(async () => result),
  }
  const undoManager = getUndoManager(doc)
  const optimizer = createOrderOptimizer({
    ...callbacks,
    tripId: "trip",
    doc,
    undoManager,
    previewMs: () => previewMs,
  })
  const order = () => toSnapshot(doc).days[0]?.stops.map((stop) => stop.id)
  return { doc, dayId, original, result, callbacks, optimizer, order, undoManager }
}

afterEach(() => {
  vi.useRealTimers()
})

describe("M6 local optimization transaction", () => {
  it("previews without writing, commits once at 700ms and undoes exactly that order", async () => {
    vi.useFakeTimers()
    const f = fixture()
    const update = vi.fn()
    f.doc.on("update", update)
    const run = f.optimizer.optimize(f.dayId)
    await vi.advanceTimersByTimeAsync(0)
    expect(f.callbacks.preview).toHaveBeenLastCalledWith({ dayId: f.dayId, order: f.result.order })
    expect(f.order()).toEqual(f.original)
    await vi.advanceTimersByTimeAsync(699)
    expect(update).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(1)
    await run
    expect(update).toHaveBeenCalledTimes(1)
    expect(f.undoManager.undoStack).toHaveLength(1)
    expect(f.order()).toEqual(f.result.order)
    f.undoManager.undo()
    expect(f.order()).toEqual(f.original)
    expect(f.callbacks.committed).toHaveBeenCalledTimes(1)
    f.doc.destroy()
  })

  it.each(["mode", "lock", "remove"])("cancels preview on a concurrent %s change", async (kind) => {
    vi.useFakeTimers()
    const f = fixture()
    const run = f.optimizer.optimize(f.dayId)
    await vi.advanceTimersByTimeAsync(100)
    f.doc.transact(() => {
      if (kind === "mode") updateDay(f.doc, f.dayId, { mode: "walking" })
      else if (kind === "lock") updateDay(f.doc, f.dayId, { lockEnd: true })
      else removeDay(f.doc, f.dayId)
    }, "peer")
    await vi.advanceTimersByTimeAsync(1000)
    await run
    expect(f.callbacks.changed).toHaveBeenCalledTimes(1)
    expect(f.callbacks.committed).not.toHaveBeenCalled()
    expect(f.callbacks.preview).toHaveBeenLastCalledWith(null)
    expect(f.order()).not.toEqual(f.result.order)
    f.doc.destroy()
  })

  it("does not invalidate a route order for names, notes, or presence", async () => {
    vi.useFakeTimers()
    const f = fixture()
    const run = f.optimizer.optimize(f.dayId)
    await vi.advanceTimersByTimeAsync(200)
    updateStop(f.doc, f.original[0], { name: "New name", note: "Parking" })
    await vi.advanceTimersByTimeAsync(500)
    await run
    expect(f.callbacks.changed).not.toHaveBeenCalled()
    expect(f.order()).toEqual(f.result.order)
    f.doc.destroy()
  })

  it("drops a late non-cancellable response after input changes or disposal", async () => {
    const f = fixture(0)
    let resolve!: (value: OptimizeResponse) => void
    f.callbacks.request.mockImplementation(
      () =>
        new Promise((r) => {
          resolve = r
        }),
    )
    const run = f.optimizer.optimize(f.dayId)
    updateDay(f.doc, f.dayId, { mode: "walking" })
    resolve(f.result)
    await run
    expect(f.order()).toEqual(f.original)
    expect(f.callbacks.changed).toHaveBeenCalledTimes(1)
    const second = f.optimizer.optimize(f.dayId)
    f.optimizer.dispose()
    resolve(f.result)
    await second
    expect(f.callbacks.committed).not.toHaveBeenCalled()
    f.doc.destroy()
  })

  it("checks write permission again after network and does not write for viewers", async () => {
    const f = fixture(0)
    f.callbacks.canWrite.mockReturnValue(false)
    await f.optimizer.optimize(f.dayId)
    expect(f.callbacks.request).not.toHaveBeenCalled()
    f.callbacks.canWrite.mockReturnValue(true)
    let resolve!: (value: OptimizeResponse) => void
    f.callbacks.request.mockImplementation(
      () =>
        new Promise((r) => {
          resolve = r
        }),
    )
    const run = f.optimizer.optimize(f.dayId)
    f.callbacks.canWrite.mockReturnValue(false)
    resolve(f.result)
    await run
    expect(f.callbacks.committed).not.toHaveBeenCalled()
    expect(f.order()).toEqual(f.original)
    f.doc.destroy()
  })

  it("deduplicates clicks, preserves content on failure and handles no improvement", async () => {
    const f = fixture(0)
    let resolve!: (value: OptimizeResponse) => void
    f.callbacks.request.mockImplementation(
      () =>
        new Promise((r) => {
          resolve = r
        }),
    )
    const run = f.optimizer.optimize(f.dayId)
    await f.optimizer.optimize(f.dayId)
    expect(f.callbacks.request).toHaveBeenCalledTimes(1)
    resolve({ ...f.result, order: f.original, improved: false })
    await run
    expect(f.callbacks.unchanged).toHaveBeenCalledTimes(1)
    expect(f.callbacks.committed).not.toHaveBeenCalled()
    f.callbacks.request.mockRejectedValue(new Error("offline"))
    await f.optimizer.optimize(f.dayId)
    expect(f.callbacks.failed).toHaveBeenCalledTimes(1)
    expect(f.order()).toEqual(f.original)
    f.doc.destroy()
  })

  it("fingerprint includes ordered stop IDs, coordinates, mode and locks, not notes", () => {
    const f = fixture(0)
    const day = toSnapshot(f.doc).days[0]
    const before = orderFingerprint("trip", day)
    expect(orderFingerprint("other-trip", day)).not.toBe(before)
    expect(orderFingerprint("trip", { ...day, lockStart: true })).not.toBe(before)
    expect(orderFingerprint("trip", { ...day, stops: [...day.stops].reverse() })).not.toBe(before)
    expect(
      orderFingerprint("trip", {
        ...day,
        stops: day.stops.map((s) => ({ ...s, lat: s.lat + 0.000001 })),
      }),
    ).not.toBe(before)
    expect(
      orderFingerprint("trip", { ...day, stops: day.stops.map((s) => ({ ...s, note: "New" })) }),
    ).toBe(before)
    f.doc.destroy()
  })

  it("rejects missing, duplicate, foreign IDs and breached locks before applying", () => {
    const f = fixture(0)
    const day = toSnapshot(f.doc).days[0]
    for (const order of [
      f.result.order.slice(1),
      [...f.result.order, "extra"],
      f.result.order.map(() => f.original[0]),
    ])
      expect(() => validOrderResult(day, { ...f.result, order })).toThrow()
    expect(() =>
      validOrderResult(
        { ...day, lockStart: true },
        { ...f.result, order: [...f.original].reverse() },
      ),
    ).toThrow()
    expect(validOrderResult(day, f.result)).toEqual(f.result)
    f.doc.destroy()
  })

  it("keeps geometry and derived values out of the Yjs document", async () => {
    const f = fixture(0)
    await f.optimizer.optimize(f.dayId)
    expect(JSON.stringify(f.doc.toJSON())).not.toMatch(
      /path|geometry|distanceM|durationS|before|after/,
    )
    expect(f.doc.getMap("stops").size).toBe(6)
    expect(f.undoManager.trackedOrigins.has(LOCAL_ORIGIN)).toBe(true)
    f.doc.destroy()
  })
})

describe("optimization benefit copy", () => {
  const result: OptimizeResponse = {
    order: ["a", "b", "c"],
    before: { distanceM: 100, durationS: 400 },
    after: { distanceM: 150, durationS: 200 },
    source: "road",
    improved: true,
  }
  it("never claims less distance when a faster order is longer", () => {
    expect(savingsMessage(result)).toEqual({
      key: "optimize.successTime",
      distance: 0,
      duration: 200,
    })
    expect(savingsMessage({ ...result, source: "estimate" }).key).toBe(
      "optimize.successTimeEstimate",
    )
  })
  it("compares same-matrix values and has a no-benefit fallback", () => {
    expect(savingsMessage({ ...result, after: { distanceM: 50, durationS: 200 } }).key).toBe(
      "optimize.success",
    )
    expect(savingsMessage({ ...result, after: result.before }).key).toBe("optimize.reordered")
  })
})
