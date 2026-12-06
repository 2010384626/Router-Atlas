import { PatchMeBodySchema } from "@route-atlas/core"
import { eq } from "drizzle-orm"
import { Hono } from "hono"
import { nanoid } from "nanoid"
import type { AppEnv } from "../auth/types"
import { identityTransfers, users } from "../db/schema"
import type { ServerEnv } from "../env"
import { ApiError } from "../lib/errors"
import { readJson } from "../lib/validation"
import { type IdentityDependencies, publicUser, TRANSFER_MILLISECONDS } from "./auth"

export function createMeRoutes({
  database: { db },
  now,
  env,
}: IdentityDependencies & { env: ServerEnv }) {
  const routes = new Hono<AppEnv>()
  routes.get("/me", (c) => {
    const user = db
      .select()
      .from(users)
      .where(eq(users.id, c.get("uid")))
      .get()
    if (!user) throw new ApiError(401, "UNAUTHORIZED", "A valid session is required")
    return c.json(publicUser(user))
  })
  routes.patch("/me", async (c) => {
    const body = await readJson(c, PatchMeBodySchema)
    const user = db
      .update(users)
      .set({ nickname: body.nickname })
      .where(eq(users.id, c.get("uid")))
      .returning()
      .get()
    if (!user) throw new ApiError(401, "UNAUTHORIZED", "A valid session is required")
    return c.json(publicUser(user))
  })
  routes.post("/me/transfer", (c) => {
    const token = nanoid(32)
    const expiresAt = now() + TRANSFER_MILLISECONDS
    db.insert(identityTransfers)
      .values({ token, userId: c.get("uid"), expiresAt })
      .run()
    return c.json({ token, url: `${env.PUBLIC_ORIGIN}/transfer/${token}`, expiresAt }, 201)
  })
  return routes
}
