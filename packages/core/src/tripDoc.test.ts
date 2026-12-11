import { afterEach, describe, expect, it, vi } from "vitest"
import * as Y from "yjs"
import { ranksFor } from "./rank"
import { LIMITS } from "./schema"
import {
  addDay,
  addStop,
  applyOrder,
  createTripDoc,
  createUndoManager,
  type DayPatch,
  INIT_ORIGIN,
  initTripDoc,
  isTripDocEmpty,
  LOCAL_ORIGIN,
  moveDay,
  moveStop,
  removeDay,
  removeStop,
  type StopInput,
  stopInputFromPlace,
  TRIP_SCHEMA_VERSION,
  type TripInit,
  TripLimitError,
  toSnapshot,
  updateDay,
  updateMeta,
  updateStop,
} from "./tripDoc"
import { POOL, type Stop, type TripSnapshot } from "./types"

const INIT: TripInit = {
  title: "成都三日",
  regionName: "成都",
  regionLat: 30.572815,
  regionLng: 104.066801,
  createdAt: 1_765_000_000_000,
}
const USER = "user-1"
const EMOJI = "😀"

afterEach(() => {
  vi.restoreAllMocks()
})

// ── 工具 ──

function place(name: string, i = 0): StopInput {
  return { name, address: `${name}的地址`, lat: 30.6 + i / 1000, lng: 104.06 + i / 1000 }
}

const names = (stops: readonly Stop[]) => stops.map((stop) => stop.name)
const dayIdsOf = (doc: Y.Doc) => toSnapshot(doc).days.map((day) => day.id)
const stopsOf = (doc: Y.Doc, dayId: string): readonly Stop[] => {
  const snapshot = toSnapshot(doc)
  return dayId === POOL
    ? snapshot.pool
    : (snapshot.days.find((day) => day.id === dayId)?.stops ?? [])
}
const namesIn = (doc: Y.Doc, dayId: string) => names(stopsOf(doc, dayId))
const rawStop = (doc: Y.Doc, id: string) => doc.getMap<unknown>("stops").get(id) as Y.Map<unknown>
const ymap = (fields: Record<string, unknown>) => new Y.Map<unknown>(Object.entries(fields))

function countUpdates(doc: Y.Doc, fn: () => void): number {
  let count = 0
  const onUpdate = () => {
    count++
  }
  doc.on("update", onUpdate)
  try {
    fn()
  } finally {
    doc.off("update", onUpdate)
  }
  return count
}

/** fn 必须抛错，且文档没有任何变化；返回抛出的错误 */
function expectRejected(doc: Y.Doc, fn: () => void): unknown {
  const before = Y.encodeStateAsUpdate(doc)
  let error: unknown
  const updates = countUpdates(doc, () => {
    try {
      fn()
    } catch (caught) {
      error = caught
    }
  })
  expect(error).toBeDefined()
  expect(updates).toBe(0)
  expect(Y.encodeStateAsUpdate(doc)).toEqual(before)
  return error
}

/**
 * 常用夹具：Day 1 [A, B, C, D]、Day 2 [E, F]、Day 3 []，候选池 [P, Q]。
 * ids 按站点名索引。
 */
function fixture() {
  const doc = createTripDoc(INIT)
  addDay(doc)
  addDay(doc)
  const [d1, d2, d3] = dayIdsOf(doc)
  const ids: Record<string, string> = {}
  const add = (dayId: string, list: string[]) => {
    for (const [i, name] of list.entries())
      ids[name] = addStop(doc, place(name, i), { dayId }, USER)
  }
  add(d1, ["A", "B", "C", "D"])
  add(d2, ["E", "F"])
  add(POOL, ["P", "Q"])
  return { doc, d1, d2, d3, ids }
}

/** 直接写原始数据（不经过 action），用来构造各种不合法的文档 */
function rawDoc(build: (days: Y.Map<unknown>, stops: Y.Map<unknown>) => void): Y.Doc {
  const doc = new Y.Doc()
  doc.transact(() => build(doc.getMap<unknown>("days"), doc.getMap<unknown>("stops")))
  return doc
}

const STOP_BASE = { dayId: "d1", rank: "a1", name: "X", lat: 30, lng: 104 }

function without(fields: Record<string, unknown>, key: string): Record<string, unknown> {
  const copy = { ...fields }
  delete copy[key]
  return copy
}

// ── 派生规则（§5.2） ──

