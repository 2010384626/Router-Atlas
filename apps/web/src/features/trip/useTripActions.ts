import {
  addDay,
  addStop,
  LIMITS,
  LOCAL_ORIGIN,
  moveStop,
  type Place,
  POOL,
  removeDay,
  removeStop,
  type Stop,
  stopInputFromPlace,
  TripLimitError,
  type TripSnapshot,
  updateDay,
  updateMeta,
  updateStop,
} from "@route-atlas/core"
import { type ReactNode, useMemo, useRef } from "react"
import type * as Y from "yjs"
import { notify } from "@/components/ui/toaster"
import { i18n } from "@/lib/i18n"
import type { TripActions } from "./contracts"
import { useTripUi } from "./uiStore"
import { getTripSnapshot } from "./useTripSnapshot"
import { getUndoManager } from "./useUndoRedo"

/** M2 没有身份系统：新站点的 createdBy 固定为它（M4 起换成当前用户的 id） */
export const LOCAL_USER_ID = "local"

/** TripActions（面板合约）之外，编辑器自己还要用的写操作 */
export interface TripEditorActions extends TripActions {
  /**
   * 把多个地方加到某一天（或 POOL）的末尾：同一个事务，撤销栈里只占一步。
   * 默认放不下时加到上限并提示原因；atomic 为 true 时，容量不足就拒绝整个批次。返回新站点的 id。
   * M2 只有开发用的"加入示例站点"在用；M3 的批量导入同样需要"一次加入多个"。
   */
  addPlaces(
    places: readonly Place[],
    dayId: string,
    options?: { announce?: boolean; atomic?: boolean },
  ): string[]
}

export interface UseTripActionsOptions {
  /** 新站点的 createdBy，默认 LOCAL_USER_ID */
  userId?: string
  /** Guard even stale callbacks (e.g. a queued note save after permission changes). */
  readOnly?: boolean
}

/**
 * 行程的写操作，绑定到一个文档（面板拿到的是其中 contracts.ts 的 TripActions 部分）。
 * 每个操作都是撤销栈里独立的一步：前后各调一次 stopCapturing()，不会和 500ms 内的上一步合并
 * （captureTimeout 只该合并连续的同类改动；拖完一个立刻拖下一个，应该能分开撤销）。
 *
 * 附带的界面效果：
 * - 超出数量上限（TripLimitError）时提示原因，文档不变；
 * - activeDayId 跟随"最近一次操作过的天"（PLAN.md §10.2）：增改天、加入 / 移动 / 编辑站点都会更新它，
 *   移到候选池时算来源的那一天；删除的天正好是活动的天时清空（界面退回第一天）；
 * - 删除站点给出带"撤销"的提示（DESIGN.md §7），撤销用的是同一个撤销管理器；
 * - 被删除的站点（或被删除的天里的站点）正选中 / 展开时，清掉选中与展开。
 */
export function useTripActions(
  doc: Y.Doc,
  { userId = LOCAL_USER_ID, readOnly = false }: UseTripActionsOptions = {},
): TripEditorActions {
  const canWrite = useRef(!readOnly)
  canWrite.current = !readOnly
  return useMemo(() => createTripActions(doc, userId, () => canWrite.current), [doc, userId])
}

