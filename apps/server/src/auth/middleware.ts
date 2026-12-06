import { eq } from "drizzle-orm"
import { createMiddleware } from "hono/factory"
import type { ServerDatabase } from "../db/client"
import { users } from "../db/schema"
import { ApiError } from "../lib/errors"
import type { SessionManager } from "./session"
import type { AppEnv } from "./types"

export function sessionMiddleware(
  database: ServerDatabase,
  sessions: SessionManager,
  now: () => number,
) {
  return createMiddleware<AppEnv>(async (c, next) => {
    const uid = await sessions.read(c)
    const user = uid ? database.db.select().from(users).where(eq(users.id, uid)).get() : undefined
    if (!user) throw new ApiError(401, "UNAUTHORIZED", "A valid session is required")
    c.set("uid", user.id)
    database.db.update(users).set({ lastSeenAt: now() }).where(eq(users.id, user.id)).run()
    await next()
  })
}
