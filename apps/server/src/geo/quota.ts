import { and, eq } from "drizzle-orm"
import type { ServerDatabase } from "../db/client"
import { apiUsage } from "../db/schema"
import { QuotaExceeded } from "./provider"

export type QuotaService = "suggest" | "reverse" | "matrix"
export type QuotaLimits = Record<QuotaService, number>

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
    const limit = this.limits[service]
    this.database.db.transaction((tx) => {
      const previous = tx
        .select()
        .from(apiUsage)
        .where(and(eq(apiUsage.day, day), eq(apiUsage.service, service)))
        .get()
      const count = (previous?.count ?? 0) + units
      if (count > limit) throw new QuotaExceeded()
      tx.insert(apiUsage)
        .values({ day, service, count })
        .onConflictDoUpdate({ target: [apiUsage.day, apiUsage.service], set: { count } })
        .run()
    })
  }

  /** Persist the 121 circuit breaker so restarting the process does not spend more quota. */
  exhaust(service: QuotaService): void {
    const day = shanghaiDay(this.now())
    this.database.db
      .insert(apiUsage)
      .values({ day, service, count: this.limits[service] })
      .onConflictDoUpdate({
        target: [apiUsage.day, apiUsage.service],
        set: { count: this.limits[service] },
      })
      .run()
  }
}
