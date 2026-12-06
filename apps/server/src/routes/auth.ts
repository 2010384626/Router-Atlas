import { randomInt } from "node:crypto"
import { GuestBodySchema, type Me } from "@route-atlas/core"
import { and, eq, gt, isNull } from "drizzle-orm"
import { Hono } from "hono"
import { nanoid } from "nanoid"
import { type SessionManager, TOKEN_SECONDS } from "../auth/session"
import type { AppEnv } from "../auth/types"
import type { ServerDatabase } from "../db/client"
import { identityTransfers, users } from "../db/schema"
import { ApiError } from "../lib/errors"
import { readJson } from "../lib/validation"

export interface IdentityDependencies {
  database: ServerDatabase
  sessions: SessionManager
  now: () => number
}

export function publicUser(user: typeof users.$inferSelect): Me {
  return { id: user.id, nickname: user.nickname, color: user.color }
}

export function createAuthRoutes({ database: { db }, sessions, now }: IdentityDependencies) {
  const routes = new Hono<AppEnv>()
  routes.post("/auth/guest", async (c) => {
    const { locale } = await readJson(c, GuestBodySchema)
    const uid = await sessions.read(c)
    const current = uid ? db.select().from(users).where(eq(users.id, uid)).get() : undefined
    if (current) return c.json(publicUser(current))
    const suffix = randomInt(1000, 10000)
    const user = {
      id: nanoid(),
      nickname: locale === "zh-CN" ? `旅行者${suffix}` : `Traveler ${suffix}`,
      color: randomInt(8),
      email: null,
      createdAt: now(),
      lastSeenAt: now(),
    }
    db.insert(users).values(user).run()
    await sessions.set(c, user.id)
    return c.json(publicUser(user), 201)
  })
  routes.post("/auth/transfer/:token", async (c) => {
    const token = c.req.param("token")
    const timestamp = now()
    // Claiming is one conditional write, so simultaneous requests cannot reuse a transfer.
    const user = db.transaction((tx) => {
      const transfer = tx
        .update(identityTransfers)
        .set({ usedAt: timestamp })
        .where(
          and(
            eq(identityTransfers.token, token),
            isNull(identityTransfers.usedAt),
            gt(identityTransfers.expiresAt, timestamp),
          ),
        )
        .returning()
        .get()
      if (!transfer) throw new ApiError(400, "TRANSFER_INVALID", "Invalid identity transfer")
      const user = tx.select().from(users).where(eq(users.id, transfer.userId)).get()
      if (!user) throw new ApiError(400, "TRANSFER_INVALID", "Invalid identity transfer")
      tx.update(users).set({ lastSeenAt: timestamp }).where(eq(users.id, user.id)).run()
      return user
    })
    await sessions.set(c, user.id)
    return c.json(publicUser(user))
  })
  return routes
}

export const TRANSFER_MILLISECONDS = TOKEN_SECONDS * 1000
