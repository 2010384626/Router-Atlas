import { defineConfig, devices } from "@playwright/test"

/**
 * 端到端测试一律使用 mock 地图与 mock 地理服务，不访问外网（PLAN.md §12）。
 * 使用独立端口（server 8788、web 5174），避免复用正在运行、可能连着真实密钥的开发服务。
 * 进程环境里的变量优先于根目录 .env，所以这里设置的值会盖过 .env。
 */
const SERVER_PORT = 8788
const WEB_PORT = 5174

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  // Cold Vite transforms plus six visual pages overload ten concurrent Chromium workers.
  workers: 4,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${WEB_PORT}`,
    locale: "zh-CN",
    colorScheme: "light",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      testIgnore: /m8-(mobile|performance)\.spec\.ts/,
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile-chromium",
      testMatch: /m8-(mobile|smoke)\.spec\.ts/,
      use: { ...devices["iPhone 13"], browserName: "chromium", deviceScaleFactor: 1 },
    },
    {
      name: "english-chromium",
      testMatch: /m8-smoke\.spec\.ts/,
      use: { ...devices["Desktop Chrome"], locale: "en-US" },
    },
  ],
  webServer: [
    {
      command: "npm run dev:e2e",
      cwd: "../server",
      url: `http://localhost:${SERVER_PORT}/api/health`,
      reuseExistingServer: false,
      timeout: 60_000,
      env: {
        NODE_ENV: "test",
        SESSION_SECRET: "route-atlas-e2e-session-secret-at-least-32-characters",
        PORT: String(SERVER_PORT),
        GEO_PROVIDER: "mock",
        // No upstream network in E2E; exercise the same scheduler without wall-clock QPS waits.
        GEO_ROUTE_QPS: "1000",
        DATABASE_URL: "file:./data/e2e.db",
        PUBLIC_ORIGIN: `http://localhost:${WEB_PORT}`,
      },
    },
    {
      // --bypass-lock：Vite 8 默认拒绝为同一个项目再起一个 dev 进程（命令锁），
      // 而端到端测试本来就要在开发服务器开着时用独立端口另起一个。
      command: `npx vite --port ${WEB_PORT} --strictPort --bypass-lock`,
      url: `http://localhost:${WEB_PORT}`,
      reuseExistingServer: false,
      timeout: 60_000,
      env: {
        VITE_MAP_PROVIDER: "mock",
        // Navigation links must never include a real browser Key in test URLs or traces.
        VITE_TENCENT_MAP_KEY: "",
        RA_API_ORIGIN: `http://localhost:${SERVER_PORT}`,
      },
    },
  ],
})
