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

---

## M1 · 设计系统与静态界面（2026-12-06）

**完成**

- **令牌**：`apps/web/src/styles/tokens.css` 按 DESIGN.md §2 定义白天 / 黑夜两套 CSS 变量；`globals.css` 映射进 Tailwind v4，并**清空了 Tailwind 自带的调色板、圆角、阴影、字号、字重**，组件只能用令牌（`bg-red-500`、`rounded-xl`、`text-sm` 之类根本不会生成）。每日颜色与协作者颜色用 `data-day="N"` / `data-peer="N"` 作用域取值（`bg-day`、`text-day-on`、`bg-peer` …）。
- **主题**：`lib/theme.ts`（zustand，`ra.theme` 持久化，未手动选择时跟随系统并监听变化，切换时 200ms 颜色过渡）；`index.html` 内联脚本在样式加载前设好 `data-theme`、`color-scheme`、`theme-color` 与 `<html lang>`，首屏不闪烁。
- **双语**：`lib/i18n.ts`（i18next，`ra.lang` 持久化，切换不刷新，同步 `<html lang>` 与标题）；`locales/zh-CN.ts` / `en.ts` 共 315 个键，DESIGN.md §7 的定稿文案全部收录；`t()` 有类型检查（键写错即 typecheck 失败）。
- **格式化**：`packages/core/src/format.ts`（距离、时长、相对时间、日期、数量、路段摘要，均以 locale 为第一个参数），83 条单元测试，在 UTC−11 到 UTC+14 下都通过。
- **文案检查**：`scripts/check-copy.mjs` 已纳入 `npm run check`：扫描组件里的中日韩文字（注释除外）、比较两个语言文件的键集合与空值、检查每个错误 code 都有文案，另外检查 `_one`/`_other` 成对与插值变量一致。
- **基础组件**（`components/ui/`，Base UI 1.9 底层）：Button、IconButton、Dialog（手机上为底部升起的面板）、Popover、Tooltip、DropdownMenu（含子菜单、单选项）、Tabs、Drawer、Toast（sonner + `notify.*` 封装）、Input、Textarea（自动增高）、Switch、SegmentedControl、Avatar / AvatarGroup、Skeleton、BorderBeam、ThemeToggle、LanguageToggle。全部只用令牌。
- **静态业务组件（假数据）**：StopCard（收起、展开、选中、被他人选中、被他人拖拽、拖起、只读）、LegConnector（真实 / 估算 / 加载）、DaySection（普通、聚焦、折叠、空、放置目标）、PoolSection、OptimizeButton（常态 / 禁用 / 排序中 / 图标版）、SearchBar（空闲、结果、无结果、额度用尽、极光提示）、MapClickPopover、BatchImportDialog、MapControls（桌面胶囊 / 手机悬浮）、TopRightCluster（头像组 + 分享 + 更多）、NavButton、编辑器外壳（桌面 / 平板 / 手机三种布局，面板可收起）、PanelHeader（三种连接状态）、PanelFooter、MobileTopBar、MobileDrawer（静态半屏）、MapPlaceholder，以及 §4.9 的加载骨架、地图加载失败、行程不存在、只读提示。
- **页面**：`/trip/:tripId` 为组装好的静态编辑器（`features/trip/TripEditorStatic.tsx`）；`/dev/kit` 陈列以上全部组件与状态（8 个每日颜色各展示一遍），主题与语言都可切换；首页为占位页（顶栏按 DESIGN.md §9：标志、产品名、语言、主题）；通用 404。

**验证**

- `npm run check` 通过：类型检查、Biome、Vitest 103 条、文案检查。
- `npm run e2e` 17 条全部通过：切换语言后首页与 `/dev/kit` 文字全部变化且刷新后保持；切换主题后刷新保持；**首屏不闪烁**（拦截应用脚本后 `<html>` 已是黑夜主题、`theme-color` 已是黑夜底色）；跟随系统与手动选择的优先级；`/dev/kit` 6 张截图基线（1440×900 与 390×844 × 白天 / 黑夜中文，外加两个视口的英文白天），重复运行稳定。
- DESIGN.md §10 检查清单中可自动化的部分已脚本核对：组件源码里没有十六进制颜色和 `rgb(`；圆角只有 10 / 16 / 24 / 999；字重 700 只出现在首页标题、徽标、序号；`--aurora` 只出现在产品标志、智能排序、排序成功 Toast 图标、空行程搜索提示；毛玻璃只用于地图上的浮动控件；`/`、`/dev/kit`、`/trip/demo`、404 在 1440×900、1024×768、768×1024、390×844、360×640 五个视口 × 两种主题 × 两种语言下都没有横向滚动条，也没有控制台错误或警告。其余条目由截图在两种主题、两种语言下人工核对；依赖真实交互的条目（40 个站点拖拽帧率、地图拖动时毛玻璃是否掉帧、键盘完成全流程）在 M2 / M3 / M8 验证。

