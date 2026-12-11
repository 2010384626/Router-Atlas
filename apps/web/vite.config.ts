import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { portalHead } from "./scripts/portal-head.ts"

/** 开发时 /api 与 /collab 代理到的服务端地址。端到端测试用独立端口（见 playwright.config.ts）。 */
const apiOrigin = process.env.RA_API_ORIGIN ?? "http://localhost:8787"

export default defineConfig({
  plugins: [react(), tailwindcss(), portalHead(process.env.PUBLIC_ORIGIN)],
  // 环境变量统一放在仓库根目录的 .env；只有 VITE_ 前缀的变量会进入前端。
  envDir: fileURLToPath(new URL("../..", import.meta.url)),
  // The budget checker follows static imports from index.html, never just the entry chunk.
  build: { manifest: true },
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      "/api": { target: apiOrigin },
      "/collab": { target: apiOrigin.replace(/^http/, "ws"), ws: true },
    },
  },
})
