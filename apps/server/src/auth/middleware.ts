import { createMiddleware } from "hono/factory"
import type { ServerDatabase } from "../db/client"
import { users } from "../db/schema"
import { matchesIdentity, unauthorized } from "./identity"
import type { SessionManager } from "./session"
import type { AppEnv } from "./types"

export function sessionMiddleware(
  database: ServerDatabase,
  sessions: SessionManager,
  now: () => number,
) {
  return createMiddleware<AppEnv>(async (c, next) => {
    const identity = await sessions.read(c)
    if (!identity) throw unauthorized()
    const updated = database.db
      .update(users)
      .set({ lastSeenAt: now() })
      .where(matchesIdentity(identity))
      .run()
    if (!updated.changes) throw unauthorized()
    c.set("identity", identity)
    await next()
  })
}
