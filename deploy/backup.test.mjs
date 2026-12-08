import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterEach, beforeEach, test } from "node:test"
import { fileURLToPath, pathToFileURL } from "node:url"
import Database from "better-sqlite3"

const script = fileURLToPath(new URL("./backup.mjs", import.meta.url))
let directory
let source
let backups
let db
beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), "route-atlas-backup-"))
  source = join(directory, "live.db")
  backups = join(directory, "snapshots")
  db = new Database(source)
  db.pragma("journal_mode = WAL")
  db.pragma("wal_autocheckpoint = 0")
  db.exec("CREATE TABLE records (id INTEGER PRIMARY KEY, value TEXT)")
  db.prepare("INSERT INTO records VALUES (?, ?)").run(1, "committed-in-wal")
})
afterEach(() => {
  db.close()
  rmSync(directory, { recursive: true, force: true })
})
function run(args, extra = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [script, ...args], {
      env: {
        ...process.env,
        DATABASE_URL: pathToFileURL(source).href,
        BACKUP_DIRECTORY: backups,
        ...extra,
      },
      stdio: ["ignore", "pipe", "pipe"],
    })
    let output = ""
    child.stdout.on("data", (part) => {
      output += part
    })
    child.stderr.on("data", (part) => {
      output += part
    })
    const timer = setTimeout(() => {
      child.kill()
      reject(new Error("Backup command timeout"))
    }, 15_000)
    child.on("error", reject)
    child.once("close", (code) => {
      clearTimeout(timer)
      resolve({ code, output })
    })
  })
}
function snapshots() {
  return readdirSync(backups).filter((name) => /^route-atlas-.*\.db$/.test(name))
}
function read(file) {
  const copy = new Database(file, { readonly: true })
  try {
    assert.equal(copy.pragma("quick_check", { simple: true }), "ok")
    return copy.prepare("SELECT * FROM records ORDER BY id").all()
  } finally {
    copy.close()
  }
}
test("online WAL backup includes committed data while the writer stays open", async () => {
  assert.ok(existsSync(`${source}-wal`))
  assert.equal((await run(["once"])).code, 0)
  const [name] = snapshots()
  assert.deepEqual(read(join(backups, name)), [{ id: 1, value: "committed-in-wal" }])
  assert.equal((await run(["health"])).code, 0)
  db.prepare("INSERT INTO records VALUES (?, ?)").run(2, "writer-still-usable")
  assert.equal(read(source).length, 2)
})
test("concurrent snapshots do not overwrite each other and contain complete transactions", async () => {
  const insert = db.prepare("INSERT INTO records(value) VALUES (?)")
  const pair = db.transaction(() => {
    insert.run("pair-a")
    insert.run("pair-b")
  })
  const timer = setInterval(pair, 5)
  try {
    const result = await Promise.all([run(["once"]), run(["once"])])
    assert.ok(result.every((item) => item.code === 0))
  } finally {
    clearInterval(timer)
  }
  const names = snapshots()
  assert.equal(names.length, 2)
  for (const name of names) assert.equal((read(join(backups, name)).length - 1) % 2, 0)
  assert.ok(!readdirSync(backups).some((name) => name.includes("partial")))
})
test("retains exactly 14 UTC calendar dates and never removes unrelated files", async () => {
  assert.equal((await run(["once"])).code, 0)
  const names = []
  const now = new Date()
  for (let offset = 0; offset < 20; offset++) {
    const date = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - offset),
    )
    const stamp = date.toISOString().replace(/:/g, "-").replace(".000Z", "")
    const name = `route-atlas-${stamp}Z-123-abcdefabcdef.db`
    names.push(name)
    writeFileSync(join(backups, name), "fixture")
  }
  writeFileSync(join(backups, "other.db"), "keep")
  writeFileSync(join(backups, "route-atlas-2026-99-99T00-00-00Z.db"), "keep")
  const result = await run(["prune"])
  assert.equal(result.code, 0)
  assert.match(result.output, /pruned 6/)
  names.forEach((name, index) => {
    assert.equal(existsSync(join(backups, name)), index < 14)
  })
  assert.ok(existsSync(join(backups, "other.db")))
  assert.ok(existsSync(join(backups, "route-atlas-2026-99-99T00-00-00Z.db")))
})
test("restore creates a new database and preserves original database plus WAL", async () => {
  assert.equal((await run(["once"])).code, 0)
  const [name] = snapshots()
  db.prepare("INSERT INTO records VALUES (?, ?)").run(2, "newer-live-state")
  const destination = join(directory, "restored.db")
  assert.equal((await run(["restore", name, destination])).code, 0)
  assert.equal(read(destination).length, 1)
  assert.equal(read(source).length, 2)
  assert.equal((await run(["restore", name, source])).code, 1)
  assert.equal(read(source).length, 2)
  assert.equal((await run(["restore", name, destination])).code, 1)
})
test("restore rejects traversal, corrupt backups and a destination with WAL sidecars", async () => {
  assert.equal((await run(["once"])).code, 0)
  const [name] = snapshots()
  const destination = join(directory, "restored.db")
  writeFileSync(`${destination}-wal`, "do not discard")
  assert.equal((await run(["restore", name, destination])).code, 1)
  assert.equal(readFileSync(`${destination}-wal`, "utf8"), "do not discard")
  assert.equal((await run(["restore", `../${name}`, join(directory, "else.db")])).code, 1)
  writeFileSync(join(backups, name), "corrupt")
  assert.equal((await run(["restore", name, join(directory, "else.db")])).code, 1)
  assert.ok(!existsSync(join(directory, "else.db")))
})
test("failed backups preserve existing files and do not log raw configuration", async () => {
  assert.equal((await run(["once"])).code, 0)
  const [name] = snapshots()
  const result = await run(["once"], { DATABASE_URL: join(directory, "secret-fixture-missing.db") })
  assert.equal(result.code, 1)
  assert.ok(!result.output.includes("secret-fixture"))
  assert.ok(existsSync(join(backups, name)))
  assert.equal(snapshots().length, 1)
})
test("invalid scheduler hours fail rather than silently changing the schedule", async () => {
  for (const hour of ["-1", "24", "19oops", "0.5"]) {
    assert.equal((await run(["daemon"], { BACKUP_HOUR_UTC: hour })).code, 1)
  }
})
