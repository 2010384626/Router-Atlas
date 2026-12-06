import {
  CreateTripBodySchema,
  createTripDoc,
  LIMITS,
  PatchTripBodySchema,
  type TripRole,
  toSnapshot,
  updateMeta,
} from "@route-atlas/core"
import { and, desc, eq, isNull, or } from "drizzle-orm"
import { Hono } from "hono"
import { nanoid } from "nanoid"
import * as Y from "yjs"
import type { SessionManager } from "../auth/session"
import type { AppEnv } from "../auth/types"
import type { ServerDatabase } from "../db/client"
import { tripDocs, tripMembers, trips } from "../db/schema"
import type { ServerEnv } from "../env"
import { ApiError, notFound } from "../lib/errors"
import { readJson } from "../lib/validation"

interface TripDependencies {
  database: ServerDatabase
  env: ServerEnv
  sessions: SessionManager
  now: () => number
}

const rank: Record<TripRole, number> = { viewer: 0, editor: 1, owner: 2 }

export function createTripRoutes({ database: { db }, env, sessions, now }: TripDependencies) {
  const routes = new Hono<AppEnv>()
  function member(tripId: string, uid: string, ownerOnly = false) {
    const found = db
      .select({ trip: trips, member: tripMembers })
      .from(trips)
      .innerJoin(tripMembers, and(eq(tripMembers.tripId, trips.id), eq(tripMembers.userId, uid)))
      .where(and(eq(trips.id, tripId), isNull(trips.deletedAt)))
      .get()
    if (!found) throw notFound()
    if (ownerOnly && found.member.role !== "owner") {
      throw new ApiError(403, "FORBIDDEN", "Only the owner can perform this action")
    }
    return found
  }
  function document(tripId: string) {
    const stored = db.select().from(tripDocs).where(eq(tripDocs.tripId, tripId)).get()
    if (!stored) throw notFound()
    return stored
  }
  function inviteUrls(trip: typeof trips.$inferSelect) {
    return {
      editUrl: `${env.PUBLIC_ORIGIN}/join/${trip.editToken}`,
      viewUrl: `${env.PUBLIC_ORIGIN}/join/${trip.viewToken}`,
    }
  }
  function insertTrip(uid: string, doc: Y.Doc) {
    const snapshot = toSnapshot(doc)
    const state = Buffer.from(Y.encodeStateAsUpdate(doc))
    if (state.byteLength > LIMITS.docBytesMax) {
      throw new ApiError(413, "PAYLOAD_TOO_LARGE", "Trip document is too large")
    }
    const id = nanoid(12)
    const timestamp = now()
    db.transaction((tx) => {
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
        .where(and(eq(tripMembers.userId, c.get("uid")), isNull(trips.deletedAt)))
        .orderBy(desc(tripMembers.lastOpenedAt), desc(trips.id))
        .all(),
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
      return c.json({ id: insertTrip(c.get("uid"), doc) }, 201)
    } finally {
      doc.destroy()
    }
  })

  routes.get("/trips/:id", (c) => {
    const { trip, member: membership } = member(c.req.param("id"), c.get("uid"))
    const stored = document(trip.id)
    db.update(tripMembers)
      .set({ lastOpenedAt: now() })
      .where(and(eq(tripMembers.tripId, trip.id), eq(tripMembers.userId, c.get("uid"))))
      .run()
    return c.json({
      id: trip.id,
      title: trip.title,
      role: membership.role,
      initialState: stored.state.toString("base64"),
      ...(membership.role === "viewer" ? {} : inviteUrls(trip)),
    })
  })

  routes.patch("/trips/:id", async (c) => {
    const { trip } = member(c.req.param("id"), c.get("uid"), true)
    const body = await readJson(c, PatchTripBodySchema)
    const doc = new Y.Doc()
    try {
      Y.applyUpdate(doc, document(trip.id).state)
      updateMeta(doc, { title: body.title })
      const timestamp = now()
      db.transaction((tx) => {
        tx.update(trips)
          .set({ title: body.title, updatedAt: timestamp })
          .where(eq(trips.id, trip.id))
          .run()
        tx.update(tripDocs)
          .set({ state: Buffer.from(Y.encodeStateAsUpdate(doc)), updatedAt: timestamp })
          .where(eq(tripDocs.tripId, trip.id))
          .run()
      })
      return c.json({ id: trip.id, title: body.title })
    } finally {
      doc.destroy()
    }
  })

  routes.delete("/trips/:id", (c) => {
    const { trip } = member(c.req.param("id"), c.get("uid"), true)
    db.update(trips).set({ deletedAt: now(), updatedAt: now() }).where(eq(trips.id, trip.id)).run()
    return c.json({ ok: true })
  })

  routes.post("/trips/:id/leave", (c) => {
    const { trip, member: membership } = member(c.req.param("id"), c.get("uid"))
    if (membership.role === "owner") throw new ApiError(403, "FORBIDDEN", "The owner cannot leave")
    db.delete(tripMembers)
      .where(and(eq(tripMembers.tripId, trip.id), eq(tripMembers.userId, c.get("uid"))))
      .run()
    return c.json({ ok: true })
  })

  routes.post("/trips/:id/duplicate", (c) => {
    const { trip } = member(c.req.param("id"), c.get("uid"))
    const doc = new Y.Doc()
    try {
      Y.applyUpdate(doc, document(trip.id).state)
      doc.getMap("meta").set("createdAt", now())
      return c.json({ id: insertTrip(c.get("uid"), doc) }, 201)
    } finally {
      doc.destroy()
    }
  })

  routes.post("/trips/:id/share/rotate", (c) => {
    const { trip } = member(c.req.param("id"), c.get("uid"), true)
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
    const uid = c.get("uid")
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
    const { trip, member: membership } = member(c.req.param("id"), c.get("uid"))
    return c.json({ token: await sessions.wsToken(c.get("uid"), trip.id, membership.role) })
  })
  return routes
}