describe("toSnapshot: derivation rules", () => {
  it("returns defaults for an empty document", () => {
    expect(toSnapshot(new Y.Doc())).toEqual({
      meta: {
        schemaVersion: 0,
        title: "",
        regionName: "",
        regionLat: 0,
        regionLng: 0,
        createdAt: 0,
      },
      days: [],
      pool: [],
      stopCount: 0,
    })
  })

  it("sorts days by (rank, id) with plain string comparison", () => {
    const doc = rawDoc((days) => {
      days.set("a", ymap({ rank: "a1" }))
      days.set("B", ymap({ rank: "a1" }))
      days.set("late", ymap({ rank: "a2" }))
      days.set("first", ymap({ rank: "Zz" }))
      days.set("zero", ymap({ rank: "a0" }))
    })
    // localeCompare 会把 a0 排在 Zz 前、a 排在 B 前
    expect(dayIdsOf(doc)).toEqual(["first", "zero", "B", "a", "late"])
  })

  it("sorts stops by (rank, id) inside each day and inside the pool", () => {
    const doc = rawDoc((days, stops) => {
      days.set("d1", ymap({ rank: "a0" }))
      stops.set("s-b", ymap({ ...STOP_BASE, name: "tie b", rank: "a1" }))
      stops.set("s-a", ymap({ ...STOP_BASE, name: "tie a", rank: "a1" }))
      stops.set("s-0", ymap({ ...STOP_BASE, name: "first", rank: "Zz" }))
      stops.set("s-2", ymap({ ...STOP_BASE, name: "last", rank: "a2" }))
      stops.set("p-B", ymap({ ...STOP_BASE, dayId: POOL, name: "pool B", rank: "a0" }))
      stops.set("p-a", ymap({ ...STOP_BASE, dayId: POOL, name: "pool a", rank: "a0" }))
    })
    expect(namesIn(doc, "d1")).toEqual(["first", "tie a", "tie b", "last"])
    expect(namesIn(doc, POOL)).toEqual(["pool B", "pool a"])
  })

  it("puts stops whose dayId points to a missing day into the pool", () => {
    const doc = rawDoc((days, stops) => {
      days.set("d1", ymap({ rank: "a0" }))
      stops.set("s1", ymap({ ...STOP_BASE, dayId: "gone", name: "dangling" }))
      stops.set("s2", ymap({ ...STOP_BASE, dayId: POOL, name: "pooled", rank: "a2" }))
      stops.set("s3", ymap({ ...STOP_BASE, name: "in day" }))
    })
    const snapshot = toSnapshot(doc)
    expect(names(snapshot.pool)).toEqual(["dangling", "pooled"])
    expect(snapshot.pool.map((stop) => stop.dayId)).toEqual([POOL, POOL])
    expect(names(snapshot.days[0].stops)).toEqual(["in day"])
    expect(snapshot.stopCount).toBe(3)
  })

  it("ignores days without a string rank (and their stops go to the pool)", () => {
    const doc = rawDoc((days, stops) => {
      days.set("ok", ymap({ rank: "a1" }))
      days.set("noRank", ymap({ title: "no rank" }))
      days.set("numberRank", ymap({ rank: 3 }))
      days.set("notAMap", "a0")
      days.set(POOL, ymap({ rank: "a0" }))
      stops.set("s1", ymap({ ...STOP_BASE, dayId: "noRank", name: "orphan" }))
    })
    const snapshot = toSnapshot(doc)
    expect(snapshot.days.map((day) => day.id)).toEqual(["ok"])
    expect(names(snapshot.pool)).toEqual(["orphan"])
  })

  it.each([
    ["missing name", without(STOP_BASE, "name")],
    ["a non-string name", { ...STOP_BASE, name: 42 }],
    ["missing lat", without(STOP_BASE, "lat")],
    ["a string lat", { ...STOP_BASE, lat: "30" }],
    ["a NaN lat", { ...STOP_BASE, lat: Number.NaN }],
    ["an out-of-range lat", { ...STOP_BASE, lat: 91 }],
    ["missing lng", without(STOP_BASE, "lng")],
    ["an infinite lng", { ...STOP_BASE, lng: Number.POSITIVE_INFINITY }],
    ["an out-of-range lng", { ...STOP_BASE, lng: -180.5 }],
    ["missing rank", without(STOP_BASE, "rank")],
    ["a non-string rank", { ...STOP_BASE, rank: 1 }],
    ["missing dayId", without(STOP_BASE, "dayId")],
    ["a null dayId", { ...STOP_BASE, dayId: null }],
  ])("ignores a stop with %s", (_, fields) => {
    const doc = rawDoc((days, stops) => {
      days.set("d1", ymap({ rank: "a0" }))
      stops.set("good", ymap({ ...STOP_BASE, name: "good", rank: "a0" }))
      stops.set("bad", ymap(fields))
    })
    const snapshot = toSnapshot(doc)
    expect(names(snapshot.days[0].stops)).toEqual(["good"])
    expect(snapshot.pool).toEqual([])
    expect(snapshot.stopCount).toBe(1)
  })

  it("ignores stop entries that are not Y.Maps", () => {
    const doc = rawDoc((days, stops) => {
      days.set("d1", ymap({ rank: "a0" }))
      stops.set("string", "hello")
      stops.set("plain", { ...STOP_BASE })
      stops.set("number", 5)
    })
    expect(toSnapshot(doc).stopCount).toBe(0)
  })

  it("fills in day defaults for missing or invalid optional fields", () => {
    const expected = {
      title: "",
      date: null,
      mode: "driving",
      color: 0,
      lockStart: false,
      lockEnd: false,
      stops: [],
    }
    const doc = rawDoc((days) => {
      days.set("bare", ymap({ rank: "a0" }))
      days.set(
        "junk",
        ymap({
          rank: "a1",
          title: 5,
          date: "2026-02-30",
          mode: "flying",
          color: 8,
          lockStart: "yes",
          lockEnd: 1,
        }),
      )
    })
    const [bare, junk] = toSnapshot(doc).days
    expect(bare).toEqual({ id: "bare", rank: "a0", ...expected })
    expect(junk).toEqual({ id: "junk", rank: "a1", ...expected })
  })

  it.each([
    ["date", "2026/12/06"],
    ["date", 20261206],
    ["color", -1],
    ["color", 2.5],
    ["color", "3"],
  ])("treats day %s = %o as missing", (key, value) => {
    const doc = rawDoc((days) => days.set("d", ymap({ rank: "a0", [key]: value })))
    expect(toSnapshot(doc).days[0]).toMatchObject({ date: null, color: 0 })
  })

  it("keeps valid day fields", () => {
    const fields = {
      rank: "a0",
      title: "到达日",
      date: "2026-12-06",
      mode: "walking",
      color: 7,
      lockStart: true,
      lockEnd: true,
    }
    const doc = rawDoc((days) => days.set("d", ymap(fields)))
    expect(toSnapshot(doc).days[0]).toEqual({ id: "d", ...fields, stops: [] })
  })

  it("fills in stop defaults for missing or wrong-typed optional fields", () => {
    const defaults = {
      address: "",
      poiId: null,
      poiSource: null,
      category: null,
      note: "",
      createdBy: "",
      createdAt: 0,
    }
    const doc = rawDoc((days, stops) => {
      days.set("d1", ymap({ rank: "a0" }))
      stops.set("bare", ymap({ ...STOP_BASE, rank: "a0" }))
      stops.set(
        "junk",
        ymap({
          ...STOP_BASE,
          address: 1,
          poiId: 2,
          poiSource: false,
          category: { x: 1 },
          note: null,
          createdBy: 3,
          createdAt: "now",
        }),
      )
    })
    const [bare, junk] = toSnapshot(doc).days[0].stops
    expect(bare).toEqual({ id: "bare", ...STOP_BASE, rank: "a0", ...defaults })
    expect(junk).toEqual({ id: "junk", ...STOP_BASE, ...defaults })
  })

  it("counts every valid stop, pool included", () => {
    const { doc } = fixture()
    expect(toSnapshot(doc).stopCount).toBe(8)
  })
})

// ── 结构共享 ──

