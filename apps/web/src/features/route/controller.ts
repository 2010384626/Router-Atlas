import {
  API_LIMITS,
  type Day,
  type LatLng,
  PathLegSchema,
  type TravelMode,
  type TripSnapshot,
} from "@route-atlas/core"
import type { QueryClient, QueryKey } from "@tanstack/react-query"
import { api } from "@/lib/api"
import { prunePathCache } from "./cacheBudget"
import {
  type DayRoutesState,
  dayFingerprint,
  deriveDayRoute,
  effectiveDay,
  entryFresh,
  fallbackLeg,
  PATH_BACKOFF_MS,
  PATH_DEBOUNCE_MS,
  PATH_TIMEOUT_MS,
  type PathCacheEntry,
  pathExpiresAt,
  pathKey,
  type RouteUi,
  routeTarget,
  samePoint,
} from "./model"

import { shareDayRoute } from "./sharing"

export type PathTransport = (
  mode: TravelMode,
  points: LatLng[],
  signal: AbortSignal,
) => Promise<unknown>
const transport: PathTransport = (mode, points, signal) =>
  api("/route/path", {
    method: "POST",
    body: JSON.stringify({ mode, points }),
    signal,
  })
const quotaKey = (mode: TravelMode) => ["route-path-quota", mode] as const
const nextQuotaDay = (now: number) =>
  Math.floor((now + 8 * 3_600_000) / 86_400_000) * 86_400_000 + 86_400_000 - 8 * 3_600_000

/** The envelope identifies adjacent pairs by position. A broken step invalidates its pair, not its neighbours. */
function readDayPaths(raw: unknown, day: Day) {
  if (
    !raw ||
    typeof raw !== "object" ||
    !("legs" in raw) ||
    !Array.isArray(raw.legs) ||
    raw.legs.length !== day.stops.length - 1 ||
    raw.legs.length < 1 ||
    raw.legs.length >= API_LIMITS.legsPointsMax
  )
    throw new Error("Path leg count mismatch")
  const legs: unknown[] = raw.legs
  return day.stops.slice(1).map((to, i) => {
    const result = PathLegSchema.safeParse(legs[i])
    if (
      result.success &&
      (result.data.geometrySource === "unavailable" ||
        (day.mode === "transit") === Boolean(result.data.transitSteps))
    )
      return result.data
    return fallbackLeg(day.mode, day.stops[i] ?? to, to)
  })
}

/** One owner per mounted trip. Pair caches live in Query; request generations never live in Yjs. */
export class DayRoutesController {
  private context: { tripId: string; snapshot: TripSnapshot; ui: RouteUi; online: boolean } | null =
    null
  private identity = ""
  private dragStartFingerprint: string | null = null
  private generation = 0
  private timer: ReturnType<typeof setTimeout> | undefined
  private statusTimer: ReturnType<typeof setTimeout> | undefined
  private requestKey: QueryKey | undefined
  private loadingFingerprint: string | null = null
  private version = 0
  private writingCache = false
  private previousDays: DayRoutesState["days"] = {}
  private listeners = new Set<() => void>()
  private unsubscribeCache: (() => void) | undefined

  constructor(
    private client: QueryClient,
    private send: PathTransport = transport,
  ) {
    client.setQueryDefaults(["route-path"], { gcTime: 24 * 60 * 60_000, staleTime: 0 })
    client.setQueryDefaults(["route-path-quota"], { gcTime: 24 * 60 * 60_000, staleTime: 0 })
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    if (!this.unsubscribeCache)
      this.unsubscribeCache = this.client.getQueryCache().subscribe((event) => {
        if (
          (event.type === "updated" || event.type === "removed") &&
          ["route-path", "route-path-quota"].includes(String(event.query.queryKey[0]))
        )
          this.emit()
      })
    return () => {
      this.listeners.delete(listener)
      if (!this.listeners.size) {
        this.unsubscribeCache?.()
        this.unsubscribeCache = undefined
      }
    }
  }
  getVersion = () => this.version
  private emit() {
    if (this.writingCache) return
    this.version++
    for (const listener of this.listeners) listener()
  }
  private quota(mode: TravelMode) {
    return (this.client.getQueryData<number>(quotaKey(mode)) ?? 0) > Date.now()
  }
  private cancel() {
    this.generation++
    clearTimeout(this.timer)
    this.timer = undefined
    if (this.requestKey) void this.client.cancelQueries({ queryKey: this.requestKey, exact: true })
    this.requestKey = undefined
    this.loadingFingerprint = null
  }
  dispose() {
    this.cancel()
    clearTimeout(this.statusTimer)
    this.unsubscribeCache?.()
    this.unsubscribeCache = undefined
    this.identity = ""
    this.context = null
    this.previousDays = {}
  }

