import { addDay, initTripDoc, LIMITS, type Place, POOL } from "@route-atlas/core"
import { beforeEach, describe, expect, it, vi } from "vitest"
import * as Y from "yjs"
import { notify } from "@/components/ui/toaster"
import { useTripUi } from "./uiStore"
import { createTripActions, findStop, LOCAL_USER_ID } from "./useTripActions"
import { getTripSnapshot } from "./useTripSnapshot"
import { getUndoManager, undoShortcutOf } from "./useUndoRedo"

/**
 * 行程数据层（M2）在 React 之外的部分：快照缓存、撤销步骤的边界、删除提示里的撤销、数量上限、快捷键判断。
 * 文档挂 IndexedDB、页面组装与拖拽由端到端用例（e2e/itinerary.spec.ts）覆盖。
 */
vi.mock("@/components/ui/toaster", () => ({
  notify: {
    message: vi.fn(),
    undo: vi.fn(() => "toast-id"),
    dismiss: vi.fn(),
  },
}))

const place = (i: number): Place => ({
  id: `p${i}`,
  name: `Place ${i}`,
  address: `Address ${i}`,
  lat: 30.6 + i / 1000,
  lng: 104.06 + i / 1000,
  source: "mock",
})

function newTrip() {
  const doc = new Y.Doc()
  initTripDoc(doc, { title: "Trip", regionName: "City", regionLat: 30.6, regionLng: 104.06 })
  const actions = createTripActions(doc)
  const day1 = getTripSnapshot(doc).days[0]?.id
  if (!day1) throw new Error("initTripDoc should create Day 1")
  return { doc, actions, day1, undoManager: getUndoManager(doc) }
}

const ids = (stops: readonly { id: string }[]) => stops.map((stop) => stop.id)

beforeEach(() => {
  useTripUi.getState().reset()
  vi.mocked(notify.message).mockClear()
  vi.mocked(notify.undo).mockClear()
  vi.mocked(notify.dismiss).mockClear()
})

describe("getTripSnapshot", () => {
  it("returns the same reference until the document changes", () => {
    const { doc, actions, day1 } = newTrip()
    const first = getTripSnapshot(doc)
    expect(getTripSnapshot(doc)).toBe(first)

    actions.addPlaces([place(1)], day1)
    const second = getTripSnapshot(doc)
    expect(second).not.toBe(first)
    expect(second.days[0]?.stops).toHaveLength(1)
    expect(getTripSnapshot(doc)).toBe(second)
    // 没变的部分沿用旧对象（结构共享）
    expect(second.meta).toBe(first.meta)
  })

  it("picks up updates made while nobody is subscribed", () => {
    const { doc } = newTrip()
    const before = getTripSnapshot(doc)
    addDay(doc)
    expect(getTripSnapshot(doc).days).toHaveLength(before.days.length + 1)
  })
})