describe("toSnapshot: structural sharing with prev", () => {
  /** next 的各部分是否与 prev 是同一个引用 */
  function sharing(prev: TripSnapshot, next: TripSnapshot) {
    return {
      daysArray: next.days === prev.days,
      pool: next.pool === prev.pool,
      meta: next.meta === prev.meta,
      day: (i: number) => next.days[i] === prev.days[i],
      dayStops: (i: number) => next.days[i].stops === prev.days[i].stops,
      stop: (i: number, j: number) => next.days[i].stops[j] === prev.days[i].stops[j],
    }
  }

  it("returns prev itself when nothing changed", () => {
    const { doc } = fixture()
    const first = toSnapshot(doc)
    expect(toSnapshot(doc, first)).toBe(first)
    expect(toSnapshot(doc, null)).toEqual(first)
  })

  it("changing one stop replaces only that stop, its day, its day's stops and the days array", () => {
    const { doc, ids } = fixture()
    const prev = toSnapshot(doc)
    updateStop(doc, ids.B, { note: "带伞" })
    const next = toSnapshot(doc, prev)
    const shared = sharing(prev, next)
    expect(next).not.toBe(prev)
    expect(shared.daysArray).toBe(false)
    expect(shared.day(0)).toBe(false)
    expect(shared.dayStops(0)).toBe(false)
    expect(shared.stop(0, 1)).toBe(false)
    expect(next.days[0].stops[1].note).toBe("带伞")
    // 其余全部复用
    expect([0, 2, 3].map((j) => shared.stop(0, j))).toEqual([true, true, true])
    expect([shared.day(1), shared.day(2), shared.dayStops(1), shared.dayStops(2)]).toEqual([
      true,
      true,
      true,
      true,
    ])
    expect(shared.pool).toBe(true)
    expect(shared.meta).toBe(true)
  })

  it("changing a pool stop replaces only the pool and that stop", () => {
    const { doc, ids } = fixture()
    const prev = toSnapshot(doc)
    updateStop(doc, ids.P, { name: "P2" })
    const next = toSnapshot(doc, prev)
    expect(next.pool).not.toBe(prev.pool)
    expect(next.pool[0]).not.toBe(prev.pool[0])
    expect(next.pool[1]).toBe(prev.pool[1])
    expect(next.days).toBe(prev.days)
    expect(next.meta).toBe(prev.meta)
  })

  it("moving a stop between days replaces both days and nothing else", () => {
    const { doc, d2, ids } = fixture()
    const prev = toSnapshot(doc)
    moveStop(doc, ids.A, { dayId: d2, index: 0 })
    const next = toSnapshot(doc, prev)
    const shared = sharing(prev, next)
    expect([shared.day(0), shared.day(1), shared.day(2)]).toEqual([false, false, true])
    expect(next.days[1].stops[0]).not.toBe(prev.days[0].stops[0])
    expect(next.days[1].stops[1]).toBe(prev.days[1].stops[0])
    expect(next.days[0].stops[0]).toBe(prev.days[0].stops[1])
    expect(shared.pool).toBe(true)
  })

  it("renaming a day keeps its stops array", () => {
    const { doc, d2 } = fixture()
    const prev = toSnapshot(doc)
    updateDay(doc, d2, { title: "第二天" })
    const next = toSnapshot(doc, prev)
    const shared = sharing(prev, next)
    expect(shared.day(1)).toBe(false)
    expect(shared.dayStops(1)).toBe(true)
    expect([shared.day(0), shared.day(2), shared.pool, shared.meta]).toEqual([
      true,
      true,
      true,
      true,
    ])
  })

  it("changing meta keeps days and pool", () => {
    const { doc } = fixture()
    const prev = toSnapshot(doc)
    updateMeta(doc, { title: "新标题" })
    const next = toSnapshot(doc, prev)
    expect(next.meta).not.toBe(prev.meta)
    expect(next.days).toBe(prev.days)
    expect(next.pool).toBe(prev.pool)
  })

  it("removing a stop replaces its day's stops array only", () => {
    const { doc, ids } = fixture()
    const prev = toSnapshot(doc)
    removeStop(doc, ids.C)
    const next = toSnapshot(doc, prev)
    expect(names(next.days[0].stops)).toEqual(["A", "B", "D"])
    expect(next.days[0].stops[0]).toBe(prev.days[0].stops[0])
    expect(next.days[1]).toBe(prev.days[1])
    expect(next.pool).toBe(prev.pool)
    expect(next.stopCount).toBe(prev.stopCount - 1)
  })

  it("is fast: 30 days and 300 stops in well under 50 ms", () => {
    const doc = createTripDoc(INIT)
    for (let i = 1; i < LIMITS.daysMax; i++) addDay(doc)
    const days = dayIdsOf(doc)
    for (let i = 0; i < LIMITS.stopsTotalMax; i++) {
      addStop(doc, place(`S${i}`, i), { dayId: i < 270 ? days[i % 30] : POOL }, USER)
    }
    const fresh: number[] = []
    const incremental: number[] = []
    let prev = toSnapshot(doc)
    for (let round = 0; round < 10; round++) {
      let started = Date.now()
      toSnapshot(doc)
      fresh.push(Date.now() - started)
      updateStop(doc, prev.days[round].stops[0].id, { note: `round ${round}` })
      started = Date.now()
      prev = toSnapshot(doc, prev)
      incremental.push(Date.now() - started)
    }
    expect(prev.stopCount).toBe(300)
    expect(prev.days).toHaveLength(30)
    const average = (values: number[]) =>
      values.reduce((sum, value) => sum + value, 0) / values.length
    expect(average(fresh)).toBeLessThan(50)
    expect(average(incremental)).toBeLessThan(50)
  })
})

// ── 写操作（§5.3） ──

