import type { TravelMode } from "@route-atlas/core"
import type { ServerDatabase } from "../db/client"
import { apiUsage } from "../db/schema"
import { QuotaExceeded } from "./provider"

type RouteQuota = `route:${TravelMode}`
export type QuotaService = "suggest" | "reverse" | "matrix" | RouteQuota
export type QuotaLimits = Record<Exclude<QuotaService, RouteQuota>, number> &
  Partial<Record<RouteQuota, number>>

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
      INSERT INTO api_usage (day, service, count)
      SELECT @day, @service, @units WHERE NOT EXISTS (
        SELECT 1 FROM api_usage WHERE day = @day AND service = @breaker
      )
      ON CONFLICT(day, service) DO UPDATE SET count = api_usage.count + excluded.count
      WHERE api_usage.count + excluded.count <= @limit
    `)
      .run({ day, service, units, limit, breaker: `exhausted:${service}` })
    if (result.changes !== 1) throw new QuotaExceeded()
  }

  /** Persist 121 across restarts without inflating actual usage up to the configured budget. */
  exhaust(service: QuotaService): void {
    this.database.db
      .insert(apiUsage)
      .values({ day: shanghaiDay(this.now()), service: `exhausted:${service}`, count: 0 })
      .onConflictDoNothing()
      .run()
  }
}
