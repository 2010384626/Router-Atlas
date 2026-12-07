import { describe, expect, it } from "vitest"
import {
  type GoProgress,
  GoProgressStore,
  goProgressKey,
  isPreviousSwipe,
  parseGoProgress,
  reconcileGoProgress,
  stepGoProgress,
} from "./progress"

const ids = ["a", "b", "c"]
const first = () => reconcileGoProgress(null, ids)
const at = (currentStopId: string, order = ids): GoProgress => ({
  currentStopId,
  order,
  complete: false,
})

function memoryStorage() {
  const values = new Map<string, string>()
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value)
    },
  }
}

describe("local go progress", () => {
  it("advances through the day and restores progress/completion on a fresh store", () => {
    const storage = memoryStorage()
    const store = new GoProgressStore(() => storage)
    let progress = first()
    expect(progress).toEqual(at("a"))
    for (const expected of ["b", "c", null]) {
      progress = stepGoProgress(progress, ids, 1)
      expect(progress.currentStopId).toBe(expected)
      expect(store.save("trip", "day", progress)).toBe(true)
      expect(new GoProgressStore(() => storage).read("trip", "day").progress).toEqual(progress)
    }
    expect(progress.complete).toBe(true)
    expect(stepGoProgress(progress, ids, 1)).toBe(progress)
    expect(stepGoProgress(progress, ids, -1)).toEqual(at("c"))
  })

  it("guards first/last boundaries, a one-place day and empty days", () => {
    expect(stepGoProgress(first(), ids, -1)).toEqual(first())
    expect(stepGoProgress(null, ["only"], 1)).toEqual({
      currentStopId: null,
      order: ["only"],
      complete: true,
    })
    expect(stepGoProgress(null, [], 1)).toEqual({
      currentStopId: null,
      order: [],
      complete: false,
    })
    expect(stepGoProgress(at("b"), [], -1).complete).toBe(false)
  })

  it("anchors to a stable ID after every reorder instead of an old numeric index", () => {
    for (const reordered of [
      ["c", "a", "b"],
      ["b", "c", "a"],
      ["a", "c", "b"],
    ]) {
      const progress = reconcileGoProgress(at("b"), reordered)
      expect(progress.currentStopId).toBe("b")
      expect(progress.order).toEqual(reordered)
    }
    expect(stepGoProgress(at("b"), ["b", "c", "a"], 1).currentStopId).toBe("c")
    expect(stepGoProgress(at("b"), ["c", "b", "a"], -1).currentStopId).toBe("c")
  })

  it("updates the next place after deletion without moving the current place", () => {
    const progress = reconcileGoProgress(at("a"), ["a", "c"])
    expect(progress.currentStopId).toBe("a")
    expect(stepGoProgress(progress, ["a", "c"], 1).currentStopId).toBe("c")
  })

  it("falls to a surviving old successor when current is deleted, even after remote reordering", () => {
    expect(reconcileGoProgress(at("b"), ["c", "a"]).currentStopId).toBe("c")
    expect(reconcileGoProgress(at("b", ["a", "b", "c", "d"]), ["d", "a"]).currentStopId).toBe("d")
  })

  it("falls back to an old predecessor then first new place, never completing by deletion", () => {
    expect(reconcileGoProgress(at("c"), ["a", "b"])).toEqual(at("b", ["a", "b"]))
    expect(reconcileGoProgress(at("b"), ["x", "y"])).toEqual(at("x", ["x", "y"]))
  })

  it("keeps completion through reorder/deletion but resumes for newly added IDs", () => {
    const complete = stepGoProgress(at("c"), ids, 1)
    expect(reconcileGoProgress(complete, ["b", "a"]).complete).toBe(true)
    expect(reconcileGoProgress(complete, ["a", "new", "b", "c"]).currentStopId).toBe("new")
    expect(reconcileGoProgress(complete, []).complete).toBe(false)
  })

  it("ignores a stale departing card's arrival or swipe callback", () => {
    const second = stepGoProgress(first(), ids, 1, "a")
    expect(second.currentStopId).toBe("b")
    expect(stepGoProgress(second, ids, 1, "a")).toBe(second)
    expect(stepGoProgress(second, ids, -1, "a")).toBe(second)
  })

  it("retains identity for unchanged reconciliations", () => {
    const progress = at("b")
    expect(reconcileGoProgress(progress, [...ids])).toBe(progress)
  })

  it.each([
    null,
    "",
    "{",
    "null",
    "[]",
    "42",
    "{}",
    JSON.stringify({ currentStopId: "missing", order: ids, complete: false }),
    JSON.stringify({ currentStopId: "a", order: ids, complete: true }),
    JSON.stringify({ currentStopId: null, order: [], complete: true }),
    JSON.stringify({ currentStopId: "a", order: ["a", "a"], complete: false }),
    JSON.stringify({ currentStopId: null, order: ids, complete: false }),
    JSON.stringify({ currentStopId: "a", order: ids, complete: "false" }),
    JSON.stringify({ currentStopId: "a", order: ["a", 1], complete: false }),
    JSON.stringify({
      currentStopId: null,
      order: Array.from({ length: 41 }, (_, n) => `p${n}`),
      complete: true,
    }),
    "x".repeat(16_001),
  ])("ignores malformed or oversized stored progress: %s", (raw) => {
    expect(parseGoProgress(raw)).toBeNull()
  })

  it("persists only IDs and completion, isolating trip/day keys", () => {
    const storage = memoryStorage()
    const store = new GoProgressStore(() => storage)
    const dirty = { ...at("b"), name: "Private name", lat: 30, lng: 104, token: "secret" }
    expect(parseGoProgress(JSON.stringify(dirty))).toEqual(at("b"))
    store.save("trip", "day", dirty)
    expect(goProgressKey("trip", "day")).toBe("ra.go.v1.trip.day")
    expect(JSON.parse(storage.getItem(goProgressKey("trip", "day")) ?? "{}")).toEqual(at("b"))
    expect(store.read("other-trip", "day").progress).toBeNull()
    expect(store.read("trip", "other-day").progress).toBeNull()
  })

  it("supports blocked storage reads/writes and re-entry with in-memory progress", () => {
    const store = new GoProgressStore(() => {
      throw new Error("SecurityError")
    })
    expect(store.read("trip", "day")).toEqual({ progress: null, persistent: false })
    expect(store.save("trip", "day", at("b"))).toBe(false)
    expect(store.read("trip", "day")).toEqual({ progress: at("b"), persistent: false })
  })

  it("does not roll back to stale disk data when only writes fail, and can recover storage", () => {
    const storage = memoryStorage()
    storage.setItem(goProgressKey("trip", "day"), JSON.stringify(first()))
    let writable = false
    const store = new GoProgressStore(() => ({
      getItem: storage.getItem,
      setItem: (key, value) => {
        if (!writable) throw new Error("QuotaExceededError")
        storage.setItem(key, value)
      },
    }))
    store.save("trip", "day", at("b"))
    expect(store.read("trip", "day").progress?.currentStopId).toBe("b")
    writable = true
    expect(store.save("trip", "day", at("c"))).toBe(true)
    expect(new GoProgressStore(() => storage).read("trip", "day").progress?.currentStopId).toBe("c")
  })

  it("accepts a deliberate right swipe without treating left/vertical/short gestures as previous", () => {
    expect(isPreviousSwipe(48, 12)).toBe(true)
    expect(isPreviousSwipe(80, -30)).toBe(true)
    expect(isPreviousSwipe(47, 0)).toBe(false)
    expect(isPreviousSwipe(-80, 0)).toBe(false)
    expect(isPreviousSwipe(80, 50)).toBe(false)
    expect(isPreviousSwipe(0, 80)).toBe(false)
  })
})