describe("every action is a single LOCAL_ORIGIN transaction", () => {
  type Fixture = ReturnType<typeof fixture>
  const cases: Array<[string, (f: Fixture) => void]> = [
    ["updateMeta", ({ doc }) => updateMeta(doc, { title: "x", regionLat: 31 })],
    ["addDay", ({ doc, d1 }) => addDay(doc, { afterDayId: d1 })],
    ["updateDay", ({ doc, d1 }) => updateDay(doc, d1, { title: "x", mode: "walking" })],
    ["removeDay", ({ doc, d1 }) => removeDay(doc, d1)],
    ["moveDay", ({ doc, d1, d3 }) => moveDay(doc, d3, { before: d1 })],
    ["addStop", ({ doc, d1 }) => addStop(doc, place("N"), { dayId: d1, index: 0 }, USER)],
    ["updateStop", ({ doc, ids }) => updateStop(doc, ids.A, { name: "x", note: "y" })],
    ["moveStop", ({ doc, d2, ids }) => moveStop(doc, ids.A, { dayId: d2, before: ids.F })],
    ["removeStop", ({ doc, ids }) => removeStop(doc, ids.A)],
    ["applyOrder", ({ doc, d1, ids }) => applyOrder(doc, d1, [ids.D, ids.C, ids.B, ids.A])],
  ]
  it.each(cases)("%s", (_, run) => {
    const f = fixture()
    const origins: unknown[] = []
    f.doc.on("afterTransaction", (transaction: Y.Transaction) => origins.push(transaction.origin))
    run(f)
    expect(origins).toEqual([LOCAL_ORIGIN])
  })
})

describe("initTripDoc / createTripDoc / isTripDocEmpty", () => {
  it("writes meta and Day 1 in one transaction", () => {
    const doc = new Y.Doc()
    expect(isTripDocEmpty(doc)).toBe(true)
    const origins: unknown[] = []
    doc.on("afterTransaction", (transaction: Y.Transaction) => origins.push(transaction.origin))
    initTripDoc(doc, INIT)
    expect(origins).toEqual([INIT_ORIGIN])
    expect(isTripDocEmpty(doc)).toBe(false)
    const snapshot = toSnapshot(doc)
    expect(snapshot.meta).toEqual({
      schemaVersion: TRIP_SCHEMA_VERSION,
      title: INIT.title,
      regionName: INIT.regionName,
      regionLat: INIT.regionLat,
      regionLng: INIT.regionLng,
      createdAt: INIT.createdAt,
    })
    expect(snapshot.days).toHaveLength(1)
    expect(snapshot.days[0]).toEqual({
      id: snapshot.days[0].id,
      rank: ranksFor(1)[0],
      title: "",
      date: null,
      mode: "driving",
      color: 0,
      lockStart: false,
      lockEnd: false,
      stops: [],
    })
    expect(snapshot.days[0].id).toMatch(/^[\w-]{21}$/)
    expect(snapshot.stopCount).toBe(0)
  })

  it("stores schemaVersion 1 in meta", () => {
    expect(createTripDoc(INIT).getMap("meta").get("schemaVersion")).toBe(1)
  })

  it("truncates the title, rounds coordinates and defaults createdAt to now", () => {
    vi.spyOn(Date, "now").mockReturnValue(1_765_432_100_000)
    const doc = createTripDoc({
      title: EMOJI.repeat(70),
      regionName: "上海",
      regionLat: 31.2304164,
      regionLng: 121.4737014,
    })
    expect(toSnapshot(doc).meta).toEqual({
      schemaVersion: 1,
      title: EMOJI.repeat(LIMITS.titleMax),
      regionName: "上海",
      regionLat: 31.230416,
      regionLng: 121.473701,
      createdAt: 1_765_432_100_000,
    })
  })

  it("does nothing on a document that is already initialized", () => {
    const doc = createTripDoc(INIT)
    expect(countUpdates(doc, () => initTripDoc(doc, { ...INIT, title: "again" }))).toBe(0)
    expect(toSnapshot(doc).days).toHaveLength(1)
    expect(toSnapshot(doc).meta.title).toBe(INIT.title)
  })

  it("rejects invalid coordinates and leaves the document empty", () => {
    const doc = new Y.Doc()
    expect(expectRejected(doc, () => initTripDoc(doc, { ...INIT, regionLat: 95 }))).toBeInstanceOf(
      RangeError,
    )
    expect(isTripDocEmpty(doc)).toBe(true)
  })
})

describe("updateMeta", () => {
  it("patches only the given fields, truncating and rounding", () => {
    const doc = createTripDoc(INIT)
    updateMeta(doc, { title: "长".repeat(70), regionLat: 31.12345678 })
    expect(toSnapshot(doc).meta).toEqual({
      ...toSnapshot(createTripDoc(INIT)).meta,
      title: "长".repeat(60),
      regionLat: 31.123457,
    })
    updateMeta(doc, { regionName: "上海", regionLng: 121.5 })
    expect(toSnapshot(doc).meta).toMatchObject({ regionName: "上海", regionLng: 121.5 })
  })

  it("writes nothing when nothing changes", () => {
    const doc = createTripDoc(INIT)
    expect(countUpdates(doc, () => updateMeta(doc, {}))).toBe(0)
    expect(countUpdates(doc, () => updateMeta(doc, { title: INIT.title }))).toBe(0)
  })

  it("rejects invalid coordinates without writing anything", () => {
    const doc = createTripDoc(INIT)
    const error = expectRejected(doc, () => updateMeta(doc, { title: "新", regionLng: 181 }))
    expect(error).toBeInstanceOf(RangeError)
    expect(toSnapshot(doc).meta.title).toBe(INIT.title)
  })
})

describe("addDay", () => {
  it("appends a day with defaults and returns its id", () => {
    const doc = createTripDoc(INIT)
    const [d1] = dayIdsOf(doc)
    const id = addDay(doc)
    expect(id).toMatch(/^[\w-]{21}$/)
    expect(dayIdsOf(doc)).toEqual([d1, id])
    expect(toSnapshot(doc).days[1]).toEqual({
      id,
      rank: expect.any(String),
      title: "",
      date: null,
      mode: "driving",
      color: 1,
      lockStart: false,
      lockEnd: false,
      stops: [],
    })
  })

  it("inserts right after afterDayId, or at the end", () => {
    const { doc, d1, d2, d3 } = fixture()
    const afterFirst = addDay(doc, { afterDayId: d1 })
    expect(dayIdsOf(doc)).toEqual([d1, afterFirst, d2, d3])
    const afterLast = addDay(doc, { afterDayId: d3 })
    const unknown = addDay(doc, { afterDayId: "missing" })
    expect(dayIdsOf(doc)).toEqual([d1, afterFirst, d2, d3, afterLast, unknown])
  })

  it("takes the smallest unused color, then wraps by day count", () => {
    const doc = createTripDoc(INIT)
    for (let i = 0; i < 9; i++) addDay(doc)
    const colors = () => toSnapshot(doc).days.map((day) => day.color)
    // 前 8 天用完 0–7；第 9 天 8 % 8 = 0，第 10 天 9 % 8 = 1
    expect(colors()).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 0, 1])
    removeDay(doc, toSnapshot(doc).days[3].id)
    addDay(doc)
    expect(colors()).toEqual([0, 1, 2, 4, 5, 6, 7, 0, 1, 3])
  })

  it("throws TripLimitError past 30 days and leaves the document unchanged", () => {
    const doc = createTripDoc(INIT)
    for (let i = 1; i < LIMITS.daysMax; i++) addDay(doc)
    expect(toSnapshot(doc).days).toHaveLength(30)
    const error = expectRejected(doc, () => addDay(doc))
    expect(error).toBeInstanceOf(TripLimitError)
    expect(error).toMatchObject({ name: "TripLimitError", kind: "days", max: 30 })
  })
})

