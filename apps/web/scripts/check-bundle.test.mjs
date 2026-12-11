import assert from "node:assert/strict"
import { test } from "node:test"
import { assertLazyBoundaries, HOME_JS_BUDGET, staticJavaScriptFiles } from "./check-bundle.mjs"

test("the budget is 200 decimal KB, not a rounded entry-chunk estimate", () => {
  assert.equal(HOME_JS_BUDGET, 200_000)
})

test("walks static imports recursively, handles shared cycles, and ignores dynamic imports/CSS", () => {
  const manifest = {
    "index.html": { file: "entry.js", imports: ["shared", "other"], dynamicImports: ["trip"] },
    shared: { file: "shared.js", imports: ["other", "style"] },
    other: { file: "other.js", imports: ["shared"] },
    style: { file: "style.css" },
    trip: { file: "trip.js" },
  }
  assert.deepEqual(staticJavaScriptFiles(manifest), ["entry.js", "other.js", "shared.js"])
  assert.deepEqual(staticJavaScriptFiles(manifest, ["index.html", "trip"]), [
    "entry.js",
    "other.js",
    "shared.js",
    "trip.js",
  ])
})

test("fails rather than undercounting an invalid manifest", () => {
  assert.throws(
    () => staticJavaScriptFiles({ "index.html": { file: "entry.js", imports: ["missing"] } }),
    /Missing manifest import/,
  )
})

test("guards lazy auth/editor/map chunks and excludes the development kit from production", () => {
  const manifest = {
    "index.html": { file: "entry.js" },
    "src/features/auth/AuthPage.tsx": { file: "auth.js", isDynamicEntry: true },
    "src/app/routes/trip.tsx": { file: "trip.js", isDynamicEntry: true },
    "src/features/map/adapters/tencent.ts": { file: "tencent.js", isDynamicEntry: true },
    "src/features/map/adapters/mock.ts": { file: "mock.js", isDynamicEntry: true },
  }
  assert.doesNotThrow(() => assertLazyBoundaries(manifest))
  assert.throws(
    () =>
      assertLazyBoundaries({
        ...manifest,
        "index.html": { file: "entry.js", imports: ["src/app/routes/trip.tsx"] },
      }),
    /Required lazy boundary/,
  )
  assert.throws(
    () =>
      assertLazyBoundaries({ ...manifest, "src/app/routes/dev-kit.tsx": { file: "dev-kit.js" } }),
    /development kit/,
  )
})