  update(tripId: string, snapshot: TripSnapshot, ui: RouteUi, online: boolean) {
    const wasDragging = Boolean(this.context?.ui.dragPreview)
    this.context = { tripId, snapshot, ui, online }
    const target = routeTarget(snapshot, ui)
    const blocked = Boolean(ui.dragPreview || ui.optimizePreview?.dayId === target?.id)
    const fingerprint = target ? dayFingerprint(tripId, target) : ""
    if (ui.dragPreview && !wasDragging) this.dragStartFingerprint = fingerprint
    const cancelledDrag =
      wasDragging && !ui.dragPreview && this.dragStartFingerprint === fingerprint
    if (!ui.dragPreview) this.dragStartFingerprint = null
    const identity = `${fingerprint}/${online}/${blocked}`
    if (identity === this.identity) return
    this.identity = identity
    this.cancel()
    if (!blocked) prunePathCache(this.client, target)
    if (target && target.stops.length > 1 && online && !blocked && !cancelledDrag)
      this.schedule(target, fingerprint)
    this.emit()
    this.scheduleStatusChange()
  }

  private needsRequest(day: Day, manual: boolean) {
    const now = Date.now()
    if (!manual && this.quota(day.mode)) return false
    return day.stops.slice(1).some((to, index) => {
      const from = day.stops[index] ?? to
      if (samePoint(from, to)) return false
      const entry = this.client.getQueryData<PathCacheEntry>(pathKey(day.mode, from, to))
      return !entryFresh(entry, day.mode, now) && (entry?.retryAt ?? 0) <= now
    })
  }

  private schedule(day: Day, fingerprint: string, manual = false) {
    if (!this.needsRequest(day, manual)) return
    this.loadingFingerprint = fingerprint
    const generation = this.generation
    this.timer = setTimeout(() => {
      this.timer = undefined
      if (generation !== this.generation || !this.context || !this.needsRequest(day, manual)) {
        if (generation === this.generation) {
          this.loadingFingerprint = null
          this.emit()
        }
        return
      }
      void this.fetch(day, fingerprint, generation)
    }, PATH_DEBOUNCE_MS)
  }

  retry = () => {
    const ctx = this.context
    if (!ctx?.online || ctx.ui.dragPreview || ctx.ui.optimizePreview) return
    const state = this.read(ctx.tripId, ctx.snapshot, ctx.ui, ctx.online).current
    const day = routeTarget(ctx.snapshot, ctx.ui)
    if (!day || !state?.canRetry) return
    this.cancel()
    this.schedule(day, state.fingerprint, true)
    this.emit()
  }