describe("updateDay", () => {
  it("patches the given fields", () => {
    const { doc, d1 } = fixture()
    updateDay(doc, d1, {
      title: "到达",
      date: "2026-12-06",
      mode: "bicycling",
      color: 5,
      lockStart: true,
      lockEnd: true,
    })
    expect(toSnapshot(doc).days[0]).toMatchObject({
      title: "到达",
      date: "2026-12-06",
      mode: "bicycling",
      color: 5,
      lockStart: true,
      lockEnd: true,
    })
    updateDay(doc, d1, { date: null, lockEnd: false })
    expect(toSnapshot(doc).days[0]).toMatchObject({ title: "到达", date: null, lockEnd: false })
  })

  it("persists transit as the day mode without changing the document schema", () => {
    const { doc, d1 } = fixture()
    updateDay(doc, d1, { mode: "transit" })
    const peer = new Y.Doc()
    Y.applyUpdate(peer, Y.encodeStateAsUpdate(doc))
    expect(toSnapshot(peer).days[0].mode).toBe("transit")
    expect(toSnapshot(peer).meta.schemaVersion).toBe(TRIP_SCHEMA_VERSION)
    expect(peer.getMap("days").toJSON()[d1]).not.toHaveProperty("transitSteps")
    peer.destroy()
    doc.destroy()
  })

  it("truncates the title to 60 code points", () => {
    const { doc, d1 } = fixture()
    // U+20000 是代理对
    updateDay(doc, d1, { title: "𠀀".repeat(61) })
    expect(toSnapshot(doc).days[0].title).toBe("𠀀".repeat(60))
  })

  it.each([
    ["an impossible date", { date: "2026-02-30" }],
    ["a malformed date", { date: "12/06/2026" }],
    ["an unknown mode", { mode: "flight" }],
    ["a color above 7", { color: 8 }],
    ["a fractional color", { color: 1.5 }],
  ])("rejects %s without writing anything", (_, patch) => {
    const { doc, d1 } = fixture()
    const error = expectRejected(doc, () =>
      updateDay(doc, d1, { title: "新", ...(patch as DayPatch) }),
    )
    expect(error).toBeInstanceOf(RangeError)
  })

  it("does nothing for an unknown day or unchanged values", () => {
    const { doc, d1 } = fixture()
    expect(countUpdates(doc, () => updateDay(doc, "missing", { title: "x" }))).toBe(0)
    expect(countUpdates(doc, () => updateDay(doc, d1, { title: "", mode: "driving" }))).toBe(0)
  })
})

describe("removeDay", () => {
  it("moves the day's stops to the end of the pool in order, then deletes the day", () => {
    const { doc, d1, d2, d3, ids } = fixture()
    const before = rawStop(doc, ids.B).toJSON()
    expect(countUpdates(doc, () => removeDay(doc, d1))).toBe(1)
    const snapshot = toSnapshot(doc)
    expect(snapshot.days.map((day) => day.id)).toEqual([d2, d3])
    expect(names(snapshot.pool)).toEqual(["P", "Q", "A", "B", "C", "D"])
    expect(snapshot.pool.every((stop) => stop.dayId === POOL)).toBe(true)
    expect(rawStop(doc, ids.B).get("dayId")).toBe(POOL)
    expect(doc.getMap("days").has(d1)).toBe(false)
    // 只改了 dayId 与 rank
    const after = rawStop(doc, ids.B).toJSON()
    expect({ ...after, dayId: before.dayId, rank: before.rank }).toEqual(before)
    expect(snapshot.stopCount).toBe(8)
  })

  it("removes an empty day", () => {
    const { doc, d1, d2, d3 } = fixture()
    removeDay(doc, d3)
    expect(dayIdsOf(doc)).toEqual([d1, d2])
    expect(namesIn(doc, POOL)).toEqual(["P", "Q"])
  })

  it("does nothing for an unknown day", () => {
    const { doc } = fixture()
    expect(countUpdates(doc, () => removeDay(doc, "missing"))).toBe(0)
  })
})

describe("moveDay", () => {
  it("moves before or after another day, or to the end", () => {
    const { doc, d1, d2, d3 } = fixture()
    const d4 = addDay(doc)
    moveDay(doc, d4, { before: d2 })
    expect(dayIdsOf(doc)).toEqual([d1, d4, d2, d3])
    moveDay(doc, d1, { after: d2 })
    expect(dayIdsOf(doc)).toEqual([d4, d2, d1, d3])
    moveDay(doc, d4, {})
    expect(dayIdsOf(doc)).toEqual([d2, d1, d3, d4])
    // before 优先于 after
    moveDay(doc, d4, { before: d2, after: d3 })
    expect(dayIdsOf(doc)).toEqual([d4, d2, d1, d3])
  })

  it("falls back when an anchor is missing", () => {
    const { doc, d1, d2, d3 } = fixture()
    moveDay(doc, d1, { before: "missing", after: d2 })
    expect(dayIdsOf(doc)).toEqual([d2, d1, d3])
    moveDay(doc, d1, { before: "missing" })
    expect(dayIdsOf(doc)).toEqual([d2, d3, d1])
  })

  it("does nothing when the position would not change", () => {
    const { doc, d1, d2, d3 } = fixture()
    for (const target of [
      { before: d2 },
      { before: d1 },
      { after: d1 },
      { after: "x", before: d2 },
    ]) {
      expect(countUpdates(doc, () => moveDay(doc, d1, target))).toBe(0)
    }
    expect(countUpdates(doc, () => moveDay(doc, d3, {}))).toBe(0)
    expect(countUpdates(doc, () => moveDay(doc, "missing", { before: d1 }))).toBe(0)
    expect(dayIdsOf(doc)).toEqual([d1, d2, d3])
  })
})

