import {
  CreateTripBodySchema,
  createTripDoc,
  LIMITS,
  PatchTripBodySchema,
  type TripRole,
  toSnapshot,
} from "@route-atlas/core"
import { and, desc, eq, isNull, or } from "drizzle-orm"
import { Hono } from "hono"
import { nanoid } from "nanoid"
import * as Y from "yjs"
import { type Identity, matchesIdentity, unauthorized } from "../auth/identity"
import type { SessionManager } from "../auth/session"
import type { AppEnv } from "../auth/types"
import type { CollaborationServer } from "../collab/hocuspocus"
import type { ServerDatabase } from "../db/client"
import { tripDocs, tripMembers, trips, users } from "../db/schema"
import type { ServerEnv } from "../env"
import { ApiError, notFound } from "../lib/errors"
import { readJson } from "../lib/validation"

interface TripDependencies {
  database: ServerDatabase
  env: ServerEnv
  sessions: SessionManager
  now: () => number
  collab: CollaborationServer
}

const rank: Record<TripRole, number> = { viewer: 0, editor: 1, owner: 2 }

export function createTripRoutes({
  database: { db },
  env,
  sessions,
  now,
  collab,
}: TripDependencies) {
  const routes = new Hono<AppEnv>()
  function member(tripId: string, identity: Identity, ownerOnly = false) {
    const found = db
      .select({ trip: trips, member: tripMembers })
      .from(trips)
      .innerJoin(tripMembers, eq(tripMembers.tripId, trips.id))
      .innerJoin(users, eq(users.id, tripMembers.userId))
      .where(and(eq(trips.id, tripId), isNull(trips.deletedAt), matchesIdentity(identity)))
      .get()
    if (!found) throw notFound()
    if (ownerOnly && found.member.role !== "owner") {
      throw new ApiError(403, "FORBIDDEN", "Only the owner can perform this action")
    }
    return found
  }
  function inviteUrls(trip: typeof trips.$inferSelect) {
    return {
      editUrl: `${env.PUBLIC_ORIGIN}/join/${trip.editToken}`,
      viewUrl: `${env.PUBLIC_ORIGIN}/join/${trip.viewToken}`,
    }
  }
  function insertTrip(identity: Identity, doc: Y.Doc) {
    const uid = identity.id
    const snapshot = toSnapshot(doc)
    const state = Buffer.from(Y.encodeStateAsUpdate(doc))
    if (state.byteLength > LIMITS.docBytesMax) {
      throw new ApiError(413, "PAYLOAD_TOO_LARGE", "Trip document is too large")
    }
    const id = nanoid(12)
    const timestamp = now()
    db.transaction((tx) => {
      if (!tx.select({ id: users.id }).from(users).where(matchesIdentity(identity)).get())
        throw unauthorized()
      tx.insert(trips)
        .values({
          id,
          ownerId: uid,
          title: snapshot.meta.title,
          regionName: snapshot.meta.regionName,
          regionLat: snapshot.meta.regionLat,
          regionLng: snapshot.meta.regionLng,
          editToken: nanoid(22),
          viewToken: nanoid(22),
          dayCount: snapshot.days.length,
          stopCount: snapshot.stopCount,
          createdAt: timestamp,
          updatedAt: timestamp,
        })
        .run()
      tx.insert(tripMembers)
        .values({
          tripId: id,
          userId: uid,
          role: "owner",
          joinedAt: timestamp,
          lastOpenedAt: timestamp,
        })
        .run()
      tx.insert(tripDocs).values({ tripId: id, state, updatedAt: timestamp }).run()
    })
    return id
  }

  routes.get("/trips", (c) =>
    c.json(
      db
        .select({
          id: trips.id,
          title: trips.title,
          regionName: trips.regionName,
          dayCount: trips.dayCount,
          stopCount: trips.stopCount,
          role: tripMembers.role,
          updatedAt: trips.updatedAt,
        })
        .from(tripMembers)
        .innerJoin(trips, eq(tripMembers.tripId, trips.id))
        .innerJoin(users, eq(users.id, tripMembers.userId))
        .where(and(matchesIdentity(c.get("identity")), isNull(trips.deletedAt)))
        .orderBy(desc(tripMembers.lastOpenedAt), desc(trips.id))
        .all()
        .map((trip) => ({ ...trip, ...collab.liveSummary(trip.id) })),
    ),
  )

  routes.post("/trips", async (c) => {
    const body = await readJson(c, CreateTripBodySchema)
    const doc = createTripDoc({
      title: body.title,
      regionName: body.region.name,
      regionLat: body.region.lat,
      regionLng: body.region.lng,
      createdAt: now(),
    })
    try {
      return c.json({ id: insertTrip(c.get("identity"), doc) }, 201)
    } finally {
      doc.destroy()
    }
  })

  routes.get("/trips/:id", async (c) => {
    const id = c.req.param("id")
    const identity = c.get("identity")
    const stored = await collab.readDocument(id, identity)
    // Direct document access awaits the collaboration gate; recheck before returning invite links.
    const { trip, member: membership } = member(id, identity)
    db.update(tripMembers)
      .set({ lastOpenedAt: now() })
      .where(and(eq(tripMembers.tripId, trip.id), eq(tripMembers.userId, c.get("identity").id)))
      .run()
    return c.json({
      id: trip.id,
      title: stored.title,
      role: membership.role,
      initialState: stored.state.toString("base64"),
      ...(membership.role === "viewer" ? {} : inviteUrls(trip)),
    })
  })

  routes.patch("/trips/:id", async (c) => {
    const { trip } = member(c.req.param("id"), c.get("identity"), true)
    const body = await readJson(c, PatchTripBodySchema)
    await collab.rename(trip.id, c.get("identity"), body.title)
    return c.json({ id: trip.id, title: body.title })
  })

  routes.delete("/trips/:id", (c) => {
    const { trip } = member(c.req.param("id"), c.get("identity"), true)
    db.update(trips).set({ deletedAt: now(), updatedAt: now() }).where(eq(trips.id, trip.id)).run()
    collab.revoke(trip.id)
    return c.json({ ok: true })
  })

  routes.post("/trips/:id/leave", (c) => {
    const { trip, member: membership } = member(c.req.param("id"), c.get("identity"))
    if (membership.role === "owner") throw new ApiError(403, "FORBIDDEN", "The owner cannot leave")
    db.delete(tripMembers)
      .where(and(eq(tripMembers.tripId, trip.id), eq(tripMembers.userId, c.get("identity").id)))
      .run()
    collab.revoke(trip.id, c.get("identity").id)
    return c.json({ ok: true })
  })

  routes.post("/trips/:id/duplicate", async (c) => {
    const { trip } = member(c.req.param("id"), c.get("identity"))
    const current = await collab.readDocument(trip.id, c.get("identity"))
    member(trip.id, c.get("identity"))
    const doc = new Y.Doc()
    try {
      Y.applyUpdate(doc, current.state)
      doc.getMap("meta").set("createdAt", now())
      return c.json({ id: insertTrip(c.get("identity"), doc) }, 201)
    } finally {
      doc.destroy()
    }
  })

  routes.post("/trips/:id/share/rotate", (c) => {
    const { trip } = member(c.req.param("id"), c.get("identity"), true)
    const updated = db
      .update(trips)
      .set({ editToken: nanoid(22), viewToken: nanoid(22) })
      .where(eq(trips.id, trip.id))
      .returning()
      .get()
    if (!updated) throw notFound()
    return c.json(inviteUrls(updated))
  })

  routes.post("/join/:token", (c) => {
    const token = c.req.param("token")
    const identity = c.get("identity")
    const uid = identity.id
    const trip = db
      .select()
      .from(trips)
      .where(
        and(or(eq(trips.editToken, token), eq(trips.viewToken, token)), isNull(trips.deletedAt)),
      )
      .get()
    if (!trip) throw new ApiError(404, "INVITE_INVALID", "Invalid invitation")
    const role = trip.editToken === token ? "editor" : "viewer"
    db.transaction((tx) => {
      if (!tx.select({ id: users.id }).from(users).where(matchesIdentity(identity)).get())
        throw unauthorized()
      const existing = tx
        .select()
        .from(tripMembers)
        .where(and(eq(tripMembers.tripId, trip.id), eq(tripMembers.userId, uid)))
        .get()
      if (!existing) {
        tx.insert(tripMembers)
          .values({
            tripId: trip.id,
            userId: uid,
            role,
            joinedAt: now(),
            lastOpenedAt: now(),
          })
          .run()
      } else {
        tx.update(tripMembers)
          .set({
            role: rank[existing.role] >= rank[role] ? existing.role : role,
            lastOpenedAt: now(),
          })
          .where(and(eq(tripMembers.tripId, trip.id), eq(tripMembers.userId, uid)))
          .run()
      }
    })
    return c.json({ tripId: trip.id })
  })

  routes.get("/trips/:id/ws-token", async (c) => {
    const { trip, member: membership } = member(c.req.param("id"), c.get("identity"))
    return c.json({ token: await sessions.wsToken(c.get("identity"), trip.id, membership.role) })
  })
  return routes
}
