// Real production React/rendering, isolated mock services. Test mode only exposes read-only __raMap.
process.env.NODE_ENV = "production"
const { build, preview } = await import("vite")
const options = { mode: "test", build: { outDir: "dist-performance" } }
await build(options)
await preview({ ...options, preview: { host: "127.0.0.1", port: 5174, strictPort: true } })