describe("addStop", () => {
  it("appends to a day and returns the new id", () => {
    const { doc, d2 } = fixture()
    const id = addStop(doc, place("G"), { dayId: d2 }, USER)
    expect(id).toMatch(/^[\w-]{21}$/)
    expect(namesIn(doc, d2)).toEqual(["E", "F", "G"])
    expect(stopsOf(doc, d2)[2].id).toBe(id)
  })

  it("inserts at index in the group's current order, clamped to the ends", () => {
    const { doc, d1 } = fixture()
    addStop(doc, place("X"), { dayId: d1, index: 0 }, USER)
    addStop(doc, place("Y"), { dayId: d1, index: 2 }, USER)
    addStop(doc, place("Z"), { dayId: d1, index: 99 }, USER)
    addStop(doc, place("W"), { dayId: d1, index: -3 }, USER)
    addStop(doc, place("V"), { dayId: d1, index: Number.NaN }, USER)
    expect(namesIn(doc, d1)).toEqual(["W", "X", "A", "Y", "B", "C", "D", "Z", "V"])
  })

  it("adds to the pool, and falls back to the pool for a missing day", () => {
    const { doc } = fixture()
    addStop(doc, place("R"), { dayId: POOL, index: 1 }, USER)
    addStop(doc, place("S"), { dayId: "missing", index: 0 }, USER)
    expect(namesIn(doc, POOL)).toEqual(["P", "R", "Q", "S"])
    expect(stopsOf(doc, POOL)[3].dayId).toBe(POOL)
  })

  it("stores every field: truncated name and note, rounded coordinates, defaults", () => {
    vi.spyOn(Date, "now").mockReturnValue(1_765_432_100_000)
    const { doc, d3 } = fixture()
    const id = addStop(
      doc,
      {
        name: EMOJI.repeat(70),
        address: "青羊区",
        lat: 30.1234567,
        lng: 104.0000004,
        note: "注".repeat(600),
      },
      { dayId: d3 },
      USER,
    )
    expect(stopsOf(doc, d3)).toEqual([
      {
        id,
        dayId: d3,
        rank: ranksFor(1)[0],
        name: EMOJI.repeat(LIMITS.stopNameMax),
        address: "青羊区",
        lat: 30.123457,
        lng: 104,
        poiId: null,
        poiSource: null,
        category: null,
        note: "注".repeat(LIMITS.noteMax),
        createdBy: USER,
        createdAt: 1_765_432_100_000,
      },
    ])
  })

  it("keeps POI fields from stopInputFromPlace", () => {
    const { doc, d3 } = fixture()
    const input = stopInputFromPlace({
      id: "poi-1",
      name: "宽窄巷子",
      address: "青羊区长顺上街",
      lat: 30.663,
      lng: 104.053,
      category: "景点",
      source: "mock",
    })
    addStop(doc, input, { dayId: d3 }, USER)
    expect(stopsOf(doc, d3)[0]).toMatchObject({
      name: "宽窄巷子",
      poiId: "poi-1",
      poiSource: "mock",
      category: "景点",
    })
    const bare = { id: "p", name: "n", address: "a", lat: 30, lng: 104, source: "mock" }
    expect(stopInputFromPlace(bare).category).toBeNull()
  })

  it("rejects invalid coordinates without writing anything", () => {
    const { doc, d1 } = fixture()
    for (const bad of [
      { lat: Number.NaN },
      { lat: -90.5 },
      { lng: Number.POSITIVE_INFINITY },
      { lng: 200 },
    ]) {
      const error = expectRejected(doc, () =>
        addStop(doc, { ...place("bad"), ...bad }, { dayId: d1 }, USER),
      )
      expect(error).toBeInstanceOf(RangeError)
    }
  })

  it("throws TripLimitError at 40 stops per day, but the pool has no per-day limit", () => {
    const { doc, d3 } = fixture()
    for (let i = 0; i < LIMITS.stopsPerDayMax; i++)
      addStop(doc, place(`S${i}`), { dayId: d3 }, USER)
    const error = expectRejected(doc, () => addStop(doc, place("41st"), { dayId: d3 }, USER))
    expect(error).toBeInstanceOf(TripLimitError)
    expect(error).toMatchObject({ kind: "stopsPerDay", max: 40 })
    for (let i = 0; i < 45; i++) addStop(doc, place(`P${i}`), { dayId: POOL }, USER)
    expect(stopsOf(doc, POOL)).toHaveLength(47)
  })

  it("throws TripLimitError at 300 stops in total, pool included", () => {
    const doc = createTripDoc(INIT)
    for (let i = 0; i < 7; i++) addDay(doc)
    const days = dayIdsOf(doc)
    for (let i = 0; i < 280; i++) addStop(doc, place(`S${i}`), { dayId: days[i % 7] }, USER)
    for (let i = 0; i < 20; i++) addStop(doc, place(`P${i}`), { dayId: POOL }, USER)
    expect(toSnapshot(doc).stopCount).toBe(300)
    for (const dayId of [POOL, days[7]]) {
      const error = expectRejected(doc, () => addStop(doc, place("one more"), { dayId }, USER))
      expect(error).toBeInstanceOf(TripLimitError)
      expect(error).toMatchObject({ kind: "stopsTotal", max: 300 })
    }
  })
})

