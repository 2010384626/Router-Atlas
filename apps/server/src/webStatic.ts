import { realpath, stat } from "node:fs/promises"
import { isAbsolute, relative, resolve, sep } from "node:path"
import { serveStatic } from "@hono/node-server/serve-static"
import type { MiddlewareHandler } from "hono"
import type { AppEnv } from "./auth/types"

const RESERVED_PATH = /^\/(?:api|collab)(?:\/|$)/i
const ASSET_PATH = /^\/assets(?:\/|$)/i
const HASHED_ASSET = /^assets\/[^/]+-[\w-]{8,}\.[\w.]+$/

type FileResult = { kind: "file"; path: string } | { kind: "missing" | "blocked" }

function publicPath(raw: string): string | null {
  // Decode exactly once, rejecting encoded separators, double escapes, Windows ADS,
  // hidden files and ambiguous trailing dots/spaces before any filesystem lookup.
  if (/%(?:2f|5c)/i.test(raw)) return null
  let path: string
  try {
    path = decodeURIComponent(raw)
  } catch {
    return null
  }
  if (
    !path.startsWith("/") ||
    /[\\%:?*"<>|]/.test(path) ||
    [...path].some(
      (character) => character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127,
    ) ||
    path.includes("//")
  ) {
    return null
  }
  if (path.split("/").some((part) => part.startsWith(".") || /[. ]$/.test(part))) return null
  return path
}

function inside(root: string, target: string): boolean {
  const path = relative(root, target)
  return path !== ".." && !path.startsWith(`..${sep}`) && !isAbsolute(path)
}

async function resolveFile(root: string, pathname: string): Promise<FileResult> {
  const candidate = resolve(root, `.${pathname}`)
  if (!inside(root, candidate)) return { kind: "blocked" }
  try {
    const [realRoot, realFile] = await Promise.all([realpath(root), realpath(candidate)])
    if (
      !inside(realRoot, realFile) ||
      relative(realRoot, realFile)
        .split(sep)
        .some((part) => part.startsWith("."))
    ) {
      return { kind: "blocked" }
    }
    const metadata = await stat(realFile)
    if (metadata.isFile()) return { kind: "file", path: realFile }
    return { kind: metadata.isDirectory() ? "missing" : "blocked" }
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code
    if (code === "ENOENT" || code === "ENOTDIR") return { kind: "missing" }
    throw error
  }
}

/** The public build is immutable deployment input, never a writable upload/data directory. */
export function createWebStatic(directory: string): MiddlewareHandler<AppEnv> {
  const root = resolve(directory)
  return async (c, next) => {
    if (c.req.method !== "GET" && c.req.method !== "HEAD") return next()
    const path = publicPath(new URL(c.req.url).pathname)
    if (path === null || RESERVED_PATH.test(path)) return next()

    let file = await resolveFile(root, path)
    let servedPath = path.slice(1)
    if (file.kind === "blocked") return next()
    if (file.kind === "missing") {
      // Missing files must stay 404 (not a 200 HTML response consumed as JS/CSS).
      // File-like routes and the whole Vite assets namespace are never SPA routes.
      if (ASSET_PATH.test(path) || path.includes(".")) return next()
      file = await resolveFile(root, "/index.html")
      servedPath = "index.html"
    }
    if (file.kind !== "file") return next()
    // Set headers BEFORE the adapter creates its Response; onFound runs afterwards.
    c.header("X-Content-Type-Options", "nosniff")
    c.header(
      "Cache-Control",
      !/\.html?$/i.test(servedPath) && HASHED_ASSET.test(servedPath)
        ? "public, max-age=31536000, immutable"
        : "no-cache",
    )
    return serveStatic<AppEnv>({ path: file.path })(c, next)
  }
}