describe("createTripActions", () => {
  it("adds several places in one transaction and one undo step", () => {
    const { doc, actions, day1, undoManager } = newTrip()
    const updates = vi.fn()
    doc.on("update", updates)
    const added = actions.addPlaces([1, 2, 3, 4, 5, 6].map(place), day1)
    doc.off("update", updates)

    expect(added).toHaveLength(6)
    expect(updates).toHaveBeenCalledTimes(1)
    expect(ids(getTripSnapshot(doc).days[0]?.stops ?? [])).toEqual(added)
    expect(findStop(getTripSnapshot(doc), added[0] ?? "")?.createdBy).toBe(LOCAL_USER_ID)
    expect(useTripUi.getState().activeDayId).toBe(day1)
    expect(undoManager.undoStack).toHaveLength(1)

    undoManager.undo()
    expect(getTripSnapshot(doc).stopCount).toBe(0)
  })

  it("announces an import with one undo and expands its destination", () => {
    const { doc, actions } = newTrip()
    useTripUi.getState().setCollapsed(POOL, true)
    actions.addPlaces([place(1), place(2)], POOL, { announce: true })
    expect(useTripUi.getState().collapsed[POOL]).toBeUndefined()
    expect(notify.undo).toHaveBeenCalledTimes(1)
    vi.mocked(notify.undo).mock.calls[0]?.[1]?.()
    expect(getTripSnapshot(doc).pool).toHaveLength(0)
    doc.destroy()
  })

  it("never lets an old import toast undo a newer action", () => {
    const { doc, actions, day1 } = newTrip()
    actions.addPlaces([place(1)], day1, { announce: true })
    const undo = vi.mocked(notify.undo).mock.calls[0]?.[1]
    actions.addDay()
    undo?.()
    expect(getTripSnapshot(doc).days).toHaveLength(2)
    expect(getTripSnapshot(doc).stopCount).toBe(1)
    doc.destroy()
  })

  it("keeps quick consecutive actions as separate undo steps", () => {
    const { doc, actions, day1, undoManager } = newTrip()
    const [a, b] = actions.addPlaces([place(1), place(2)], day1)
    if (!a || !b) throw new Error("expected two stops")
    actions.addDay()
    actions.moveStop(a, { dayId: day1, index: 1 })
    expect(undoManager.undoStack).toHaveLength(3)

    undoManager.undo()
    expect(ids(getTripSnapshot(doc).days[0]?.stops ?? [])).toEqual([a, b])
    expect(getTripSnapshot(doc).days).toHaveLength(2)
  })

  it("tracks the day last operated on as the active day", () => {
    const { doc, actions, day1 } = newTrip()
    const [a] = actions.addPlaces([place(1)], day1)
    if (!a) throw new Error("expected a stop")
    actions.addDay()
    const day2 = getTripSnapshot(doc).days[1]?.id
    expect(useTripUi.getState().activeDayId).toBe(day2)

    actions.setDayMode(day1, "walking")
    expect(useTripUi.getState().activeDayId).toBe(day1)
    actions.moveStop(a, { dayId: day2 ?? "", index: 0 })
    expect(useTripUi.getState().activeDayId).toBe(day2)
    // 移到待安排：算来源的那一天
    actions.moveStop(a, { dayId: POOL, index: 0 })
    expect(useTripUi.getState().activeDayId).toBe(day2)
  })

  it("offers an undo for a deleted place that restores exactly that place", () => {
    const { doc, actions, day1 } = newTrip()
    const [a, b] = actions.addPlaces([place(1), place(2)], day1)
    if (!a || !b) throw new Error("expected two stops")
    useTripUi.getState().selectStop(a)

    actions.removeStop(a)
    expect(ids(getTripSnapshot(doc).days[0]?.stops ?? [])).toEqual([b])
    expect(useTripUi.getState().selectedStopId).toBeNull()
    expect(useTripUi.getState().expandedStopId).toBeNull()
    expect(notify.undo).toHaveBeenCalledTimes(1)

    const onUndo = vi.mocked(notify.undo).mock.calls[0]?.[1]
    onUndo?.()
    expect(ids(getTripSnapshot(doc).days[0]?.stops ?? [])).toEqual([a, b])
    expect(notify.dismiss).toHaveBeenCalledWith("toast-id")
  })

  it("dismisses the delete toast once its undo no longer targets the deletion", () => {
    const { doc, actions, day1, undoManager } = newTrip()
    const [a, b] = actions.addPlaces([place(1), place(2)], day1)
    if (!a || !b) throw new Error("expected two stops")
    actions.removeStop(a)
    const onUndo = vi.mocked(notify.undo).mock.calls[0]?.[1]

    actions.addDay()
    expect(notify.dismiss).toHaveBeenCalledWith("toast-id")
    // 提示里的撤销不再撤任何东西：新加的一天还在，被删的地方也没有回来
    onUndo?.()
    expect(getTripSnapshot(doc).days).toHaveLength(2)
    expect(findStop(getTripSnapshot(doc), a)).toBeUndefined()
    expect(undoManager.undoStack).toHaveLength(3)
  })

  it("explains limits and stops adding at the limit", () => {
    const { doc, actions, day1 } = newTrip()
    const places = Array.from({ length: 41 }, (_, i) => place(i))
    const added = actions.addPlaces(places, day1)
    expect(added).toHaveLength(40)
    expect(notify.message).toHaveBeenCalledTimes(1)

    // 满了的一天不能再拖进来：提示原因，文档不变
    actions.addDay()
    const day2 = getTripSnapshot(doc).days[1]?.id ?? ""
    const [extra] = actions.addPlaces([place(99)], day2)
    const before = getTripSnapshot(doc)
    actions.moveStop(extra ?? "", { dayId: day1, index: 0 })
    expect(getTripSnapshot(doc)).toBe(before)
    expect(notify.message).toHaveBeenCalledTimes(2)
  })

  it("rejects a batch that exceeds remaining capacity without writing or adding an undo step", () => {
    const { doc, actions, undoManager } = newTrip()
    actions.addPlaces(
      Array.from({ length: LIMITS.stopsTotalMax - 1 }, (_, i) => place(i)),
      POOL,
    )
    const before = getTripSnapshot(doc)
    const undoCount = undoManager.undoStack.length
    const updates = vi.fn()
    doc.on("update", updates)

    const added = actions.addPlaces([place(400), place(401)], POOL, {
      announce: true,
      atomic: true,
    })

    expect(added).toEqual([])
    expect(getTripSnapshot(doc)).toBe(before)
    expect(updates).not.toHaveBeenCalled()
    expect(undoManager.undoStack).toHaveLength(undoCount)
    expect(notify.message).toHaveBeenCalledTimes(1)
    expect(notify.undo).not.toHaveBeenCalled()

    // After skipping a row, the remaining selection fits and remains one undo step.
    expect(actions.addPlaces([place(400)], POOL, { atomic: true })).toHaveLength(1)
    expect(getTripSnapshot(doc).stopCount).toBe(LIMITS.stopsTotalMax)
    undoManager.undo()
    expect(getTripSnapshot(doc).stopCount).toBe(before.stopCount)
    doc.destroy()
  })

  it("checks the whole batch against the target day's capacity", () => {
    const { doc, actions, day1, undoManager } = newTrip()
    actions.addPlaces(
      Array.from({ length: LIMITS.stopsPerDayMax - 1 }, (_, i) => place(i)),
      day1,
    )
    const before = getTripSnapshot(doc)

    expect(actions.addPlaces([place(50), place(51)], day1, { atomic: true })).toEqual([])
    expect(getTripSnapshot(doc)).toBe(before)
    expect(undoManager.undoStack).toHaveLength(1)
    expect(notify.message).toHaveBeenCalledTimes(1)
    doc.destroy()
  })

  it("blocks every write and stale undo callback once permission becomes read-only", () => {
    const { doc, day1 } = newTrip()
    let writable = true
    const actions = createTripActions(doc, "viewer", () => writable)
    const [stopId] = actions.addPlaces([place(1)], day1, { announce: true })
    if (!stopId) throw new Error("Expected a place")
    const undo = vi.mocked(notify.undo).mock.calls[0]?.[1]
    const before = getTripSnapshot(doc)
    const updates = vi.fn()
    doc.on("update", updates)
    writable = false
    actions.addDay()
    actions.renameDay(day1, "Forbidden")
    actions.setDayDate(day1, "2026-12-07")
    actions.setDayMode(day1, "walking")
    actions.setDayLock(day1, "start", true)
    actions.removeDay(day1)
    actions.renameStop(stopId, "Forbidden")
    actions.setStopNote(stopId, "Forbidden")
    actions.removeStop(stopId)
    actions.moveStop(stopId, { dayId: POOL, index: 0 })
    actions.renameTrip("Forbidden")
    expect(actions.addPlaces([place(2)], day1)).toEqual([])
    undo?.()
    expect(updates).not.toHaveBeenCalled()
    expect(getTripSnapshot(doc)).toBe(before)
    doc.destroy()
  })

  it("freezes only structural edits of the preview day while allowing notes and other days", () => {
    const { doc, day1, actions } = newTrip()
    const [a, b, c] = actions.addPlaces([place(1), place(2), place(3)], day1)
    actions.addDay()
    const day2 = getTripSnapshot(doc).days[1].id
    const [other] = actions.addPlaces([place(4)], day2)
    useTripUi.setState({ optimizePreview: { dayId: day1, order: [c, b, a] } })
    const before = getTripSnapshot(doc)
    actions.removeDay(day1)
    actions.removeStop(a)
    actions.moveStop(a, { dayId: POOL, index: 0 })
    actions.moveStop(other, { dayId: day1, index: 0 })
    actions.setDayMode(day1, "walking")
    actions.setDayLock(day1, "start", true)
    expect(actions.addPlaces([place(5)], day1)).toEqual([])
    expect(getTripSnapshot(doc)).toBe(before)
    actions.setStopNote(a, "Allowed note")
    actions.renameStop(b, "Allowed name")
    actions.setDayMode(day2, "walking")
    expect(findStop(getTripSnapshot(doc), a)?.note).toBe("Allowed note")
    expect(findStop(getTripSnapshot(doc), b)?.name).toBe("Allowed name")
    expect(getTripSnapshot(doc).days[1].mode).toBe("walking")
    expect(ids(getTripSnapshot(doc).days[0].stops)).toEqual([a, b, c])
    doc.destroy()
  })

  it("clears selection, focus and the active day when their day is removed", () => {
    const { doc, actions, day1 } = newTrip()
    const [a] = actions.addPlaces([place(1)], day1)
    if (!a) throw new Error("expected a stop")
    actions.addDay()
    const ui = useTripUi.getState()
    ui.selectStop(a)
    ui.setFocusDay(day1)
    ui.setActiveDay(day1)

    actions.removeDay(day1)
    const state = useTripUi.getState()
    expect(state.selectedStopId).toBeNull()
    expect(state.expandedStopId).toBeNull()
    expect(state.focusedDayId).toBeNull()
    expect(state.activeDayId).toBeNull()
    expect(ids(getTripSnapshot(doc).pool)).toEqual([a])
  })
})