describe("updateStop", () => {
  it("updates name and note with truncation and leaves other fields alone", () => {
    const { doc, ids } = fixture()
    const before = rawStop(doc, ids.A).toJSON()
    updateStop(doc, ids.A, { name: EMOJI.repeat(61), note: "备".repeat(501) })
    const after = rawStop(doc, ids.A).toJSON()
    expect(after.name).toBe(EMOJI.repeat(60))
    expect(after.note).toBe("备".repeat(500))
    expect({ ...after, name: before.name, note: before.note }).toEqual(before)
    updateStop(doc, ids.A, { note: "" })
    expect(rawStop(doc, ids.A).get("name")).toBe(EMOJI.repeat(60))
    expect(rawStop(doc, ids.A).get("note")).toBe("")
  })

  it("does nothing for an unknown stop or unchanged values", () => {
    const { doc, ids } = fixture()
    expect(countUpdates(doc, () => updateStop(doc, "missing", { name: "x" }))).toBe(0)
    expect(countUpdates(doc, () => updateStop(doc, ids.A, { name: "A", note: "" }))).toBe(0)
  })
})

describe("moveStop", () => {
  type Target = { index?: number; before?: string; after?: string }
  it.each<[Target, string, string[]]>([
    [{ index: 0 }, "B", ["B", "A", "C", "D"]],
    [{ index: 2 }, "B", ["A", "C", "B", "D"]],
    [{ index: 3 }, "A", ["B", "C", "D", "A"]],
    [{ index: 99 }, "A", ["B", "C", "D", "A"]],
    [{ index: -1 }, "D", ["D", "A", "B", "C"]],
    [{ before: "B" }, "D", ["A", "D", "B", "C"]],
    [{ after: "C" }, "A", ["B", "C", "A", "D"]],
    [{ after: "D" }, "A", ["B", "C", "D", "A"]],
    [{}, "B", ["A", "C", "D", "B"]],
    // 优先级：index > before > after
    [{ index: 0, before: "D" }, "C", ["C", "A", "B", "D"]],
    [{ before: "B", after: "D" }, "C", ["A", "C", "B", "D"]],
    // 锚点不在目标分组里时退到下一级
    [{ before: "missing", after: "A" }, "D", ["A", "D", "B", "C"]],
    [{ before: "E" }, "A", ["B", "C", "D", "A"]],
    // NaN 的 index 视为没给
    [{ index: Number.NaN, before: "B" }, "D", ["A", "D", "B", "C"]],
  ])("within a day, %o moves %s", (target, name, expected) => {
    const { doc, d1, ids } = fixture()
    const resolve = (anchor?: string) =>
      anchor === undefined ? undefined : (ids[anchor] ?? anchor)
    moveStop(doc, ids[name], {
      dayId: d1,
      index: target.index,
      before: resolve(target.before),
      after: resolve(target.after),
    })
    expect(namesIn(doc, d1)).toEqual(expected)
  })

  it("moves to another day at a position", () => {
    const { doc, d1, d2, ids } = fixture()
    moveStop(doc, ids.B, { dayId: d2, index: 1 })
    expect(namesIn(doc, d1)).toEqual(["A", "C", "D"])
    expect(namesIn(doc, d2)).toEqual(["E", "B", "F"])
    moveStop(doc, ids.D, { dayId: d2, before: ids.E })
    moveStop(doc, ids.A, { dayId: d2, after: ids.F })
    expect(namesIn(doc, d1)).toEqual(["C"])
    expect(namesIn(doc, d2)).toEqual(["D", "E", "B", "F", "A"])
  })

  it("moves to and from the pool", () => {
    const { doc, d1, ids } = fixture()
    moveStop(doc, ids.A, { dayId: POOL, index: 0 })
    moveStop(doc, ids.Q, { dayId: d1, before: ids.C })
    expect(namesIn(doc, POOL)).toEqual(["A", "P"])
    expect(namesIn(doc, d1)).toEqual(["B", "Q", "C", "D"])
    expect(stopsOf(doc, POOL)[0].dayId).toBe(POOL)
  })

  it("changes only dayId and rank of the moved stop", () => {
    const { doc, d2, ids } = fixture()
    const everything = () =>
      Object.fromEntries(Object.values(ids).map((id) => [id, rawStop(doc, id).toJSON()]))
    const before = everything()
    moveStop(doc, ids.B, { dayId: d2, before: ids.F })
    const after = everything()
    expect(after[ids.B]).toEqual({ ...before[ids.B], dayId: d2, rank: expect.any(String) })
    expect(after[ids.B].rank).not.toBe(before[ids.B].rank)
    expect({ ...after, [ids.B]: before[ids.B] }).toEqual(before)
  })

  it("does nothing when the position would not change", () => {
    const { doc, d1, ids } = fixture()
    for (const target of [
      { index: 1 },
      { before: ids.C },
      { after: ids.A },
      { before: ids.B },
      { after: ids.B },
    ]) {
      expect(countUpdates(doc, () => moveStop(doc, ids.B, { dayId: d1, ...target }))).toBe(0)
    }
    expect(countUpdates(doc, () => moveStop(doc, ids.D, { dayId: d1 }))).toBe(0)
  })

  it("does nothing for an unknown stop or target day", () => {
    const { doc, d1, ids } = fixture()
    expect(countUpdates(doc, () => moveStop(doc, "missing", { dayId: d1 }))).toBe(0)
    expect(countUpdates(doc, () => moveStop(doc, ids.A, { dayId: "missing" }))).toBe(0)
  })

  it("throws TripLimitError when another day is full, but moves freely within it", () => {
    const { doc, d1, d3, ids } = fixture()
    const full: string[] = []
    for (let i = 0; i < LIMITS.stopsPerDayMax; i++) {
      full.push(addStop(doc, place(`S${i}`), { dayId: d3 }, USER))
    }
    const error = expectRejected(doc, () => moveStop(doc, ids.A, { dayId: d3, index: 0 }))
    expect(error).toBeInstanceOf(TripLimitError)
    expect(error).toMatchObject({ kind: "stopsPerDay", max: 40 })
    moveStop(doc, full[39], { dayId: d3, index: 0 })
    expect(stopsOf(doc, d3)[0].id).toBe(full[39])
    moveStop(doc, full[0], { dayId: d1, index: 0 })
    expect(namesIn(doc, d1)[0]).toBe("S0")
  })

  it("repairs a dangling dayId when the stop is moved inside the pool", () => {
    const { doc, ids } = fixture()
    // 模拟并发结果：A 被移进了一个同时被删掉的天，派生规则把它放进候选池
    doc.transact(() => {
      rawStop(doc, ids.A).set("dayId", "deleted-day")
      rawStop(doc, ids.A).set("rank", "a5")
    })
    expect(namesIn(doc, POOL)).toEqual(["P", "Q", "A"])
    moveStop(doc, ids.A, { dayId: POOL, index: 0 })
    expect(namesIn(doc, POOL)).toEqual(["A", "P", "Q"])
    expect(rawStop(doc, ids.A).get("dayId")).toBe(POOL)
  })
})

