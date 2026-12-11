import { type LatLng, type PathLeg, PathLegSchema, type TravelMode } from "@route-atlas/core"
import { and, eq, like, lte } from "drizzle-orm"
import type { ServerDatabase } from "../db/client"
import { geoCache, legCache } from "../db/schema"
import type { Cell, SuggestOptions } from "./provider"

const DAY = 24 * 60 * 60 * 1_000
export const GEO_TTL = { suggest: 7 * DAY, reverse: 30 * DAY, regions: 7 * DAY }
export const ROUTE_POLICY_VERSION = "v1:recommended"
export const ROUTE_MEMORY_BYTES = 16 * 1024 * 1024

export function routeTtl(mode: TravelMode): number {
  return mode === "driving" || mode === "transit" ? 15 * 60 * 1000 : DAY
}

export function coordinateKey(point: LatLng, precision = 5): string {
  return `${point.lat.toFixed(precision)},${point.lng.toFixed(precision)}`
}

export function suggestKey(q: string, opts: SuggestOptions = {}): string {
  return `suggest:${JSON.stringify([
    q.trim().toLowerCase(),
    opts.region?.trim().toLowerCase() ?? "",
    opts.near ? coordinateKey(opts.near) : "",
  ])}`
}

/** v2 deliberately never reads M4's thirty-day matrix values. */
export function legKey(mode: TravelMode, from: LatLng, to: LatLng): string {
  return `matrix:v2:${mode}:${coordinateKey(from)}:${coordinateKey(to)}`
}

export function pathKey(mode: TravelMode, from: LatLng, to: LatLng): string {
  return `route-path:${ROUTE_POLICY_VERSION}:${mode}:${coordinateKey(from, 6)}:${coordinateKey(to, 6)}`
}

export type AvailablePathLeg = Exclude<PathLeg, { geometrySource: "unavailable" }>
interface MemoryEntry {
  value: unknown
  expiresAt: number
  bytes: number
}

export function validCell(value: Cell): boolean {
  return (
    value !== null &&
    typeof value === "object" &&
    Number.isFinite(value.distanceM) &&
    value.distanceM >= 0 &&
    value.distanceM < 2_147_483_647 &&
    Number.isFinite(value.durationS) &&
    value.durationS >= 0 &&
    value.durationS < 2_147_483_647
  )
}

/** Both tables share 500 entries AND a 16 MiB serialized budget; SQLite remains authoritative. */
export class GeoCache {
  private readonly memory = new Map<string, MemoryEntry>()
  private readonly validatedPaths = new WeakSet<AvailablePathLeg>()
  private memoryBytes = 0
  private lastCleanup = Number.NEGATIVE_INFINITY

  constructor(
    private readonly database: ServerDatabase,
    private readonly namespace: string,
    private readonly now: () => number = Date.now,
    private readonly capacity = 500,
    private readonly maxBytes = ROUTE_MEMORY_BYTES,
  ) {}

  get<T>(key: string): T | undefined {
    this.cleanupPaths()
    const fullKey = `${this.namespace}:${key}`
    const found = this.memoryGet<T>(fullKey)
    if (found !== undefined) return found
    const row = this.database.db.select().from(geoCache).where(eq(geoCache.key, fullKey)).get()
    if (!row) return undefined
    if (row.expiresAt <= this.now()) {
      this.remove(key)
      return undefined
    }
    try {
      const value: T = JSON.parse(row.payload)
      this.remember(fullKey, value, row.expiresAt, Buffer.byteLength(row.payload))
      return value
    } catch {
      this.remove(key)
      return undefined
    }
  }

  set<T>(key: string, value: T, ttl: number): void {
    this.setUntil(key, value, this.now() + ttl)
  }

  private setUntil<T>(key: string, value: T, expiresAt: number): void {
    this.cleanupPaths()
    const fullKey = `${this.namespace}:${key}`
    const payload = JSON.stringify(value)
    this.database.db
      .insert(geoCache)
      .values({ key: fullKey, payload, expiresAt })
      .onConflictDoUpdate({ target: geoCache.key, set: { payload, expiresAt } })
      .run()
    this.remember(fullKey, value, expiresAt, Buffer.byteLength(payload))
  }

  getPath(key: string): AvailablePathLeg | undefined {
    const value = this.get<unknown>(key)
    if (value === undefined) return undefined
    const leg = this.validatePath(key, value)
    if (!leg) {
      this.remove(key)
      return undefined
    }
    const entry = this.memory.get(`${this.namespace}:${key}`)
    if (entry) entry.value = leg
    return leg
  }

