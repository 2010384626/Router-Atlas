import type { Me } from "@route-atlas/core"
import { and, eq } from "drizzle-orm"
import { users } from "../db/schema"
import { ApiError } from "../lib/errors"

/** The identity class is bound to the credential, not inferred from today's user row. */
export type Identity = Pick<Me, "id" | "isGuest">

/** Project at the SQL boundary: password_hash can never leak into a JSON response. */
export const publicUserColumns = {
  id: users.id,
  username: users.username,
  isGuest: users.isGuest,
  nickname: users.nickname,
  color: users.color,
}

export const matchesIdentity = (identity: Identity) =>
  and(eq(users.id, identity.id), eq(users.isGuest, identity.isGuest))

export const unauthorized = () => new ApiError(401, "UNAUTHORIZED", "A valid session is required")
