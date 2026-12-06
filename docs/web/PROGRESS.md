# Route Atlas · Web 端开发进度

按 [PLAN.md](./PLAN.md) §11 的里程碑顺序推进。每个里程碑完成后追加一段：完成了什么、与方案的偏离及原因、遗留问题。

---

## M0 · 工程基线（2026-12-06）

**完成**

- `git init`（默认分支 `main`）。在原有 `.gitignore` 基础上补充 `*.tsbuildinfo`、`*.log`、`coverage/`、`.chrome-tmp/`、`.vite/`；没有动 `.env`。首次提交前确认 `git status` 里没有 `.env`。
- npm workspaces：`packages/core`、`apps/server`、`apps/web`；根目录 `tsconfig.base.json`（strict）、`biome.json`、`vitest.config.ts`（projects 模式，三个包各有自己的配置）。
- 根脚本：`dev`（concurrently 同时起 server 8787 与 web 5173）、`build`、`typecheck`、`lint`、`test`、`check`、`e2e`、`db:generate` / `db:migrate`（后两个在 M4 落地）。
- `apps/server`：Hono + `@hono/node-server`，`GET /api/health` → `{ ok: true, version }`，有一条单元测试。`src/env.ts` 读取根目录 `.env`，**已存在的进程环境变量优先**，端到端测试借此用 `GEO_PROVIDER=mock` 等值盖过 `.env` 里的真实配置。
- `apps/web`：Vite 8 + React 19 + Tailwind v4，开发代理 `/api` 与 `/collab`（WebSocket）到 8787；占位首页显示产品名（文案已放进 `locales/zh-CN.ts` / `en.ts`）。
- Vitest 在三个包都能跑；Playwright 冒烟用例：首页显示产品名、开发代理能转发 `/api/health`。
- `AGENTS.md`、`.env.example`（PLAN.md §14，只有占位值）。

**验证**：`npm run dev` 后 `http://localhost:5173` 返回占位首页，`/api/health` 经代理返回 `{"ok":true,"version":"0.1.0"}`；`npm run check`、`npm run e2e` 通过。

**偏离与决定**

- **TypeScript 7.0.2 可用**（原生版 `tsc`），三个包类型检查通过，无需降级。
- **Biome 2.6** 把 `linter.rules.recommended` 标为弃用，已用 `biome migrate` 改成 `"preset": "recommended"`；Biome 2.6 会格式化 Markdown，配置里排除了 `docs/` 与 `*.md`（方案和调研文档保持原样）。
- **`@route-atlas/core` 以源码形式导出**（`exports` 指向 `src/*.ts`），web（Vite）与 server（tsx）直接消费，不需要先构建；`npm run build` 里 core 这一步只做类型检查，server 的生产构建用 esbuild 把 core 打包进 `dist/index.js`（`apps/server/build.mjs`）。
- **web 的生产构建经 `apps/web/scripts/build.mjs`**：根目录 `.env` 里的 `NODE_ENV=development` 会被 Vite 读到，直接 `vite build` 会打出开发版 React（426 KB）；包装脚本先把进程环境设为 production，产物降到 219 KB（gzip 69 KB）。没有改 `.env`。
- **端到端测试用独立端口**（server 8788、web 5174，`reuseExistingServer: false`），避免误用正在运行、连着真实密钥的开发服务；测试数据库为 `apps/server/data/e2e.db`（已被忽略）。
- **Playwright 浏览器**：官方 CDN 在本机约 15 KB/s，改用 npmmirror 镜像下载（`PLAYWRIGHT_DOWNLOAD_HOST=https://registry.npmmirror.com/-/binary/playwright npx playwright install chromium`）。只影响本机安装，不影响代码。
- 本机没有 Docker，M10 的 `docker compose up` 验收届时只能写好配置、无法在本机实测（届时在 M10 记录）。

**遗留**：无。