/** useTripActions 的非 hook 版本（测试、以及以后在 React 之外调用） */
export function createTripActions(
  doc: Y.Doc,
  userId: string = LOCAL_USER_ID,
  canWrite: () => boolean = () => true,
): TripEditorActions {
  const undoManager = getUndoManager(doc)
  const ui = () => useTripUi.getState()
  const structureLocked = (dayId: string | null | undefined) =>
    Boolean(dayId && ui().optimizePreview?.dayId === dayId)

  /** 执行一个写操作。超出上限时提示并返回 null，否则返回 { value } */
  function run<T>(write: () => T): { value: T } | null {
    if (doc.isDestroyed || !canWrite()) return null
    undoManager.stopCapturing()
    try {
      return { value: write() }
    } catch (error) {
      if (error instanceof TripLimitError) {
        notifyTripLimit(error)
        return null
      }
      throw error
    } finally {
      undoManager.stopCapturing()
    }
  }

  /** 记为活动的天（候选池不算） */
  function touchDay(dayId: string | null | undefined) {
    if (dayId && dayId !== POOL) ui().setActiveDay(dayId)
  }

  function editDay(dayId: string, write: () => void) {
    if (run(write)) touchDay(dayId)
  }

  const stopById = (stopId: string) => findStop(getTripSnapshot(doc), stopId)

  return {
    addDay() {
      const result = run(() => addDay(doc))
      if (result) touchDay(result.value)
    },
    renameDay(dayId, title) {
      editDay(dayId, () => updateDay(doc, dayId, { title }))
    },
    setDayDate(dayId, date) {
      editDay(dayId, () => updateDay(doc, dayId, { date }))
    },
    setDayMode(dayId, mode) {
      if (structureLocked(dayId)) return
      editDay(dayId, () => updateDay(doc, dayId, { mode }))
    },
    setDayLock(dayId, which, value) {
      if (structureLocked(dayId)) return
      editDay(dayId, () =>
        updateDay(doc, dayId, which === "start" ? { lockStart: value } : { lockEnd: value }),
      )
    },
    removeDay(dayId) {
      if (structureLocked(dayId)) return
      const before = getTripSnapshot(doc)
      if (!run(() => removeDay(doc, dayId))) return
      const state = ui()
      const inRemovedDay = (stopId: string | null) =>
        stopId !== null && findStop(before, stopId)?.dayId === dayId
      if (inRemovedDay(state.selectedStopId)) state.selectStop(null)
      else if (inRemovedDay(state.expandedStopId)) useTripUi.setState({ expandedStopId: null })
      if (state.activeDayId === dayId) state.setActiveDay(null)
      if (state.focusedDayId === dayId) state.setFocusDay(null)
      if (state.collapsed[dayId]) state.setCollapsed(dayId, false)
    },
    renameStop(stopId, name) {
      if (run(() => updateStop(doc, stopId, { name }))) touchDay(stopById(stopId)?.dayId)
    },
    setStopNote(stopId, note) {
      if (run(() => updateStop(doc, stopId, { note }))) touchDay(stopById(stopId)?.dayId)
    },
    removeStop(stopId) {
      const stop = stopById(stopId)
      if (!stop || structureLocked(stop.dayId)) return
      // 记下这次删除在撤销栈里对应的那一步：提示里的"撤销"只撤它
      const captured: { step?: StackItem } = {}
      const onAdded = (event: { stackItem: StackItem; type: "undo" | "redo" }) => {
        if (event.type === "undo") captured.step = event.stackItem
      }
      undoManager.on("stack-item-added", onAdded)
      try {
        if (!run(() => removeStop(doc, stopId))) return
      } finally {
        undoManager.off("stack-item-added", onAdded)
      }
      touchDay(stop.dayId)
      clearStopUi(stopId)
      const name = stop.name
      if (captured.step)
        offerUndo(doc, captured.step, i18n.t("itinerary.deleted", { name }), canWrite)
    },
    moveStop(stopId, target) {
      const from = stopById(stopId)?.dayId
      if (structureLocked(from) || structureLocked(target.dayId)) return
      if (run(() => moveStop(doc, stopId, { dayId: target.dayId, index: target.index }))) {
        touchDay(target.dayId === POOL ? from : target.dayId)
      }
    },
    renameTrip(title) {
      run(() => updateMeta(doc, { title }))
    },
    addPlaces(places, dayId, { announce = false, atomic = false } = {}) {
      if (structureLocked(dayId)) return []
      const added: string[] = []
      const failure: { limit?: TripLimitError } = {}
      run(() => {
        // 批量确认前检查整批容量，失败时保留对话框及用户选择，不留下部分导入。
        if (atomic) {
          const snapshot = getTripSnapshot(doc)
          if (snapshot.stopCount + places.length > LIMITS.stopsTotalMax) {
            throw new TripLimitError("stopsTotal", LIMITS.stopsTotalMax)
          }
          const day = snapshot.days.find((item) => item.id === dayId)
          if (day && day.stops.length + places.length > LIMITS.stopsPerDayMax) {
            throw new TripLimitError("stopsPerDay", LIMITS.stopsPerDayMax)
          }
        }
        // 外层事务把多次 addStop 合成一次更新、一个撤销步骤（Yjs 的嵌套 transact 沿用外层事务与 origin）
        doc.transact(() => {
          for (const place of places) {
            try {
              added.push(addStop(doc, stopInputFromPlace(place), { dayId }, userId))
            } catch (error) {
              if (!(error instanceof TripLimitError)) throw error
              failure.limit = error
              break
            }
          }
        }, LOCAL_ORIGIN)
      })
      if (added.length > 0) {
        useTripUi.setState({
          pendingAddedStopIds: [...ui().pendingAddedStopIds, ...added].slice(-LIMITS.stopsTotalMax),
        })
        touchDay(dayId)
        const snapshot = getTripSnapshot(doc)
        const target = findStop(snapshot, added[0] ?? "")?.dayId ?? POOL
        ui().setCollapsed(target, false)
        const step = undoManager.undoStack.at(-1)
        if (announce && step) {
          const index = snapshot.days.findIndex((day) => day.id === target)
          const text =
            index < 0
              ? i18n.t("itinerary.addedToPool")
              : i18n.t("itinerary.added", { day: i18n.t("common.dayN", { n: index + 1 }) })
          offerUndo(doc, step, text, canWrite)
        }
      }
      if (failure.limit) notifyTripLimit(failure.limit)
      return added
    },
  }
}

