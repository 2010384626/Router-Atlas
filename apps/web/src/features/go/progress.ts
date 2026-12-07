import { LIMITS } from "@route-atlas/core"

/** A local position, not a shared visit log. Only stable IDs and completion are persisted. */
export interface GoProgress {
  currentStopId: string | null
  order: string[]
  complete: boolean
}

export const goProgressKey = (tripId: string, dayId: string) => `ra.go.v1.${tripId}.${dayId}`

/** Keep the current place through reorders; a deleted place falls forward in its last known order. */
export function reconcileGoProgress(
  saved: GoProgress | null,
  stopIds: readonly string[],
): GoProgress {
  const order = [...stopIds]
  let currentStopId: string | null = order[0] ?? null
  let complete = false
  if (order.length && saved) {
    if (saved.complete) {
      // A completed day stays complete through reorder/deletion. New places require a new arrival.
      currentStopId = order.find((id) => !saved.order.includes(id)) ?? null
      complete = currentStopId === null
    } else if (saved.currentStopId && order.includes(saved.currentStopId)) {
      currentStopId = saved.currentStopId
    } else {
      const oldIndex = saved.order.indexOf(saved.currentStopId ?? "")
      const survivingAfter = saved.order.slice(oldIndex + 1).find((id) => order.includes(id))
      const survivingBefore = saved.order
        .slice(0, Math.max(0, oldIndex))
        .reverse()
        .find((id) => order.includes(id))
      // Deleting the last current place does not silently mark the day arrived.
      currentStopId = survivingAfter ?? survivingBefore ?? currentStopId
    }
  }
  if (
    saved &&
    saved.currentStopId === currentStopId &&
    saved.complete === complete &&
    saved.order.length === order.length &&
    saved.order.every((id, index) => id === order[index])
  )
    return saved
  return { currentStopId, order, complete }
}

/** Previous/next follow the latest shared order, but never write it. Stale button events are ignored. */
export function stepGoProgress(
  saved: GoProgress | null,
  stopIds: readonly string[],
  step: -1 | 1,
  expectedStopId?: string | null,
): GoProgress {
  const current = reconcileGoProgress(saved, stopIds)
  if (!stopIds.length || (expectedStopId !== undefined && current.currentStopId !== expectedStopId))
    return current
  if (current.complete)
    return step === -1
      ? { ...current, currentStopId: stopIds.at(-1) ?? null, complete: false }
      : current
  const index = stopIds.indexOf(current.currentStopId ?? "")
  if (step === -1 && index <= 0) return current
  const next = index + step
  return {
    ...current,
    currentStopId: stopIds[next] ?? null,
    complete: next === stopIds.length,
  }
}

const validId = (value: unknown): value is string =>
  typeof value === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(value)

export function parseGoProgress(raw: string | null): GoProgress | null {
  if (!raw || raw.length > 16_000) return null
  try {
    const value: unknown = JSON.parse(raw)
    if (!value || typeof value !== "object") return null
    const { currentStopId, order, complete } = value as Partial<GoProgress>
    if (
      typeof complete !== "boolean" ||
      !Array.isArray(order) ||
      order.length > LIMITS.stopsPerDayMax ||
      !order.every(validId) ||
      new Set(order).size !== order.length ||
      (currentStopId !== null && !validId(currentStopId)) ||
      (complete && (!order.length || currentStopId !== null)) ||
      (!complete && order.length > 0 && !order.includes(currentStopId ?? "")) ||
      (!order.length && currentStopId !== null)
    )
      return null
    // Deliberately discard extra fields rather than copying untrusted stored content forward.
    return { currentStopId, order, complete }
  } catch {
    return null
  }
}

type ProgressStorage = Pick<Storage, "getItem" | "setItem">

/** Storage failure is nonfatal; navigation back/re-entry keeps a bounded in-tab fallback. */
export class GoProgressStore {
  private memory = new Map<string, { progress: GoProgress; unsaved: boolean }>()

  constructor(private storage: () => ProgressStorage = () => localStorage) {}

  read(tripId: string, dayId: string): { progress: GoProgress | null; persistent: boolean } {
    const key = goProgressKey(tripId, dayId)
    const memory = this.memory.get(key)
    if (memory?.unsaved) return { progress: memory.progress, persistent: false }
    try {
      return { progress: parseGoProgress(this.storage().getItem(key)), persistent: true }
    } catch {
      return { progress: memory?.progress ?? null, persistent: false }
    }
  }

  save(tripId: string, dayId: string, progress: GoProgress): boolean {
    const key = goProgressKey(tripId, dayId)
    const value = {
      currentStopId: progress.currentStopId,
      order: [...progress.order],
      complete: progress.complete,
    }
    let persistent = false
    try {
      this.storage().setItem(key, JSON.stringify(value))
      persistent = true
    } catch {
      // SecurityError / quota / private browsing must not prevent local advancement.
    }
    this.memory.delete(key)
    this.memory.set(key, { progress: value, unsaved: !persistent })
    if (this.memory.size > 100) {
      const oldest = this.memory.keys().next().value
      if (oldest) this.memory.delete(oldest)
    }
    return persistent
  }
}

export const goProgressStore = new GoProgressStore()

/** Match the existing drawer's 48px threshold while leaving vertical scroll and pinch intact. */
export function isPreviousSwipe(deltaX: number, deltaY: number): boolean {
  return deltaX >= 48 && deltaX >= Math.abs(deltaY) * 2
}
