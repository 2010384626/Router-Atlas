// 生产构建：把 server 源码与 @route-atlas/core（TypeScript 源码）打包成 dist/index.js。
// 第三方依赖保持 external，由生产环境的 node_modules 提供。
import { readFileSync } from "node:fs"
import { build } from "esbuild"

const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"))
const external = Object.keys(pkg.dependencies ?? {}).filter(
  (name) => !name.startsWith("@route-atlas/"),
)

await build({
  entryPoints: ["src/index.ts"],
  outfile: "dist/index.js",
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node22",
  sourcemap: true,
  external,
  banner: {
    js: "import { createRequire as __raCreateRequire } from 'node:module'; const require = __raCreateRequire(import.meta.url);",
  },
  logLevel: "info",
})
