import { ApiError } from "./errors"

/** Per-user sliding windows. Expired users are swept at most once per minute. */
export class SlidingWindowRateLimiter {
  private readonly windows = new Map<string, number[]>()
  private nextSweep = 0

  constructor(private readonly now: () => number = Date.now) {}

  check(uid: string, service: string, limit: number): void {
    const now = this.now()
    const cutoff = now - 60_000
    if (now >= this.nextSweep) {
      for (const [key, entries] of this.windows) {
        if ((entries.at(-1) ?? 0) <= cutoff) this.windows.delete(key)
      }
      this.nextSweep = now + 60_000
    }
    const key = `${uid}:${service}`
    const entries = (this.windows.get(key) ?? []).filter((entry) => entry > cutoff)
    if (entries.length >= limit) {
      this.windows.set(key, entries)
      throw new ApiError(429, "RATE_LIMITED", "Rate limit exceeded")
    }
    entries.push(now)
    this.windows.set(key, entries)
  }
}
