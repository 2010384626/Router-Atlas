import { defineConfig } from "@playwright/test"
import base from "./playwright.config"

const servers = Array.isArray(base.webServer) ? base.webServer : []
const backend = servers[0]
const frontend = servers[1]
if (!backend || !frontend) throw new Error("Missing isolated test servers")
export default defineConfig({
  ...base,
  workers: 1,
  projects: [
    {
      name: "production-performance",
      testMatch: /m8-performance\.spec\.ts/,
      testIgnore: [],
      use: { browserName: "chromium" },
    },
  ],
  webServer: [
    backend,
    {
      ...frontend,
      command: "node scripts/serve-performance.mjs",
      timeout: 120_000,
      env: {
        ...frontend.env,
        NODE_ENV: "production",
      },
    },
  ],
})
