import { describe, expect, it } from "vitest"
import * as Y from "yjs"
import {
  addDay,
  addStop,
  applyOrder,
  createUndoManager,
  initTripDoc,
  moveStop,
  removeDay,
  removeStop,
  type StopInput,
  type TripInit,
  toSnapshot,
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
/** 远端更新（网络同步、IndexedDB 回放）的 origin：任何不是 LOCAL_ORIGIN 的值 */
const REMOTE = Symbol("remote")

function place(name: string, i = 0): StopInput {
  return { name, address: `${name}的地址`, lat: 30.6 + i / 1000, lng: 104.06 + i / 1000 }
}

function newDoc(clientID: number): Y.Doc {
  const doc = new Y.Doc()
  doc.clientID = clientID
  return doc
}

/** 互相补上对方缺的更新（一次完整同步），以 REMOTE 为 origin 应用 */
function sync(a: Y.Doc, b: Y.Doc): void {
  const toB = Y.encodeStateAsUpdate(a, Y.encodeStateVector(b))
  const toA = Y.encodeStateAsUpdate(b, Y.encodeStateVector(a))
  Y.applyUpdate(b, toB, REMOTE)
  Y.applyUpdate(a, toA, REMOTE)
}

/** 已同步的两个客户端：Day 1 [A, B, C]、Day 2 [D]、Day 3 []，候选池 [P] */
function twoClients(clientA = 1, clientB = 2) {
  const a = newDoc(clientA)
  initTripDoc(a, INIT)
  addDay(a)
  addDay(a)
  const [d1, d2, d3] = toSnapshot(a).days.map((day) => day.id)
  const ids: Record<string, string> = {}
  const add = (dayId: string, list: string[]) => {
    for (const [i, name] of list.entries()) {
      ids[name] = addStop(a, place(name, i), { dayId }, "user-a")
    }
  }
  add(d1, ["A", "B", "C"])
  add(d2, ["D"])
  add(POOL, ["P"])
  const b = newDoc(clientB)
  Y.applyUpdate(b, Y.encodeStateAsUpdate(a), REMOTE)
  return { a, b, d1, d2, d3, ids }
}

const allStops = (snapshot: TripSnapshot): Stop[] => [
  ...snapshot.days.flatMap((day) => day.stops),
  ...snapshot.pool,
]
const findStop = (doc: Y.Doc, id: string) => allStops(toSnapshot(doc)).find((s) => s.id === id)
const idsIn = (doc: Y.Doc, dayId: string): string[] => {
  const snapshot = toSnapshot(doc)
  const stops =
    dayId === POOL ? snapshot.pool : (snapshot.days.find((day) => day.id === dayId)?.stops ?? [])
  return stops.map((stop) => stop.id)
}
const rawStop = (doc: Y.Doc, id: string) =>
  (doc.getMap<unknown>("stops").get(id) as Y.Map<unknown>).toJSON()

describe.each([
  [1, 2],
  [2, 1],
])("concurrent edits (client ids %i and %i)", (clientA, clientB) => {
  it("both move the same stop to different days: both sides agree and it appears once", () => {
    const { a, b, d2, d3, ids } = twoClients(clientA, clientB)
    moveStop(a, ids.B, { dayId: d2, index: 0 })
    moveStop(b, ids.B, { dayId: d3 })
    const fromA = { dayId: d2, rank: findStop(a, ids.B)?.rank }
    const fromB = { dayId: d3, rank: findStop(b, ids.B)?.rank }
    sync(a, b)
    const snapshot = toSnapshot(a)
    expect(toSnapshot(b)).toEqual(snapshot)
    expect(allStops(snapshot).filter((stop) => stop.id === ids.B)).toHaveLength(1)
    expect(snapshot.stopCount).toBe(5)
    // 后写者整体胜出：dayId 与 rank 来自同一个客户端，不会拼出第三种状态
    const { dayId, rank } = findStop(a, ids.B) as Stop
    expect([fromA, fromB]).toContainEqual({ dayId, rank })
  })

  it("one deletes a day while the other moves a stop into it: the stop lands in the pool", () => {
    const { a, b, d2, ids } = twoClients(clientA, clientB)
    removeDay(a, d2)
    moveStop(b, ids.A, { dayId: d2, before: ids.D })
    sync(a, b)
    const snapshot = toSnapshot(a)
    expect(toSnapshot(b)).toEqual(snapshot)
    expect(snapshot.days.map((day) => day.id)).not.toContain(d2)
    // A 的 rank 是按 Day 2 算的（排在 D 之前），进了候选池后仍按 (rank, id) 排
    expect(idsIn(a, POOL)).toEqual([ids.A, ids.P, ids.D])
    expect(snapshot.pool.every((stop) => stop.dayId === POOL)).toBe(true)
    expect(snapshot.stopCount).toBe(5)
  })

  it("both insert at the same position: identical order, tie broken by id", () => {
    const { a, b, d1, ids } = twoClients(clientA, clientB)
    const x = addStop(a, place("X"), { dayId: d1, index: 1 }, "user-a")
    const y = addStop(b, place("Y"), { dayId: d1, index: 1 }, "user-b")
    sync(a, b)
    expect(toSnapshot(b)).toEqual(toSnapshot(a))
    // 两边按相同的邻居算出了相同的 rank
    expect(findStop(a, x)?.rank).toBe(findStop(a, y)?.rank)
    const [first, second] = [x, y].sort()
    expect(idsIn(a, d1)).toEqual([ids.A, first, second, ids.B, ids.C])
    // 之后插到这两个并列的站点之间，位置仍然准确
    const z = addStop(b, place("Z"), { dayId: d1, index: 2 }, "user-b")
    sync(a, b)
    expect(toSnapshot(a)).toEqual(toSnapshot(b))
    expect(idsIn(a, d1)).toEqual([ids.A, first, z, second, ids.B, ids.C])
  })

  it("both append a stop and both add a day: identical order on both sides", () => {
    const { a, b, d1 } = twoClients(clientA, clientB)
    addStop(a, place("X"), { dayId: d1 }, "user-a")
    addStop(b, place("Y"), { dayId: d1 }, "user-b")
    addDay(a)
    addDay(b)
    sync(a, b)
    const snapshot = toSnapshot(a)
    expect(toSnapshot(b)).toEqual(snapshot)
    expect(snapshot.days).toHaveLength(5)
    expect(snapshot.days[0].stops).toHaveLength(5)
  })

  it("a move and a concurrent note edit of the same stop both survive", () => {
    const { a, b, d2, ids } = twoClients(clientA, clientB)
    moveStop(a, ids.B, { dayId: d2 })
    updateStop(b, ids.B, { note: "提前订票" })
    sync(a, b)
    expect(toSnapshot(b)).toEqual(toSnapshot(a))
    expect(findStop(a, ids.B)).toMatchObject({ dayId: d2, note: "提前订票" })
  })
})

describe("undo / redo", () => {
  it("undoes and redoes local actions step by step", () => {
    const { a: doc, d1, ids } = twoClients()
    const undo = createUndoManager(doc)
    const before = toSnapshot(doc)
    const x = addStop(doc, place("X"), { dayId: d1 }, "user-a")
    undo.stopCapturing()
    updateStop(doc, x, { note: "带伞" })
    undo.stopCapturing()
    removeStop(doc, ids.A)
    const after = toSnapshot(doc)

    undo.undo()
    expect(idsIn(doc, d1)).toEqual([ids.A, ids.B, ids.C, x])
    undo.undo()
    expect(findStop(doc, x)?.note).toBe("")
    undo.undo()
    expect(toSnapshot(doc)).toEqual(before)
    expect(undo.canUndo()).toBe(false)

    undo.redo()
    undo.redo()
    undo.redo()
    expect(toSnapshot(doc)).toEqual(after)
  })

  it("merges actions inside the 500 ms capture window into one step", () => {
    const { a: doc, d1, ids } = twoClients()
    const undo = createUndoManager(doc)
    addStop(doc, place("X"), { dayId: d1 }, "user-a")
    addStop(doc, place("Y"), { dayId: d1 }, "user-a")
    undo.undo()
    expect(idsIn(doc, d1)).toEqual([ids.A, ids.B, ids.C])
  })

  it("does not track trip creation or meta edits", () => {
    const doc = new Y.Doc()
    const undo = createUndoManager(doc)
    initTripDoc(doc, INIT)
    updateMeta(doc, { title: "新标题" })
    expect(undo.canUndo()).toBe(false)
    expect(toSnapshot(doc).days).toHaveLength(1)
  })

  it("never undoes remote updates", () => {
    const { a, b, d1, ids } = twoClients()
    const undo = createUndoManager(a)
    const remote = addStop(b, place("R"), { dayId: d1 }, "user-b")
    sync(a, b)
    expect(undo.canUndo()).toBe(false)
    addStop(a, place("L"), { dayId: d1 }, "user-a")
    undo.undo()
    expect(idsIn(a, d1)).toEqual([ids.A, ids.B, ids.C, remote])
    expect(undo.canUndo()).toBe(false)
    sync(a, b)
    expect(toSnapshot(b)).toEqual(toSnapshot(a))
  })

  it("undoing a move restores both dayId and rank", () => {
    const { a: doc, d1, d2, ids } = twoClients()
    const undo = createUndoManager(doc)
    const before = rawStop(doc, ids.B)
    moveStop(doc, ids.B, { dayId: d2, index: 0 })
    expect(rawStop(doc, ids.B).dayId).toBe(d2)
    undo.undo()
    expect(rawStop(doc, ids.B)).toEqual(before)
    expect(idsIn(doc, d1)).toEqual([ids.A, ids.B, ids.C])
    expect(idsIn(doc, d2)).toEqual([ids.D])
    undo.redo()
    expect(idsIn(doc, d2)).toEqual([ids.B, ids.D])
  })

  it("undoing removeDay restores the day and puts its stops back", () => {
    const { a: doc, d1, ids } = twoClients()
    const undo = createUndoManager(doc)
    const before = toSnapshot(doc)
    removeDay(doc, d1)
    expect(idsIn(doc, POOL)).toEqual([ids.P, ids.A, ids.B, ids.C])
    undo.undo()
    expect(toSnapshot(doc)).toEqual(before)
    undo.redo()
    expect(toSnapshot(doc).days.map((day) => day.id)).not.toContain(d1)
    expect(idsIn(doc, POOL)).toEqual([ids.P, ids.A, ids.B, ids.C])
  })

  it("undoing applyOrder or addDay restores the previous state", () => {
    const { a: doc, d1, ids } = twoClients()
    const undo = createUndoManager(doc)
    const before = toSnapshot(doc)
    applyOrder(doc, d1, [ids.C, ids.A, ids.B])
    undo.stopCapturing()
    addDay(doc, { afterDayId: d1 })
    expect(idsIn(doc, d1)).toEqual([ids.C, ids.A, ids.B])
    expect(toSnapshot(doc).days).toHaveLength(4)
    undo.undo()
    undo.undo()
    expect(toSnapshot(doc)).toEqual(before)
  })

  it("undo keeps a collaborator's concurrent edit of the same stop", () => {
    const { a, b, d1, ids } = twoClients()
    const undo = createUndoManager(a)
    moveStop(a, ids.B, { dayId: POOL })
    updateStop(b, ids.B, { note: "提前订票" })
    sync(a, b)
    undo.undo()
    sync(a, b)
    for (const doc of [a, b]) {
      expect(idsIn(doc, d1)).toEqual([ids.A, ids.B, ids.C])
      expect(findStop(doc, ids.B)?.note).toBe("提前订票")
    }
  })

  it("undo does not overwrite a newer remote move of the same stop", () => {
    const { a, b, d2, d3, ids } = twoClients()
    const undo = createUndoManager(a)
    moveStop(a, ids.B, { dayId: d2 })
    sync(a, b)
    moveStop(b, ids.B, { dayId: d3 })
    sync(a, b)
    undo.undo()
    sync(a, b)
    for (const doc of [a, b]) expect(idsIn(doc, d3)).toEqual([ids.B])
  })
})
