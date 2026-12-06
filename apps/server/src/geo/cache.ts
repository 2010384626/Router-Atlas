import type { LatLng, TravelMode } from "@route-atlas/core"
import { eq } from "drizzle-orm"
import type { ServerDatabase } from "../db/client"
import { geoCache, legCache } from "../db/schema"
import type { Cell, SuggestOptions } from "./provider"

const DAY = 24 * 60 * 60 * 1_000
export const GEO_TTL = { suggest: 7 * DAY, reverse: 30 * DAY, leg: 30 * DAY, regions: 7 * DAY }

export function coordinateKey(point: LatLng): string {
  return `${point.lat.toFixed(5)},${point.lng.toFixed(5)}`
}

export function suggestKey(q: string, opts: SuggestOptions = {}): string {
  // Nearby location changes the ordering; do not share those results between different locations.
  return `suggest:${JSON.stringify([
    q.trim().toLowerCase(),
    opts.region?.trim().toLowerCase() ?? "",
    opts.near ? coordinateKey(opts.near) : "",
  ])}`
}

export function legKey(mode: TravelMode, from: LatLng, to: LatLng): string {
  return `${mode}:${coordinateKey(from)}:${coordinateKey(to)}`
}

interface MemoryEntry {
  value: unknown
  expiresAt: number
}

/** One shared LRU budget for both tables; persisted entries survive process restarts. */
export class GeoCache {
  private readonly memory = new Map<string, MemoryEntry>()

  constructor(
    private readonly database: ServerDatabase,
    private readonly namespace: string,
    private readonly now: () => number = Date.now,
    private readonly capacity = 500,
  ) {}

  get<T>(key: string): T | undefined {
    const fullKey = `${this.namespace}:${key}`
    const found = this.memoryGet<T>(fullKey)
    if (found !== undefined) return found
    const row = this.database.db.select().from(geoCache).where(eq(geoCache.key, fullKey)).get()
    if (!row) return undefined
    if (row.expiresAt <= this.now()) {
      this.database.db.delete(geoCache).where(eq(geoCache.key, fullKey)).run()
      return undefined
    }
    try {
      const value: T = JSON.parse(row.payload)
      this.remember(fullKey, value, row.expiresAt)
      return value
    } catch {
      this.database.db.delete(geoCache).where(eq(geoCache.key, fullKey)).run()
      return undefined
    }
  }

  set<T>(key: string, value: T, ttl: number): void {
    const fullKey = `${this.namespace}:${key}`
    const expiresAt = this.now() + ttl
    const payload = JSON.stringify(value)
    this.database.db
      .insert(geoCache)
      .values({ key: fullKey, payload, expiresAt })
      .onConflictDoUpdate({ target: geoCache.key, set: { payload, expiresAt } })
      .run()
    this.remember(fullKey, value, expiresAt)
  }

  getLeg(key: string): Cell | undefined {
    const fullKey = `${this.namespace}:${key}`
    const memoryKey = `leg:${fullKey}`
    const found = this.memoryGet<Cell>(memoryKey)
    if (found !== undefined) return found
    const row = this.database.db.select().from(legCache).where(eq(legCache.key, fullKey)).get()
    if (!row) return undefined
    if (row.expiresAt <= this.now()) {
      this.database.db.delete(legCache).where(eq(legCache.key, fullKey)).run()
      return undefined
    }
    const value = { distanceM: row.distanceM, durationS: row.durationS }
    this.remember(memoryKey, value, row.expiresAt)
    return value
  }

  setLeg(key: string, cell: Cell): void {
    const fullKey = `${this.namespace}:${key}`
    const value = {
      distanceM: Math.round(cell.distanceM),
      durationS: Math.round(cell.durationS),
      expiresAt: this.now() + GEO_TTL.leg,
    }
    this.database.db
      .insert(legCache)
      .values({ key: fullKey, ...value })
      .onConflictDoUpdate({ target: legCache.key, set: value })
      .run()
    this.remember(`leg:${fullKey}`, cell, value.expiresAt)
  }

  private memoryGet<T>(key: string): T | undefined {
    const entry = this.memory.get(key)
    if (!entry) return undefined
    this.memory.delete(key)
    if (entry.expiresAt <= this.now()) return undefined
    this.memory.set(key, entry)
    return entry.value as T
  }

  private remember(key: string, value: unknown, expiresAt: number): void {
    this.memory.delete(key)
    this.memory.set(key, { value, expiresAt })
    while (this.memory.size > this.capacity) {
      const oldest = this.memory.keys().next().value
      if (oldest === undefined) break
      this.memory.delete(oldest)
    }
  }
}
