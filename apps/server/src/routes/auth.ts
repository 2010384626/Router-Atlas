import { randomInt } from "node:crypto"
import {
  GuestBodySchema,
  LoginBodySchema,
  PEER_COLOR_COUNT,
  RegisterBodySchema,
} from "@route-atlas/core"
import { and, eq, gt, isNull } from "drizzle-orm"
import { Hono } from "hono"
import { createMiddleware } from "hono/factory"
import { nanoid } from "nanoid"
import { finishLogin, invalidCredentials, registerAccount } from "../auth/accounts"
import { createClientIpResolver } from "../auth/clientIp"
import { matchesIdentity, publicUserColumns } from "../auth/identity"
import { hashPassword, verifyPassword } from "../auth/password"
import { type SessionManager, TOKEN_SECONDS } from "../auth/session"
import type { AppEnv } from "../auth/types"
import type { ServerDatabase } from "../db/client"
import { identityTransfers, users } from "../db/schema"
import type { ServerEnv } from "../env"
import { ApiError } from "../lib/errors"
import type { SlidingWindowRateLimiter } from "../lib/rateLimit"
import { readJson } from "../lib/validation"

interface AuthDependencies {
  database: ServerDatabase
  env: ServerEnv
  sessions: SessionManager
  limiter: SlidingWindowRateLimiter
  revokeGuest: (id: string) => void
  now: () => number
}

export function createAuthRoutes({
  database: { db },
  env,
  sessions,
  limiter,
  revokeGuest,
  now,
}: AuthDependencies) {
  const routes = new Hono<AppEnv>()
  const clientIp = createClientIpResolver(env.AUTH_TRUSTED_PROXY, now)
  const limitCredentials = createMiddleware<AppEnv>(async (c, next) => {
    limiter.check(await clientIp(c), "auth", 10)
    await next()
  })
  // A cross-origin form must not be able to choose another browser's login or logout.
  routes.use("/auth/*", async (c, next) => {
    const origin = c.req.header("origin")
    const site = c.req.header("sec-fetch-site")
    if (
      site === "cross-site" ||
      site === "same-site" ||
      (site !== "same-origin" && origin !== undefined && origin !== env.PUBLIC_ORIGIN)
    ) {
      throw new ApiError(403, "FORBIDDEN", "Cross-origin identity request")
    }
    await next()
  })
  routes.post("/auth/guest", async (c) => {
    const { locale } = await readJson(c, GuestBodySchema)
    const identity = await sessions.read(c)
    const current = identity
      ? db.select(publicUserColumns).from(users).where(matchesIdentity(identity)).get()
      : undefined
    if (current) return c.json(current)
    const suffix = randomInt(1000, 10000)
    const user = db
      .insert(users)
      .values({
        id: nanoid(),
        nickname: locale === "zh-CN" ? `旅行者${suffix}` : `Traveler ${suffix}`,
        color: randomInt(PEER_COLOR_COUNT),
        createdAt: now(),
        lastSeenAt: now(),
      })
      .returning(publicUserColumns)
      .get()
    await sessions.set(c, user)
    return c.json(user, 201)
  })
  routes.post("/auth/register", limitCredentials, async (c) => {
    const body = await readJson(c, RegisterBodySchema)
    const hash = await hashPassword(body.password)
    const current = await sessions.read(c)
    const me = registerAccount(db, current, body, hash, now())
    if (current?.isGuest) revokeGuest(current.id)
    await sessions.set(c, me)
    return c.json(me, 201)
  })
  routes.post("/auth/login", limitCredentials, async (c) => {
    const { username, password } = await readJson(c, LoginBodySchema, invalidCredentials)
    const account = db
      .select({ id: users.id, hash: users.passwordHash })
      .from(users)
      .where(and(eq(users.username, username), eq(users.isGuest, false)))
      .get()
    const verified = await verifyPassword(password, account?.hash)
    if (!verified || !account) throw invalidCredentials()
    // Recheck guest credentials after the asynchronous KDF, not just at request arrival.
    const current = await sessions.read(c)
    const { me, retiredGuestId } = finishLogin(db, current, account.id, now())
    if (retiredGuestId) revokeGuest(retiredGuestId)
    await sessions.set(c, me)
    return c.json(me)
  })
  routes.post("/auth/logout", (c) => {
    sessions.clear(c)
    return c.body(null, 204)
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
      const user = tx
        .update(users)
        .set({ lastSeenAt: timestamp })
        .where(eq(users.id, transfer.userId))
        .returning(publicUserColumns)
        .get()
      if (!user) throw new ApiError(400, "TRANSFER_INVALID", "Invalid identity transfer")
      return user
    })
    await sessions.set(c, user)
    return c.json(user)
  })
  return routes
}

export const TRANSFER_MILLISECONDS = TOKEN_SECONDS * 1000