type StackItem = Y.UndoManager["undoStack"][number]

/** 带"撤销"的提示的显示时长（与 components/ui/toaster.tsx 的 DURATION.undo 相同） */
const UNDO_TOAST_MS = 8000

/**
 * 显示带"撤销"的提示，撤销的是撤销栈里的 step 这一步。
 * 撤销栈顶不再是这一步时（之后又有了新改动、已经用快捷键撤销了）或文档已关闭，
 * 提示里的"撤销"已经不对应它：直接收起提示，避免点下去撤掉的是别的改动。
 */
export function offerUndo(
  doc: Y.Doc,
  step: StackItem,
  text: string | ReactNode,
  canWrite: () => boolean,
  optimized = false,
) {
  const undoManager = getUndoManager(doc)
  const isTop = () => undoManager.undoStack.at(-1) === step
  if (doc.isDestroyed || !canWrite() || !isTop()) return
  const undo = () => {
    if (!doc.isDestroyed && canWrite() && isTop()) {
      undoManager.undo()
      if (optimized) notify.message(i18n.t("optimize.undone"))
    }
  }
  const toastId = optimized ? notify.optimized(text, undo) : notify.undo(String(text), undo)

  const events = ["stack-item-added", "stack-item-popped", "stack-cleared"] as const
  const dismiss = () => {
    notify.dismiss(toastId)
    stopWatching()
  }
  const onStackChange = () => {
    if (!isTop()) dismiss()
  }
  // 悬停时 sonner 会暂停计时，提示可能停留更久；超时后不再主动收起，但点击时仍会先检查 isTop()
  const timer = setTimeout(() => stopWatching(), UNDO_TOAST_MS * 2)
  function stopWatching() {
    clearTimeout(timer)
    for (const name of events) undoManager.off(name, onStackChange)
    doc.off("destroy", dismiss)
  }
  for (const name of events) undoManager.on(name, onStackChange)
  doc.on("destroy", dismiss)
}

/** 站点已经不在了：清掉指向它的选中与展开 */
function clearStopUi(stopId: string) {
  const state = useTripUi.getState()
  if (state.selectedStopId === stopId) state.selectStop(null)
  else if (state.expandedStopId === stopId) useTripUi.setState({ expandedStopId: null })
}

/** 超出数量上限（PLAN.md §5.4）的提示 */
export function notifyTripLimit(error: TripLimitError) {
  notify.message(limitMessage(error))
}

function limitMessage(error: TripLimitError): string {
  switch (error.kind) {
    case "stopsPerDay":
      return i18n.t("itinerary.limitPerDay", { max: error.max })
    case "days":
      return i18n.t("trip.limit.days", { max: error.max })
    case "stopsTotal":
      return i18n.t("trip.limit.stops", { max: error.max })
  }
}

/** 快照里按 id 找站点（各天 + 候选池） */
export function findStop(snapshot: TripSnapshot, stopId: string): Stop | undefined {
  for (const day of snapshot.days) {
    const stop = day.stops.find((s) => s.id === stopId)
    if (stop) return stop
  }
  return snapshot.pool.find((s) => s.id === stopId)
}