  private async fetch(day: Day, fingerprint: string, generation: number) {
    const queryKey = ["route-path-request", fingerprint] as const
    this.requestKey = queryKey
    try {
      const result = await this.client.fetchQuery({
        queryKey,
        retry: false,
        staleTime: 0,
        gcTime: 0,
        networkMode: "always",
        queryFn: async ({ signal }) => {
          const timeout = new AbortController()
          const timer = setTimeout(() => timeout.abort(), PATH_TIMEOUT_MS)
          const combined = AbortSignal.any([signal, timeout.signal])
          try {
            // The race enforces our budget even for a transport that ignores cancellation.
            const raw = await Promise.race([
              this.send(
                day.mode,
                day.stops.map(({ lat, lng }) => ({ lat, lng })),
                combined,
              ),
              new Promise<never>((_, reject) => {
                combined.addEventListener(
                  "abort",
                  () => reject(new Error("Path request aborted")),
                  { once: true },
                )
              }),
            ])
            combined.throwIfAborted()
            return { legs: readDayPaths(raw, day) }
          } finally {
            clearTimeout(timer)
          }
        },
      })
      if (!this.isCurrent(fingerprint, generation)) return
      const now = Date.now()
      this.writingCache = true
      for (const [index, leg] of result.legs.entries()) {
        const from = day.stops[index]
        const to = day.stops[index + 1]
        if (!from || !to) continue
        const key = pathKey(day.mode, from, to)
        if (leg.geometrySource === "unavailable") {
          const old = this.client.getQueryData<PathCacheEntry>(key)
          this.client.setQueryData<PathCacheEntry>(key, {
            leg: old?.leg.geometrySource !== "unavailable" && old?.leg ? old.leg : leg,
            failure: leg,
            retryAt: now + PATH_BACKOFF_MS,
          })
          if (leg.reason === "quota")
            this.client.setQueryData(quotaKey(day.mode), nextQuotaDay(now))
        } else {
          // Freshness is checked from expiresAt in the model. Do not retain a separate
          // defaults-map entry forever for every directed pair ever visited.
          this.client.setQueryData<PathCacheEntry>(key, { leg })
        }
      }
      // A manual retry may observe restored server configuration; automatic retries remain off.
      if (
        !result.legs.some((leg) => leg.geometrySource === "unavailable" && leg.reason === "quota")
      )
        this.client.removeQueries({ queryKey: quotaKey(day.mode), exact: true })
    } catch {
      if (!this.isCurrent(fingerprint, generation)) return
      const now = Date.now()
      this.writingCache = true
      for (const [index, to] of day.stops.slice(1).entries()) {
        const from = day.stops[index] ?? to
        const key = pathKey(day.mode, from, to)
        const old = this.client.getQueryData<PathCacheEntry>(key)
        if (entryFresh(old, day.mode, now) || samePoint(from, to)) continue
        const failure = fallbackLeg(day.mode, from, to)
        this.client.setQueryData<PathCacheEntry>(key, {
          leg: old?.leg ?? failure,
          failure,
          retryAt: now + PATH_BACKOFF_MS,
        })
      }
    } finally {
      if (this.isCurrent(fingerprint, generation)) {
        prunePathCache(this.client, day)
        this.writingCache = false
        this.requestKey = undefined
        this.loadingFingerprint = null
        this.emit()
        this.scheduleStatusChange()
      }
    }
  }

  private isCurrent(fingerprint: string, generation: number) {
    const ctx = this.context
    const day = ctx && routeTarget(ctx.snapshot, ctx.ui)
    return Boolean(
      generation === this.generation &&
        ctx &&
        day &&
        !ctx.ui.dragPreview &&
        ctx.ui.optimizePreview?.dayId !== day.id &&
        dayFingerprint(ctx.tripId, day) === fingerprint,
    )
  }

  /** Expiry changes the label once, but never starts a network poll. */
  private scheduleStatusChange() {
    clearTimeout(this.statusTimer)
    const ctx = this.context
    if (!ctx) return
    const now = Date.now()
    let next = Number.POSITIVE_INFINITY
    for (const day of ctx.snapshot.days)
      for (const [index, to] of day.stops.slice(1).entries()) {
        const from = day.stops[index] ?? to
        const entry = this.client.getQueryData<PathCacheEntry>(pathKey(day.mode, from, to))
        if (!entry) continue
        for (const at of [pathExpiresAt(entry.leg, day.mode), entry.retryAt ?? 0])
          if (at > now) next = Math.min(next, at)
      }
    if (Number.isFinite(next))
      this.statusTimer = setTimeout(
        () => {
          this.emit()
          this.scheduleStatusChange()
        },
        next - now + 1,
      )
  }

  read(tripId: string, snapshot: TripSnapshot, ui: RouteUi, online: boolean): DayRoutesState {
    const target = routeTarget(snapshot, ui)
    const now = Date.now()
    const days = Object.fromEntries(
      snapshot.days.map((original) => {
        const { day, preview } = effectiveDay(original, snapshot, ui)
        const blocked = Boolean(ui.dragPreview || ui.optimizePreview?.dayId === day.id)
        return [
          day.id,
          deriveDayRoute(this.client, tripId, day, {
            now,
            preview,
            target: day.id === target?.id,
            offline: !online,
            blocked,
            loading: !blocked && this.loadingFingerprint === dayFingerprint(tripId, day),
            quota: this.quota(day.mode),
          }),
        ]
      }),
    )
    for (const [id, day] of Object.entries(days))
      days[id] = shareDayRoute(this.previousDays[id], day)
    this.previousDays = days
    return {
      days,
      targetDayId: target?.id ?? null,
      current: target ? (days[target.id] ?? null) : null,
      retry: this.retry,
    }
  }
}
