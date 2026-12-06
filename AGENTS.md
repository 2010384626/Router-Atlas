# Route Atlas · 给编码代理的说明

动手之前先完整读完这两份文件，它们同等效力，是需求与设计的唯一来源：

- [docs/web/PLAN.md](docs/web/PLAN.md)：开发方案（范围、架构、接口、里程碑）
- [docs/web/DESIGN.md](docs/web/DESIGN.md)：设计规范（令牌、组件规格、动效、文案）

进度与偏离记录在 [docs/web/PROGRESS.md](docs/web/PROGRESS.md)。根目录的调研文档只是背景材料，不是需求来源。

## 硬规则（摘自 PLAN.md §0）

1. 按里程碑顺序做（PLAN.md §11，M0 → M10）。一次只做一个里程碑；做完跑 `npm run check`，通过后 git 提交，再在 `docs/web/PROGRESS.md` 追加：完成了什么、与方案的偏离及原因、遗留问题。
2. 范围以 PLAN.md §1 为准。§1.3 列出的"不做"事项一律不做，不顺手加方案里没有的功能。
3. 库的 API 以官方文档为准。PLAN.md 里的 API 名称是意图说明；§3 的版本号是下限，不要无故降级。
4. 不依赖地图密钥也必须能开发和测试。地图与地理服务都经过适配层，默认 mock；缺密钥不是停下的理由。
5. 密钥只进环境变量。根目录的 `.env` 含真实腾讯密钥：不要覆盖它，不要把其中的值打印到日志、测试快照、文档或提交信息里；任何 SK 都不能加 `VITE_` 前缀。
6. 坐标一律 GCJ-02，字段名 `lat` / `lng`，存 6 位小数；各家接口的经纬度顺序只在各自的适配函数内部转换。
7. 界面中英双语：给用户看的文字全部放在 `apps/web/src/locales/zh-CN.ts` 与 `en.ts`，组件、hook、工具函数里不写死任何中文或英文文案。
8. 方案没覆盖的决定：选最简单、最可逆的做法，写进 PROGRESS.md，继续推进。
9. 设计还原按 DESIGN.md 的令牌和规格执行，不自创配色、字号、圆角或动效参数。

## 工程约定

- npm workspaces：`packages/core`（纯 TypeScript，无 DOM、无 Node 专有 API）、`apps/server`、`apps/web`。
- `@route-atlas/core` 直接以 TypeScript 源码导出（`exports` 指向 `src/`），不需要先构建；服务端生产构建时由 esbuild 打包进产物。
- 常用命令：`npm run dev`（server 8787 + web 5173）、`npm run check`（typecheck + biome + vitest + 文案检查）、`npm run e2e`（Playwright，自动以 mock 地图与 mock 地理服务启动 server 8788 + web 5174）。
- 端到端用例用 `data-testid` 或角色定位，不用界面文字定位。
- `.gitignore` 忽略任意层级名为 `data/` 的目录，源码与夹具不要放在叫 `data` 的目录里。
