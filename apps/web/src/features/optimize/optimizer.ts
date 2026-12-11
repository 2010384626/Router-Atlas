import {
  applyOrder,
  type Day,
  type OptimizeBody,
  type OptimizeResponse,
  OptimizeResponseSchema,
  toSnapshot,
} from "@route-atlas/core"
import type * as Y from "yjs"

/** Only routing inputs invalidate a result; notes, names and presence never do. */
export function orderFingerprint(tripId: string, day: Day): string {
  return JSON.stringify([
    tripId,
    day.id,
    day.mode,
    day.lockStart,
    day.lockEnd,
    day.stops.map(({ id, lat, lng }) => [id, lat, lng]),
  ])
}

export function validOrderResult(day: Day, value: unknown): OptimizeResponse {
  const result = OptimizeResponseSchema.parse(value)
  const original = day.stops.map((stop) => stop.id)
  const ids = new Set(result.order)
  if (
    result.order.length !== original.length ||
    ids.size !== original.length ||
    original.some((id) => !ids.has(id)) ||
    (day.lockStart && result.order[0] !== original[0]) ||
    (day.lockEnd && result.order.at(-1) !== original.at(-1))
  )
    throw new Error("Invalid optimized permutation")
  return result
}

export interface OptimizerOptions {
  tripId: string
  doc: Y.Doc
  undoManager: Y.UndoManager
  canWrite: () => boolean
  request: (input: OptimizeBody, signal: AbortSignal) => Promise<unknown>
  previewMs: () => number
  focus: (dayId: string) => void
  running: (dayId: string | null) => void
  preview: (value: { dayId: string; order: string[] } | null) => void
  changed: () => void
  unchanged: (mode: Day["mode"]) => void
  failed: (error: unknown) => void
  committed: (result: OptimizeResponse, step: Y.UndoManager["undoStack"][number]) => void
}

/** One local operation, with a second fingerprint check immediately before its single write. */
export function createOrderOptimizer(options: OptimizerOptions) {
  let current: { controller: AbortController; dayId: string; fingerprint: string } | null = null
  let disposed = false
  const dayNow = (id: string) => toSnapshot(options.doc).days.find((day) => day.id === id)
  const matches = (operation: NonNullable<typeof current>) => {
    if (disposed || options.doc.isDestroyed || !options.canWrite()) return false
    const day = dayNow(operation.dayId)
    return Boolean(day && orderFingerprint(options.tripId, day) === operation.fingerprint)
  }
  const clear = () => {
    current?.controller.abort()
    current = null
    options.preview(null)
    options.running(null)
  }
  const onUpdate = () => {
    if (!current || matches(current)) return
    clear()
    options.changed()
  }
  options.doc.on("update", onUpdate)

  async function optimize(dayId: string) {
    if (disposed || current || options.doc.isDestroyed || !options.canWrite()) return
    const day = dayNow(dayId)
    if (!day || day.stops.length < 3) return
    const operation = {
      controller: new AbortController(),
      dayId,
      fingerprint: orderFingerprint(options.tripId, day),
    }
    current = operation
    options.focus(dayId)
    options.running(dayId)
    const { signal } = operation.controller
    try {
      const response = await options.request(
        {
          mode: day.mode,
          points: day.stops.map(({ id, lat, lng }) => ({ id, lat, lng })),
          lockStart: day.lockStart,
          lockEnd: day.lockEnd,
        },
        signal,
      )
      // Some transports cannot actually cancel; operation identity also gates every continuation.
      if (current !== operation || signal.aborted) return
      if (!matches(operation)) {
        clear()
        options.changed()
        return
      }
      const result = validOrderResult(day, response)
      if (!result.improved || result.order.every((id, index) => id === day.stops[index]?.id)) {
        options.unchanged(day.mode)
        return
      }
      options.preview({ dayId, order: result.order })
      await abortableDelay(options.previewMs(), signal)
      if (current !== operation || signal.aborted) return
      if (!matches(operation)) {
        clear()
        options.changed()
        return
      }
      // Detach this operation before our own update notification. The preview is still local.
      current = null
      const manager = options.undoManager
      manager.stopCapturing()
      try {
        applyOrder(options.doc, dayId, result.order)
      } finally {
        manager.stopCapturing()
      }
      options.preview(null)
      options.running(null)
      const step = manager.undoStack.at(-1)
      if (step) options.committed(result, step)
    } catch (error) {
      if (current === operation && !signal.aborted) options.failed(error)
    } finally {
      if (current === operation) clear()
    }
  }

  const dispose = () => {
    disposed = true
    clear()
    options.doc.off("update", onUpdate)
    options.doc.off("destroy", dispose)
  }
  options.doc.on("destroy", dispose)
  return { optimize, cancel: clear, dispose }
}

function abortableDelay(ms: number, signal: AbortSignal): Promise<void> {
  signal.throwIfAborted()
  if (ms <= 0) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer)
      reject(signal.reason)
    }
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", abort)
      resolve()
    }, ms)
    signal.addEventListener("abort", abort, { once: true })
  })
}
