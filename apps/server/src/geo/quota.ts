import type { ServerDatabase } from "../db/client"
import { apiUsage } from "../db/schema"
import { QuotaExceeded } from "./provider"

export type QuotaService =
  | "suggest"
  | "reverse"
  | "matrix"
  | "route:driving"
  | "route:walking"
  | "route:bicycling"
export type QuotaLimits = Record<"suggest" | "reverse" | "matrix", number> &
  Partial<Record<`route:${"driving" | "walking" | "bicycling"}`, number>>

/** UTC+8 has no daylight-saving changes; never use the server's local timezone. */
export function shanghaiDay(timestamp: number): string {
  return new Date(timestamp + 8 * 60 * 60 * 1_000).toISOString().slice(0, 10)
}

export class GeoQuota {
  constructor(
    private readonly database: ServerDatabase,
    private readonly limits: QuotaLimits,
    private readonly now: () => number = Date.now,
  ) {}

  /** Reserve before each actual upstream attempt, including the one allowed retry. */
  consume(service: QuotaService, units = 1): void {
    const day = shanghaiDay(this.now())
    const limit = this.limits[service] ?? 0
    if (!Number.isSafeInteger(units) || units < 1) throw new Error("Invalid quota reservation")
    if (units > limit) throw new QuotaExceeded()
    // A conditional upsert is one atomic SQLite statement, also across process connections.
    const result = this.database.sqlite
      .prepare(`
      INSERT INTO api_usage (day, service, count) VALUES (?, ?, ?)
      ON CONFLICT(day, service) DO UPDATE SET count = api_usage.count + excluded.count
      WHERE api_usage.count + excluded.count <= ?
    `)
      .run(day, service, units, limit)
    if (result.changes !== 1) throw new QuotaExceeded()
  }

  /** Persist the 121 circuit breaker so restarting the process does not spend more quota. */
  exhaust(service: QuotaService): void {
    const day = shanghaiDay(this.now())
    this.database.db
      .insert(apiUsage)
      .values({ day, service, count: this.limits[service] ?? 0 })
      .onConflictDoUpdate({
        target: [apiUsage.day, apiUsage.service],
        set: { count: this.limits[service] ?? 0 },
      })
      .run()
  }
}
