import { blob, index, integer, primaryKey, real, sqliteTable, text } from "drizzle-orm/sqlite-core"

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  username: text("username").unique(),
  passwordHash: text("password_hash"),
  isGuest: integer("is_guest", { mode: "boolean" }).notNull().default(true),
  nickname: text("nickname").notNull(),
  color: integer("color").notNull(),
  email: text("email").unique(),
  createdAt: integer("created_at").notNull(),
  lastSeenAt: integer("last_seen_at").notNull(),
})

export const trips = sqliteTable("trips", {
  id: text("id").primaryKey(),
  ownerId: text("owner_id")
    .notNull()
    .references(() => users.id),
  title: text("title").notNull(),
  regionName: text("region_name").notNull(),
  regionLat: real("region_lat").notNull(),
  regionLng: real("region_lng").notNull(),
  editToken: text("edit_token").notNull().unique(),
  viewToken: text("view_token").notNull().unique(),
  dayCount: integer("day_count").notNull().default(1),
  stopCount: integer("stop_count").notNull().default(0),
  createdAt: integer("created_at").notNull(),
  updatedAt: integer("updated_at").notNull(),
  deletedAt: integer("deleted_at"),
})

export const tripMembers = sqliteTable(
  "trip_members",
  {
    tripId: text("trip_id")
      .notNull()
      .references(() => trips.id),
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    role: text("role", { enum: ["owner", "editor", "viewer"] }).notNull(),
    joinedAt: integer("joined_at").notNull(),
    lastOpenedAt: integer("last_opened_at").notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.tripId, table.userId] }),
    index("trip_members_user_opened_idx").on(table.userId, table.lastOpenedAt),
  ],
)

export const tripDocs = sqliteTable("trip_docs", {
  tripId: text("trip_id")
    .primaryKey()
    .references(() => trips.id),
  state: blob("state", { mode: "buffer" }).notNull(),
  updatedAt: integer("updated_at").notNull(),
})

export const geoCache = sqliteTable("geo_cache", {
  key: text("key").primaryKey(),
  payload: text("payload").notNull(),
  expiresAt: integer("expires_at").notNull(),
})

export const legCache = sqliteTable("leg_cache", {
  key: text("key").primaryKey(),
  distanceM: integer("distance_m").notNull(),
  durationS: integer("duration_s").notNull(),
  expiresAt: integer("expires_at").notNull(),
})

export const apiUsage = sqliteTable(
  "api_usage",
  {
    day: text("day").notNull(),
    service: text("service").notNull(),
    count: integer("count").notNull(),
  },
  (table) => [primaryKey({ columns: [table.day, table.service] })],
)

export const identityTransfers = sqliteTable("identity_transfers", {
  token: text("token").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  expiresAt: integer("expires_at").notNull(),
  usedAt: integer("used_at"),
})