**偏离与决定**

- **shadcn CLI 无法使用**：本机连不上 ui.shadcn.com（连接超时，curl 同样失败），`shadcn add` 拿不到组件源码。改为在 Base UI 上按 shadcn 的写法手写基础组件（代码同样归仓库所有）。`components.json` 保留，网络可用时可以继续用 CLI；`shadcn init` 自动装上的 `shadcn`、`cn`、`tw-animate-css` 已卸载。
- **语言识别的解释**：PLAN.md §10.4 第 2 步"第一个以 zh 开头的匹配项 → zh-CN"，按浏览器语言列表的**先后顺序**取第一个能匹配的（`zh*` → 中文，`en*` → 英文，都不匹配用英文）。例如 `["en-US", "zh-CN"]` 得到英文，因为用户把英文排在前面。
- **复数键**：为了两个语言文件键集合完全一致，中文也写出 `_one` / `_other` 两种（内容相同）。
- **错误码提前定义**：文案检查需要错误 code 的全集，所以 M1 就在 `packages/core/src/schema.ts` 定义了 13 个 code（含仅前端使用的 `NETWORK`）；zod schema 仍在 M2 补齐。
- **`/dev/kit` 的说明文字也走语言文件**（`devkit.*`），这样陈列页本身也能验证双语。
- **格式化细节**（方案未规定）：只有同一自然日内显示"N 小时前"，前一个自然日一律"昨天"；未来时间显示"刚刚"；时长最少 1 分钟；距离不加千分位；"≈"后不加空格；跨年的日期带年份。
- **Vite 8 的命令锁**：Vite 8 拒绝为同一项目再起一个 dev 进程，端到端测试的 Vite 命令加了 `--bypass-lock`，这样开着 `npm run dev` 也能跑 e2e。
- **截图基线与平台绑定**：文件名带 `-chromium-win32`，只在 Windows 上比对；390×844 视口按手机模拟（触屏、减少动态效果）。更新基线用 `npm run e2e:visual -- --update-snapshots`。
- 组件层面的小决定（详见各文件注释）：Tooltip 用 Toast 的深色令牌而非毛玻璃（DESIGN 把毛玻璃限定在地图控件）；手机上用透明扩展区把图标按钮、开关、分段控件的点击范围补到 44×44；骨架高光用 `--glass-line`（唯一在两种主题下都比 `--surface-2` 亮的令牌）；白天主题下细骨架条用 `--surface-sunken`（`--surface-2` 在白底上看不见）；天标题同时有名称和日期时上下排列，保证 340px 面板放得下；"智能排序"禁用时用 `aria-disabled`，保证悬停 / 聚焦仍能看到原因；搜索胶囊的聚焦描边画在内侧，避免胶囊跳动；额度用尽提示用 `--warning` 文字配实色底（配 12% 警告底色时对比度只有约 4.3:1）；编辑器外壳用 JS 媒体查询选择布局（避免面板内容在 DOM 里出现两份）；1024px 左右搜索胶囊会与右上角控件相撞时向左移并收窄；手机上"添加一天 / 撤销 / 重做"放在抽屉底部（DESIGN 未规定）；只读成员看到只读提示代替底栏。

**遗留问题**

- **首页首屏 JS 偏大**：生产构建主包 811 KB（gzip 266 KB），因为行程页与全部组件都在主包里。M8 按方案做路由分包与懒加载，目标 ≤ 200 KB。
- **手机 Toast 位置**：目前固定在距底 136px（对应抽屉收起态）；抽屉在半屏时会压住列表。M8 实现抽屉吸附时让 Toast 跟随抽屉高度。
- **离线胶囊对比度**：白天主题下 `--warning` 文字配 12% 警告底约 4.3:1，略低于 4.5:1（颜色来自 DESIGN，未改）。M8 可访问性检查时再定。
- **360px 宽的英文搜索占位符**会被省略号截断约 9px（390px 下完整）。需要缩短文案或接受截断，M8 英文全面检查时处理。
- **更多菜单里的语言 / 主题行**：语言切换是分段控件，放进菜单后方向键同时被菜单和分段控件使用。M8 做键盘可访问性时调整。
- 在 `/dev/kit` 这种超长页面上切换主题，首帧约 150–200ms（切换期间给所有元素加了过渡）。真实页面元素少得多，M8 性能检查时再评估。
- 手机全屏搜索页、地图点选弹层的定位、批量导入对话框接线在 M3；导航选择面板在 M7。