describe("undoShortcutOf", () => {
  const key = (init: Partial<Parameters<typeof undoShortcutOf>[0]>) =>
    undoShortcutOf({
      key: "z",
      code: "KeyZ",
      ctrlKey: false,
      metaKey: false,
      shiftKey: false,
      altKey: false,
      isComposing: false,
      defaultPrevented: false,
      ...init,
    })

  it("maps Ctrl/Cmd+Z to undo and Ctrl/Cmd+Shift+Z or Ctrl+Y to redo", () => {
    expect(key({ ctrlKey: true })).toBe("undo")
    expect(key({ metaKey: true })).toBe("undo")
    expect(key({ ctrlKey: true, shiftKey: true, key: "Z" })).toBe("redo")
    expect(key({ metaKey: true, shiftKey: true, key: "Z" })).toBe("redo")
    expect(key({ ctrlKey: true, key: "y", code: "KeyY" })).toBe("redo")
  })

  it("ignores other combinations", () => {
    expect(key({})).toBeNull()
    expect(key({ shiftKey: true, key: "Z" })).toBeNull()
    expect(key({ ctrlKey: true, altKey: true })).toBeNull()
    expect(key({ metaKey: true, key: "y", code: "KeyY" })).toBeNull()
    expect(key({ ctrlKey: true, isComposing: true })).toBeNull()
    expect(key({ ctrlKey: true, defaultPrevented: true })).toBeNull()
    expect(key({ ctrlKey: true, key: "x", code: "KeyX" })).toBeNull()
  })

  it("uses the character on Latin layouts and the physical key otherwise", () => {
    // AZERTY：字符 z 在 W 键的位置上
    expect(key({ ctrlKey: true, key: "z", code: "KeyW" })).toBe("undo")
    expect(key({ ctrlKey: true, key: "w", code: "KeyZ" })).toBeNull()
    // 俄文布局：字符不是拉丁字母，按物理键位
    expect(key({ ctrlKey: true, key: "я", code: "KeyZ" })).toBe("undo")
  })
})