  setPath(key: string, value: AvailablePathLeg): AvailablePathLeg | undefined {
    const leg = this.validatePath(key, value)
    if (leg) this.setUntil(key, leg, leg.expiresAt)
    return leg // Even the first single-flight subscribers receive the immutable snapshot.
  }

  private validatePath(key: string, value: unknown): AvailablePathLeg | undefined {
    const known = this.validatedPaths.has(value as AvailablePathLeg)
    const parsed = known
      ? { success: true as const, data: value as AvailablePathLeg }
      : PathLegSchema.safeParse(value)
    if (!parsed.success || parsed.data.geometrySource === "unavailable") return undefined
    const leg = parsed.data
    if (
      leg.expiresAt <= this.now() ||
      leg.geometrySource !== (this.namespace === "tencent" ? "road" : "mock") ||
      Boolean(leg.transitSteps) !== key.startsWith(`route-path:${ROUTE_POLICY_VERSION}:transit:`)
    )
      return undefined
    if (known) return leg
    if (leg.transitSteps) {
      // Also verify the persisted camera/bounds path covers exactly these independent steps.
      let i = 0
      for (const step of leg.transitSteps) {
        for (const point of step.path) {
          const flat = leg.path[i]
          if (!flat || flat.lat !== point.lat || flat.lng !== point.lng) return undefined
          leg.path[i++] = point // Reuse the validated coordinate instead of retaining two copies.
        }
        Object.freeze(step.path)
        Object.freeze(step)
      }
      if (i !== leg.path.length) return undefined
      Object.freeze(leg.transitSteps)
    }
    for (const point of leg.path) Object.freeze(point)
    Object.freeze(leg.path)
    Object.freeze(leg)
    this.validatedPaths.add(leg)
    return leg
  }

  getLeg(key: string): Cell | undefined {
    const fullKey = `${this.namespace}:${key}`
    const memoryKey = `leg:${fullKey}`
    const found = this.memoryGet<Cell>(memoryKey)
    if (found !== undefined) return found
    const row = this.database.db.select().from(legCache).where(eq(legCache.key, fullKey)).get()
    if (!row) return undefined
    const value = { distanceM: row.distanceM, durationS: row.durationS }
    if (row.expiresAt <= this.now() || !validCell(value)) {
      this.database.db.delete(legCache).where(eq(legCache.key, fullKey)).run()
      return undefined
    }
    this.remember(memoryKey, value, row.expiresAt)
    return value
  }

  setLeg(key: string, cell: Cell): void {
    if (!validCell(cell)) return
    const fullKey = `${this.namespace}:${key}`
    const mode = key.split(":")[2] as TravelMode
    const value = { distanceM: Math.round(cell.distanceM), durationS: Math.round(cell.durationS) }
    const expiresAt = this.now() + routeTtl(mode)
    this.database.db
      .insert(legCache)
      .values({ key: fullKey, ...value, expiresAt })
      .onConflictDoUpdate({ target: legCache.key, set: { ...value, expiresAt } })
      .run()
    this.remember(`leg:${fullKey}`, value, expiresAt)
  }

  /** Lazy periodic sweep avoids a background timer retaining a closed test database. */
  cleanupPaths(): void {
    const now = this.now()
    if (now - this.lastCleanup < 60_000) return
    this.lastCleanup = now
    this.database.db
      .delete(geoCache)
      .where(
        and(like(geoCache.key, `${this.namespace}:route-path:%`), lte(geoCache.expiresAt, now)),
      )
      .run()
    for (const [key, entry] of this.memory) {
      if (entry.expiresAt <= now) this.forget(key)
    }
  }

  private remove(key: string): void {
    const fullKey = `${this.namespace}:${key}`
    this.forget(fullKey)
    this.database.db.delete(geoCache).where(eq(geoCache.key, fullKey)).run()
  }

  private forget(key: string): void {
    const entry = this.memory.get(key)
    if (entry) this.memoryBytes -= entry.bytes
    this.memory.delete(key)
  }

  private memoryGet<T>(key: string): T | undefined {
    const entry = this.memory.get(key)
    if (!entry) return undefined
    this.forget(key)
    if (entry.expiresAt <= this.now()) return undefined
    this.memory.set(key, entry)
    this.memoryBytes += entry.bytes
    return entry.value as T
  }

  private remember(
    key: string,
    value: unknown,
    expiresAt: number,
    bytes = Buffer.byteLength(JSON.stringify(value)),
  ): void {
    this.forget(key)
    if (bytes > this.maxBytes) return
    this.memory.set(key, { value, expiresAt, bytes })
    this.memoryBytes += bytes
    while (this.memory.size > this.capacity || this.memoryBytes > this.maxBytes) {
      const oldest = this.memory.keys().next().value
      if (oldest === undefined) break
      this.forget(oldest)
    }
  }
}
