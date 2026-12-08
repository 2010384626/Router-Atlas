// SQLite online backup. No application secrets or network access are required.
import { randomBytes } from "node:crypto"
import {
  chmodSync,
  closeSync,
  existsSync,
  fsyncSync,
  linkSync,
  lstatSync,
  mkdirSync,
  openSync,
  readdirSync,
  rmSync,
  statSync,
} from "node:fs"
import { basename, dirname, resolve } from "node:path"
import { setTimeout as delay } from "node:timers/promises"
import { fileURLToPath } from "node:url"
import Database from "better-sqlite3"

const DAY = 86_400_000
const RETENTION_DAYS = 14
// The suffix-free format is accepted only for early deployment compatibility.
const NAME = /^route-atlas-(\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}Z)(?:-\d+-[0-9a-f]{12})?\.db$/
const PARTIAL = /^route-atlas-\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}Z-\d+-[0-9a-f]{12}\.partial\.db$/

function databasePath(value) {
  if (!value || value.includes(":memory:")) throw new Error("file_required")
  if (value.startsWith("file://")) return fileURLToPath(value)
  return resolve(value.startsWith("file:") ? value.slice(5) : value)
}
function directory() {
  const path = resolve(process.env.BACKUP_DIRECTORY || "/var/backups/route-atlas")
  mkdirSync(path, { recursive: true, mode: 0o700 })
  chmodSync(path, 0o700)
  return path
}
function stamp(date = new Date()) {
  return date
    .toISOString()
    .replace(/:/g, "-")
    .replace(/\.\d{3}Z$/, "Z")
}
function files(path, pattern = NAME) {
  return readdirSync(path, { withFileTypes: true })
    .filter((item) => item.isFile() && pattern.test(item.name))
    .map((item) => resolve(path, item.name))
    .sort()
}
function dateOf(file) {
  const match = NAME.exec(basename(file))
  if (!match) return null
  const value = new Date(match[1].replace(/T(\d{2})-(\d{2})-(\d{2})Z$/, "T$1:$2:$3Z"))
  return Number.isNaN(value.valueOf()) || stamp(value) !== match[1] ? null : value
}
function check(file) {
  const db = new Database(file, { readonly: true, fileMustExist: true, timeout: 5000 })
  try {
    if (db.pragma("quick_check", { simple: true }) !== "ok") throw new Error("invalid_backup")
  } finally {
    db.close()
  }
}
function flush(file) {
  const fd = openSync(file, "r+")
  try {
    fsyncSync(fd)
  } finally {
    closeSync(fd)
  }
}
function prune(path, now = new Date()) {
  const cutoff = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() - RETENTION_DAYS + 1,
  )
  let removed = 0
  for (const file of files(path)) {
    const date = dateOf(file)
    if (date && date.valueOf() < cutoff) {
      rmSync(file)
      removed++
    }
  }
  for (const file of files(path, PARTIAL)) {
    if (statSync(file).mtimeMs < now.valueOf() - DAY) rmSync(file)
  }
  return removed
}
async function snapshot(source, destination) {
  // Exclusive temporary file, then an atomic no-replace hard link on the same FS.
  const temporary = `${destination.slice(0, -3)}.partial.db`
  const fd = openSync(temporary, "wx", 0o600)
  closeSync(fd)
  try {
    const db = new Database(source, { readonly: true, fileMustExist: true, timeout: 5000 })
    try {
      await db.backup(temporary)
    } finally {
      db.close()
    }
    // Produce one self-contained file, not a snapshot requiring WAL sidecars.
    const completed = new Database(temporary, { fileMustExist: true })
    try {
      if (completed.pragma("quick_check", { simple: true }) !== "ok")
        throw new Error("invalid_backup")
      completed.pragma("journal_mode = DELETE")
    } finally {
      completed.close()
    }
    flush(temporary)
    linkSync(temporary, destination)
  } finally {
    for (const suffix of ["", "-wal", "-shm", "-journal"])
      rmSync(`${temporary}${suffix}`, { force: true })
  }
}
async function backup(skipToday = false) {
  const path = directory()
  if (skipToday) {
    const today = new Date().toISOString().slice(0, 10)
    for (const file of files(path).reverse()) {
      if (!basename(file).startsWith(`route-atlas-${today}T`)) continue
      try {
        check(file)
        prune(path)
        return
      } catch {
        /* A corrupt snapshot must not suppress today's backup. */
      }
    }
  }
  const source = databasePath(
    process.env.DATABASE_URL || "file:/var/lib/route-atlas/route-atlas.db",
  )
  const file = resolve(
    path,
    `route-atlas-${stamp()}-${process.pid}-${randomBytes(6).toString("hex")}.db`,
  )
  await snapshot(source, file)
  console.log(`[backup] created ${basename(file)}; pruned ${prune(path)}`)
}
function health() {
  const file = files(directory()).at(-1)
  if (!file || !dateOf(file)) throw new Error("missing_backup")
  const age = Date.now() - dateOf(file).valueOf()
  if (age < -60_000 || age > 36 * 60 * 60 * 1000) throw new Error("stale_backup")
  check(file)
}
async function restore(name, target) {
  // Restore only into a NEW file/volume. Never replace a live database or remove
  // its WAL. Switching the Compose data volume is explicit and reversible.
  const path = directory()
  const source = resolve(path, name || "")
  if (dirname(source) !== path || !NAME.test(basename(source)) || !lstatSync(source).isFile()) {
    throw new Error("invalid_source")
  }
  const destination = databasePath(target)
  if (["", "-wal", "-shm", "-journal"].some((suffix) => existsSync(`${destination}${suffix}`))) {
    throw new Error("destination_exists")
  }
  mkdirSync(dirname(destination), { recursive: true, mode: 0o700 })
  check(source)
  await snapshot(source, destination)
  console.log("[backup] restored into a new database; original data unchanged")
}
async function daemon() {
  const hour = Number(process.env.BACKUP_HOUR_UTC ?? "19")
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) throw new Error("invalid_hour")
  const stop = new AbortController()
  const shutdown = () => stop.abort()
  process.once("SIGTERM", shutdown)
  process.once("SIGINT", shutdown)
  try {
    await backup(true)
    while (!stop.signal.aborted) {
      const now = new Date()
      const next = new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), hour),
      )
      if (next <= now) next.setUTCDate(next.getUTCDate() + 1)
      try {
        await delay(next.valueOf() - now.valueOf(), undefined, { signal: stop.signal })
      } catch {
        if (stop.signal.aborted) break
        throw new Error("timer_failed")
      }
      if (!stop.signal.aborted) await backup(true)
    }
  } finally {
    process.off("SIGTERM", shutdown)
    process.off("SIGINT", shutdown)
  }
}
const [command = "once", ...args] = process.argv.slice(2)
try {
  if (command === "once") await backup()
  else if (command === "daemon") await daemon()
  else if (command === "prune") console.log(`[backup] pruned ${prune(directory())}`)
  else if (command === "health") health()
  else if (command === "restore") await restore(args[0], args[1])
  else throw new Error("unknown_command")
} catch {
  // Driver and filesystem exceptions may contain private paths/configuration.
  console.error("[backup] operation failed; check database, destination and permissions")
  process.exitCode = 1
}
