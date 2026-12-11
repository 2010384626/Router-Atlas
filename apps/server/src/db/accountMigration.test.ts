import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import BetterSqlite3 from "better-sqlite3"
import { drizzle } from "drizzle-orm/better-sqlite3"
import { migrate } from "drizzle-orm/better-sqlite3/migrator"
import { expect, it } from "vitest"
import journal from "../../drizzle/meta/_journal.json"
import { SERVER_DIRECTORY } from "../paths"
import { createDatabase } from "./client"

it("upgrades an existing M11 SQLite file in place with foreign keys, document bytes and guest identities intact", () => {
  const dir = mkdtempSync(join(tmpdir(), "route-atlas-legacy-"))
  const file = join(dir, "legacy.sqlite")
  try {
    // Install exactly the previously shipped migration and its Drizzle journal entry.
    const legacy = new BetterSqlite3(file)
    try {
      const [first] = journal.entries
      mkdirSync(join(dir, "meta"))
      writeFileSync(
        join(dir, "meta/_journal.json"),
        JSON.stringify({ ...journal, entries: [first] }),
      )
      copyFileSync(
        join(SERVER_DIRECTORY, "drizzle", `${first.tag}.sql`),
        join(dir, `${first.tag}.sql`),
      )
      migrate(drizzle(legacy), { migrationsFolder: dir })
      legacy.exec(`INSERT INTO users VALUES ('u','Original nickname',3,NULL,100,101), ('v','Another guest',2,NULL,1,1);
        INSERT INTO trips VALUES ('t','u','Saved route','Region',30,104,'edit','view',1,0,100,101,NULL);
        INSERT INTO trip_members VALUES ('t','u','owner',100,101), ('t','v','viewer',101,102);
        INSERT INTO trip_docs VALUES ('t',X'0000',101);
        INSERT INTO identity_transfers VALUES ('legacy-ticket','u',9999999999999,NULL);`)
    } finally {
      legacy.close()
    }
    for (let launch = 0; launch < 2; launch++) {
      const db = createDatabase(file)
      try {
        expect(db.sqlite.pragma("foreign_key_check")).toEqual([])
        expect(db.sqlite.prepare("SELECT * FROM users ORDER BY id").all()).toEqual([
          {
            id: "u",
            nickname: "Original nickname",
            color: 3,
            email: null,
            created_at: 100,
            last_seen_at: 101,
            username: null,
            password_hash: null,
            is_guest: 1,
          },
          {
            id: "v",
            nickname: "Another guest",
            color: 2,
            email: null,
            created_at: 1,
            last_seen_at: 1,
            username: null,
            password_hash: null,
            is_guest: 1,
          },
        ])
        expect(
          db.sqlite.prepare("SELECT owner_id, edit_token, view_token FROM trips").get(),
        ).toEqual({ owner_id: "u", edit_token: "edit", view_token: "view" })
        expect(
          db.sqlite.prepare("SELECT user_id, role FROM trip_members ORDER BY user_id").all(),
        ).toEqual([
          { user_id: "u", role: "owner" },
          { user_id: "v", role: "viewer" },
        ])
        expect(db.sqlite.prepare("SELECT state FROM trip_docs").pluck().get()).toEqual(
          Buffer.from([0, 0]),
        )
        expect(db.sqlite.prepare("SELECT user_id FROM identity_transfers").pluck().get()).toBe("u")
      } finally {
        db.close()
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
