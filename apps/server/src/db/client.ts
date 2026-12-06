import { mkdirSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import Database from "better-sqlite3"
import { type BetterSQLite3Database, drizzle } from "drizzle-orm/better-sqlite3"
import { migrate } from "drizzle-orm/better-sqlite3/migrator"
import { SERVER_DIRECTORY } from "../paths"
import * as schema from "./schema"

export interface ServerDatabase {
  db: BetterSQLite3Database<typeof schema>
  sqlite: Database.Database
  close(): void
}

/** Relative file: paths follow the server workspace, independent of the launch directory. */
export function databasePath(url: string): string {
  if (url === ":memory:" || url === "file::memory:") return ":memory:"
  if (url.startsWith("file://")) return fileURLToPath(url)
  return resolve(SERVER_DIRECTORY, url.replace(/^file:/, ""))
}

export function createDatabase(url: string): ServerDatabase {
  const path = databasePath(url)
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true })
  const sqlite = new Database(path)
  try {
    sqlite.pragma("foreign_keys = ON")
    sqlite.pragma("journal_mode = WAL")
    const db = drizzle(sqlite, { schema })
    migrate(db, { migrationsFolder: resolve(SERVER_DIRECTORY, "drizzle") })
    return { db, sqlite, close: () => sqlite.close() }
  } catch (error) {
    sqlite.close()
    throw error
  }
}