describe("removeStop", () => {
  it("removes the stop; unknown ids do nothing", () => {
    const { doc, d1, ids } = fixture()
    removeStop(doc, ids.B)
    expect(namesIn(doc, d1)).toEqual(["A", "C", "D"])
    expect(doc.getMap("stops").has(ids.B)).toBe(false)
    expect(countUpdates(doc, () => removeStop(doc, ids.B))).toBe(0)
  })
})

describe("applyOrder", () => {
  it("rewrites the ranks of exactly that day's stops", () => {
    const { doc, d1, ids } = fixture()
    const prev = toSnapshot(doc)
    const order = [ids.D, ids.B, ids.A, ids.C]
    applyOrder(doc, d1, order)
    const next = toSnapshot(doc, prev)
    expect(names(next.days[0].stops)).toEqual(["D", "B", "A", "C"])
    expect(next.days[0].stops.map((stop) => stop.rank)).toEqual(ranksFor(4))
    expect(next.days[1]).toBe(prev.days[1])
    expect(next.pool).toBe(prev.pool)
    // 再次应用同一顺序：rank 已经一致，什么也不写
    expect(countUpdates(doc, () => applyOrder(doc, d1, order))).toBe(0)
  })

  it.each([
    ["missing a stop", ["A", "B", "C"]],
    ["including another day's stop", ["A", "B", "C", "D", "E"]],
    ["swapping in another day's stop", ["A", "B", "C", "E"]],
    ["with a duplicate", ["A", "B", "C", "C"]],
    ["with an unknown id", ["A", "B", "C", "nope"]],
  ])("throws when orderedStopIds is %s", (_, order) => {
    const { doc, d1, ids } = fixture()
    const error = expectRejected(doc, () =>
      applyOrder(
        doc,
        d1,
        order.map((name) => ids[name] ?? name),
      ),
    )
    expect(error).toBeInstanceOf(Error)
  })

  it("throws for an unknown day", () => {
    const { doc } = fixture()
    expectRejected(doc, () => applyOrder(doc, "missing", []))
  })
})

describe("equal ranks and invalid ranks", () => {
  /** Day 1 里三个 rank 相同的站点 t1 < t2 < t3（按 id），之后一个 n */
  function tied() {
    const doc = createTripDoc(INIT)
    const [d1] = dayIdsOf(doc)
    const [low, high] = ranksFor(2)
    doc.transact(() => {
      const stops = doc.getMap<unknown>("stops")
      for (const id of ["t1", "t2", "t3"]) {
        stops.set(id, ymap({ ...STOP_BASE, dayId: d1, rank: low, name: id }))
      }
      stops.set("n", ymap({ ...STOP_BASE, dayId: d1, rank: high, name: "n" }))
    })
    return { doc, d1, low, high }
  }

  it("inserts between stops that share a rank", () => {
    const { doc, d1, low, high } = tied()
    addStop(doc, place("X"), { dayId: d1, index: 1 }, USER)
    expect(namesIn(doc, d1)).toEqual(["t1", "X", "t2", "t3", "n"])
    // 插入点之前的不动，之后并列的换新 rank，再往后的不动
    expect(rawStop(doc, "t1").get("rank")).toBe(low)
    expect(rawStop(doc, "n").get("rank")).toBe(high)
    const ranks = stopsOf(doc, d1).map((stop) => stop.rank)
    expect(new Set(ranks).size).toBe(5)
  })

  it("moves a stop between stops that share a rank", () => {
    const { doc, d1 } = tied()
    moveStop(doc, "n", { dayId: d1, before: "t3" })
    expect(namesIn(doc, d1)).toEqual(["t1", "t2", "n", "t3"])
    moveStop(doc, "t1", { dayId: d1, index: 1 })
    expect(namesIn(doc, d1)).toEqual(["t2", "t1", "n", "t3"])
  })

  it("inserts a day between days that share a rank", () => {
    const doc = rawDoc((days) => {
      days.set("x", ymap({ rank: "a0" }))
      days.set("y", ymap({ rank: "a0" }))
    })
    const id = addDay(doc, { afterDayId: "x" })
    expect(dayIdsOf(doc)).toEqual(["x", id, "y"])
  })

  it("re-ranks the whole group, keeping its order, when a rank is not a valid key", () => {
    const doc = createTripDoc(INIT)
    const [d1] = dayIdsOf(doc)
    doc.transact(() => {
      const stops = doc.getMap<unknown>("stops")
      stops.set("s1", ymap({ ...STOP_BASE, dayId: d1, rank: "", name: "s1" }))
      stops.set("s2", ymap({ ...STOP_BASE, dayId: d1, rank: "a1", name: "s2" }))
      stops.set("s3", ymap({ ...STOP_BASE, dayId: d1, rank: "not a key", name: "s3" }))
    })
    addStop(doc, place("end"), { dayId: d1 }, USER)
    expect(namesIn(doc, d1)).toEqual(["s1", "s2", "s3", "end"])
    expect(stopsOf(doc, d1).map((stop) => stop.rank)).toEqual(ranksFor(4))
    addStop(doc, place("front"), { dayId: d1, index: 0 }, USER)
    expect(namesIn(doc, d1)).toEqual(["front", "s1", "s2", "s3", "end"])
  })
})

describe("createUndoManager", () => {
  it("tracks days and stops for LOCAL_ORIGIN only, with a 500 ms capture timeout", () => {
    const doc = createTripDoc(INIT)
    const undo = createUndoManager(doc)
    expect(undo.captureTimeout).toBe(500)
    expect(undo.trackedOrigins.has(LOCAL_ORIGIN)).toBe(true)
    expect(undo.trackedOrigins.has(INIT_ORIGIN)).toBe(false)
    expect(undo.trackedOrigins.has(null)).toBe(false)
    expect(undo.scope).toHaveLength(2)
    expect(undo.scope[0]).toBe(doc.getMap("days"))
    expect(undo.scope[1]).toBe(doc.getMap("stops"))
  })
})
