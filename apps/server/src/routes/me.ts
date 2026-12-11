import { PatchMeBodySchema } from "@route-atlas/core"
import { Hono } from "hono"
import { nanoid } from "nanoid"
import { matchesIdentity, publicUserColumns, unauthorized } from "../auth/identity"
import type { AppEnv } from "../auth/types"
import type { ServerDatabase } from "../db/client"
import { identityTransfers, users } from "../db/schema"
import type { ServerEnv } from "../env"
import { readJson } from "../lib/validation"
import { TRANSFER_MILLISECONDS } from "./auth"

export function createMeRoutes({
  database: { db },
  now,
  env,
}: {
  database: ServerDatabase
  now: () => number
  env: ServerEnv
}) {
  const routes = new Hono<AppEnv>()
  routes.get("/me", (c) => {
    const user = db
      .select(publicUserColumns)
      .from(users)
      .where(matchesIdentity(c.get("identity")))
      .get()
    if (!user) throw unauthorized()
    return c.json(user)
  })
  routes.patch("/me", async (c) => {
    const body = await readJson(c, PatchMeBodySchema)
    const user = db
      .update(users)
      .set({ nickname: body.nickname })
      .where(matchesIdentity(c.get("identity")))
      .returning(publicUserColumns)
      .get()
    if (!user) throw unauthorized()
    return c.json(user)
  })
  routes.post("/me/transfer", (c) => {
    const token = nanoid(32)
    const expiresAt = now() + TRANSFER_MILLISECONDS
    const identity = c.get("identity")
    db.transaction(
      (tx) => {
        if (!tx.select({ id: users.id }).from(users).where(matchesIdentity(identity)).get())
          throw unauthorized()
        tx.insert(identityTransfers).values({ token, userId: identity.id, expiresAt }).run()
      },
      { behavior: "immediate" },
    )
    return c.json({ token, url: `${env.PUBLIC_ORIGIN}/transfer/${token}`, expiresAt }, 201)
  })
  return routes
}
