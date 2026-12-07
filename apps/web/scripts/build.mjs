// 根目录 .env 里有 NODE_ENV=development（给服务端用）。Vite 会读取 envDir 下 .env 里的 NODE_ENV，
// 直接运行 vite build 会因此产出开发版的 React。这里在调用 Vite 之前把进程环境设为 production
// （进程环境优先于 .env），保证生产构建。
process.env.NODE_ENV = "production"

const { build } = await import("vite")
await build()

// Fail the build if the entire static home dependency graph exceeds the M8 budget.
const { checkHomeBundle } = await import("./check-bundle.mjs")
await checkHomeBundle()
