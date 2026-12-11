import { readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { gzipSync } from "node:zlib"

export const HOME_JS_BUDGET = 200_000
const DEFAULT_DIST = fileURLToPath(new URL("../dist", import.meta.url))

/** Vite's manifest `imports` are keys, not paths. Count each emitted file once, including cycles. */
export function staticJavaScriptFiles(manifest, entries = ["index.html"]) {
  const seen = new Set()
  const files = new Set()
  const visit = (key) => {
    if (seen.has(key)) return
    seen.add(key)
    const chunk = manifest[key]
    if (!chunk) throw new Error(`Missing manifest import: ${key}`)
    if (/\.m?js$/.test(chunk.file)) files.add(chunk.file)
    for (const imported of chunk.imports ?? []) visit(imported)
  }
  for (const entry of entries) visit(entry)
  return [...files].sort()
}

export function assertLazyBoundaries(manifest) {
  const entryFiles = new Set(staticJavaScriptFiles(manifest))
  for (const key of [
    "src/features/auth/AuthPage.tsx",
    "src/app/routes/trip.tsx",
    "src/features/map/adapters/tencent.ts",
    "src/features/map/adapters/mock.ts",
  ]) {
    const chunk = manifest[key]
    if (!chunk?.isDynamicEntry || entryFiles.has(chunk.file)) {
      throw new Error(`Required lazy boundary is in the home entry or missing: ${key}`)
    }
  }
  if (Object.keys(manifest).some((key) => /dev-kit/.test(key))) {
    throw new Error("The development kit must not exist in a production manifest")
  }
}

export async function inspectHomeBundle(dist = DEFAULT_DIST) {
  const manifest = JSON.parse(await readFile(path.join(dist, ".vite/manifest.json"), "utf8"))
  assertLazyBoundaries(manifest)
  const measure = async (files) =>
    Promise.all(
      files.map(async (file) => {
        const resolved = path.resolve(dist, file)
        if (!resolved.startsWith(`${path.resolve(dist)}${path.sep}`)) {
          throw new Error(`Asset is outside the output directory: ${file}`)
        }
        const contents = await readFile(resolved)
        // Fixed Node/zlib level 6. Vite 8's native reporter uses a different compressor;
        // do not mix its rounded per-chunk numbers with this reproducible byte budget.
        return {
          file,
          rawBytes: contents.byteLength,
          gzipBytes: gzipSync(contents, { level: 6 }).byteLength,
        }
      }),
    )
  const files = await measure(staticJavaScriptFiles(manifest))
  const sum = (items, key) => items.reduce((total, item) => total + item[key], 0)
  return {
    budgetBytes: HOME_JS_BUDGET,
    // Empty and existing-trip accounts share this graph. Menus/forms load only on user action.
    gzipBytes: sum(files, "gzipBytes"),
    rawBytes: sum(files, "rawBytes"),
    files,
    existingTripsGzipBytes: sum(files, "gzipBytes"),
    pass: sum(files, "gzipBytes") <= HOME_JS_BUDGET,
  }
}

export async function checkHomeBundle(dist = DEFAULT_DIST, json = false) {
  const result = await inspectHomeBundle(dist)
  if (json) console.log(JSON.stringify(result, null, 2))
  else {
    for (const item of result.files) console.log(`  ${item.file}: ${item.gzipBytes} gzip bytes`)
    console.log(
      `Home JS: ${result.gzipBytes} / ${result.budgetBytes} gzip bytes (${result.pass ? "PASS" : "FAIL"})`,
    )
    console.log(
      `Existing-trip grid and lightweight previews: same ${result.existingTripsGzipBytes} gzip bytes, no automatic JS imports`,
    )
  }
  if (!result.pass) throw new Error("Home JavaScript exceeds the 200,000-byte gzip budget")
  return result
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const args = process.argv.slice(2)
  await checkHomeBundle(
    args.find((arg) => !arg.startsWith("--")) ?? DEFAULT_DIST,
    args.includes("--json"),
  )
}
