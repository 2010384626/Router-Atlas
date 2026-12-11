import { randomInt } from "node:crypto"
import { type Me, PEER_COLOR_COUNT, type RegisterBody } from "@route-atlas/core"
import { and, eq, sql } from "drizzle-orm"
import { nanoid } from "nanoid"
import type { ServerDatabase } from "../db/client"
import { identityTransfers, tripMembers, trips, users } from "../db/schema"
import { ApiError } from "../lib/errors"
import { type Identity, matchesIdentity, publicUserColumns, unauthorized } from "./identity"

export const invalidCredentials = () =>
  new ApiError(401, "INVALID_CREDENTIALS", "Invalid username or password")

type Db = ServerDatabase["db"]

/** Password work happens outside SQLite. Hold the write lock from the first identity/name check. */
export function registerAccount(
  db: Db,
  current: Identity | null,
  { username, nickname = username }: Pick<RegisterBody, "username" | "nickname">,
  passwordHash: string,
  timestamp: number,
): Me {
  return db.transaction(
    (tx) => {
      if (tx.select({ id: users.id }).from(users).where(eq(users.username, username)).get()) {
        throw new ApiError(409, "USERNAME_TAKEN", "Username is already taken")
      }
      const credentials = {
        username,
        nickname,
        passwordHash,
        isGuest: false,
        lastSeenAt: timestamp,
      }
      if (!current) {
        return tx
          .insert(users)
          .values({
            ...credentials,
            id: nanoid(),
            color: randomInt(PEER_COLOR_COUNT),
            createdAt: timestamp,
          })
          .returning(publicUserColumns)
          .get()
      }
      if (!current.isGuest)
        throw new ApiError(403, "FORBIDDEN", "Sign out before registering another account")
      const me = tx
        .update(users)
        .set(credentials)
        .where(matchesIdentity(current))
        .returning(publicUserColumns)
        .get()
      if (!me) throw unauthorized() // This guest was claimed by another request while hashing.
      tx.delete(identityTransfers).where(eq(identityTransfers.userId, current.id)).run()
      return me
    },
    { behavior: "immediate" },
  )
}

/** A guest can be claimed only once. The document and invitation links never have to move. */
export function finishLogin(
  db: Db,
  current: Identity | null,
  accountId: string,
  timestamp: number,
) {
  return db.transaction(
    (tx) => {
      const me = tx
        .update(users)
        .set({ lastSeenAt: timestamp })
        .where(and(eq(users.id, accountId), eq(users.isGuest, false)))
        .returning(publicUserColumns)
        .get()
      if (!me) throw invalidCredentials()
      if (
        !current?.isGuest ||
        !tx.select({ id: users.id }).from(users).where(matchesIdentity(current)).get()
      ) {
        // Switching from another registered account or presenting a retired guest is not a transfer.
        return { me, retiredGuestId: null }
      }
      tx.update(trips).set({ ownerId: accountId }).where(eq(trips.ownerId, current.id)).run()
      // Set-based union avoids per-trip round trips. Preserve recency as well as the stronger role.
      tx.run(sql`INSERT INTO ${tripMembers} (trip_id, user_id, role, joined_at, last_opened_at)
      SELECT trip_id, ${accountId}, role, joined_at, last_opened_at FROM ${tripMembers}
      WHERE user_id = ${current.id}
      ON CONFLICT (trip_id, user_id) DO UPDATE SET
        role = CASE WHEN role = 'owner' OR excluded.role = 'owner' THEN 'owner'
                    WHEN role = 'editor' OR excluded.role = 'editor' THEN 'editor' ELSE 'viewer' END,
        joined_at = min(joined_at, excluded.joined_at),
        last_opened_at = max(last_opened_at, excluded.last_opened_at)`)
      tx.delete(tripMembers).where(eq(tripMembers.userId, current.id)).run()
      tx.delete(identityTransfers).where(eq(identityTransfers.userId, current.id)).run()
      tx.delete(users).where(matchesIdentity(current)).run()
      return { me, retiredGuestId: current.id }
    },
    { behavior: "immediate" },
  )
}
