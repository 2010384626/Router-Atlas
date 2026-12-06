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

---

## M2 · 行程数据与行程面板（纯本地）（2026-12-06）

**完成**

- **`packages/core`**
  - `types.ts`：`LatLng`、`TravelMode`、`Place`、`TripMeta`、`Stop`、`Day`、`TripSnapshot`、`POOL` 等领域类型。
  - `rank.ts`：封装 fractional-indexing（`rankBetween`、`ranksBetween`、`ranksFor`、`compareRanked`）。
  - `tripDoc.ts`：§5.1 的文档结构；`toSnapshot(doc, prev)` 实现 §5.2 的全部派生规则，并做结构共享（没变的 Stop / Day / 数组保持同一引用，整体没变时返回 `prev`）；§5.3 的全部 action，每个都在一个 `doc.transact(fn, LOCAL_ORIGIN)` 内完成，超过 §5.4 的数量上限时抛 `TripLimitError` 且不改文档；`createUndoManager`（追踪 days 与 stops，trackedOrigins = {LOCAL_ORIGIN}，captureTimeout 500ms）。
  - `schema.ts`：`LIMITS`，以及 §6.3 全部请求 / 响应体的 zod schema 与推导类型（M4 直接用）。
  - 单元测试 256 条（其中 M2 新增 172 条）：§5.2 的每条派生规则、§5.3 的每个 action（含上限与边界）、结构共享、两个文档互相同步的并发场景（同时把同一站点拖到不同的天 → 两边一致且只出现一次；一方删天、另一方把站点拖进去 → 两边都在候选池；同一位置同时插入 → 两边顺序确定且一致；每个场景都把两种客户端 id 顺序各跑一遍）、撤销 / 重做（远端更新不进撤销栈）。
- **`apps/web` 数据层**（`features/trip/`）
  - `useTripDoc`：每个行程一个 Y.Doc，挂 y-indexeddb（库名 `ra-trip-{id}`），**等 IndexedDB 同步完成后**才判断是否需要初始化，避免刷新后多出第二个 Day 1；StrictMode 双挂载安全；浏览器不支持 IndexedDB 时退化为仅内存。
  - `useTripSnapshot`：`useSyncExternalStore` 订阅文档更新，返回结构共享的快照。
  - `useTripActions`：实现 `TripActions` 合约，另加 `addPlaces`（一次加入多个地点，算一步撤销）；删除地方给出带撤销的 Toast；数量上限给出提示；维护"活动的天"。
  - `useUndoRedo`：Ctrl/⌘+Z、Ctrl/⌘+Shift+Z、Ctrl+Y；焦点在输入框、文本框、对话框里，或正在拖拽时不拦截。
  - `TripPage` 替换 M1 的静态编辑器（`TripEditorStatic.tsx` 已删除）；面板底部有仅开发环境可见的"加入示例站点"按钮（6 个成都夹具地点）。
- **行程面板**（`features/itinerary/`）
  - 改为由快照驱动，只通过 `actions` 修改数据。
  - 天：新增、重命名（原地输入框）、设日期（原地日期输入 + 清除）、改出行方式（分段控件与菜单）、删除（确认框，站点进候选池）、折叠、聚焦。
  - 站点：展开编辑名称与备注（停止输入 600ms 或失焦时保存，超过 400 字才显示计数）、删除、"移到…"子菜单、固定起点 / 终点开关。
  - **拖拽**（dnd-kit）：同天内排序、跨天、与候选池互拖；拖到折叠的天的标题上放下即追加到该天末尾，停留 500ms 自动展开；拖到空的一天的虚线框也能放下；距列表上下边缘 48px 内自动滚动；Esc 或拖出面板放开即取消。键盘可完整操作：聚焦手柄后空格拿起，上下方向键逐位移动（可跨天、进出候选池），空格放下，Esc 取消；每一步都有本地化的屏幕阅读器播报。**拖拽过程中不写文档**：只维护本地预览顺序并发布到 `useTripUi.dragPreview`（M3 地图据此实时重画路线），放下时调用一次 `moveStop`，位置没变就不调用。
  - 序号徽标放下后上下滚动切换（`components/ui/sliding-number.tsx`）。

**验证**

- `npm run check` 通过：类型检查、Biome、Vitest 287 条（core 256、web 31）、文案检查（334 个键）。
- `npm run e2e` 21 条全部通过，新增 4 条（M2 验收）：新行程只有一个 Day 1，刷新后不会多出第二个；加示例站点 → 指针拖动改变顺序 → 加一天 → 把站点拖进 Day 2 → 刷新后状态保持；Ctrl+Z / Ctrl+Shift+Z / Ctrl+Y 与撤销 / 重做按钮生效，在标题输入框里按 Ctrl+Z 交给浏览器做文本撤销；删除一天（先取消再确认）后其站点按原顺序出现在候选池，刷新后保持。4 条用例在并行下重复跑 6 遍都稳定。
- `/dev/kit` 的 6 张截图基线随行程面板的改动重新生成。
- 性能：生产构建下 120 个站点（3 天 × 40）拿起与移动时没有长任务，放下提交约 51ms。

**偏离与决定**

- **顺序键相同的处理**：两个客户端同时追加时常会得到相同的 rank。往两个 rank 相同的站点之间插入时，会在同一事务里给插入点之后那些并列的站点重新分配 rank，否则放不到拖放的位置。这超出了"移动只改该站点的 dayId 与 rank"的字面要求（被移动的站点本身仍然只改这两个字段）；并发下仍然不会重复或丢失，因为每个站点只有一份记录。
- **初始化不进撤销栈**：`initTripDoc` 用单独的 `INIT_ORIGIN` 写入，Ctrl+Z 不会撤掉 Day 1；对已初始化的文档不做任何事。
- **未知 id**：`addStop` 指向已删除的天时放进候选池末尾；把站点移到已删除的天时保持原位。放回原位的移动不写文档，也不产生撤销步。
- **每个操作单独一步撤销**：否则 500ms 的合并窗口会把连续的快速操作（例如加示例站点后马上拖动）并成一步。删除 Toast 里的"撤销"只撤销那一次删除；之后有新的修改或按了 Ctrl+Z，这个 Toast 会自动关闭，避免撤销到别的操作。
- **拖拽的视觉**：DESIGN §5.2 同时要求"其他卡片让位"和"目标位置显示插入线"。做法是被拖卡片的原位一直保留虚线占位框，目标位置之后的卡片用 spring.smooth 下移让出空隙，插入线画在空隙里；落点按未位移的布局计算，避免闪动。卡片让位用 CSS / Web Animations 实现，缓动曲线由 `spring.smooth` / `spring.snappy` 的刚度与阻尼换算成 `linear()`（参数与 `lib/motion.ts` 相同），保证 40–120 张卡片时流畅。拿起一张展开的卡片时会先把它收起并选中。
- **设日期**用卡片内的日期输入框（带清除按钮），没有用弹层。
- **路段与合计留空**：路段距离与时间要到 M6（`/route/legs`、估算公式）才有。M2 里 LegConnector 只画点线，不显示文字和骨架，天标题不显示合计，手机抽屉摘要只显示 Day 徽标。
- **智能排序与导航按钮暂不响应**：分别在 M6、M7 接线（排序按钮仍按"少于 3 个地方禁用"显示）。
- **用户身份**：`createdBy` 暂用常量 `"local"`，M4 换成访客身份。
- **英文界面下的默认标题是 "Trip to 成都"**：城市名来自地图数据，按 PLAN §10.4 保持中文。
- "加入示例站点"沿用 PLAN 的叫法（仅开发环境可见）；按 DESIGN §7 的术语表，正式界面里不用"站点"。

**遗留问题**

- 手机上的长按拖拽（250ms + 震动）在 M8。
- 拖拽时插入线常被拿起的卡片部分遮住；目前主要的位置提示是让出的空隙。M8 打磨时再看是否调整。
- M1 的遗留问题（首页 JS 体积、手机 Toast 位置、离线胶囊对比度等）保持不变，仍在 M8 处理。

---

## M3 · 地图与选点（2026-12-06）

**完成**

- 接续并整合两个中断子任务留下的地图、搜索实现，修完未完成的收尾改动，替换 `TripPage` 的地图占位与演示搜索。代码提交：`eee3d3c`（`M3: 地图与选点`）。没有读取或改写根目录 `.env` 的内容，也没有访问腾讯服务。
- **地图适配层**：`MapAdapter`、`MarkerSpec`、`RouteSpec` 与默认 mock；墨卡托投影、鼠标 / 单指平移、滚轮 / 双指缩放、带 padding 的飞行与框选、按 id 更新标记、SVG 弧线与聚焦方向箭头、路线插值动画接口、销毁清理。开发 / 测试构建才有 `window.__raMap`，暴露冻结的只读快照。
- **核心地理算法**：`haversine`、墨卡托正反投影、`arcPath`；24 点二次贝塞尔采样、右手侧弧度、小于 30 米直线、极区裁剪和跨日期变更线处理。没有提前实现 M6 的估算速度、路程接口或排序。
- **标记与双向联动**：每日颜色、序号、Day 标签、候选池、预览、选中光环、悬停名称、序号滚动；颜色从主题令牌读取。点卡片飞到未遮挡区域中心；点标记展开所属分区与卡片并居中滚动、不移动地图；天标题 / Day 标签聚焦与取消；其他天变淡；卡片与标记双向悬停。拖动预览即时更新弧线，标记归属与颜色在放下前保持原值。用户手动平移会中止程序飞行。
- **布局与控件**：观察面板 / 抽屉尺寸和布局变化更新 padding；放大、缩小、看全部、定位、主题控件接通。浏览器定位在适配边界从 WGS-84 转成 GCJ-02、保留 6 位小数；权限拒绝、不可用、超时提示失败，过期定位回调不影响已离开的页面。
- **地理服务边界**：前端 `GeoClient` 与纯 core 的 mock 实现；成都、上海各 30 个地点夹具。搜索按名称 / 地址子串和城市筛选；批量每行最多 3 个候选；逆地址返回 1km 内最近夹具，超过范围保留原始点，空名称由界面本地化。
- **搜索**：250ms 防抖、取消过期请求、上下选择 / 回车添加、鼠标添加、IME 保护、`/` 快捷键、结果预览、清除 / Esc / 失焦移除预览；目标默认为活动的天，可改为其他天或待安排；成功后清空输入并保持焦点。手机入口打开带安全区的全屏搜索页。补齐加载、空结果、失败与额度用尽状态。
- **地图点选**：地图 POI 直接取名称与坐标，不做逆地址请求；空白点解析后显示带目标菜单的弹层。弹层按投影定位、避开面板 / 抽屉与视口边界，点外面或 Esc 关闭并清除预览 / 天聚焦。逆地址失败或额度用尽时仍能添加原始点；关闭或再次点选后，迟到的解析结果不再覆盖当前状态。
- **批量导入**：多行粘贴打开对话框；最多 30 行，每行 60 个 Unicode 码点；可逐行改候选、跳过，未匹配行保留且不加入；确认一次性加入待安排，一步撤销 / 重做；防重复确认，数量上限拒绝整个批次时保留对话框与选择。已有的部分容纳规则沿用 M2：剩余空间不足时加入可容纳部分并提示上限。
- **添加反馈**：自动展开目标分区、滚动到新卡片、800ms 短暂底色、预览标记原地变为新标记、视野外新增点自动框选；添加成功 Toast 带只针对本次操作的撤销，不会撤到后来的修改。
- `/dev/kit` 无 binding 的演示分支保持，新增 8 个双语文案键。

**验证**

- `npm run check` 通过：typecheck、Biome、17 个测试文件 / 359 条测试、文案检查（342 个键）。
- `npm run e2e` 34 条全部通过，原有 6 张 `/dev/kit` 视觉基线无需更新。
- 新增 13 条 M3 端到端用例：中英文搜索加点与列表 / 地图联动；空白点选、目标菜单、关闭、撤销；三行批量导入 / 一步撤销 / 重做 / 刷新保存；改候选 / 跳过 / 未匹配 / 取消；活动天与 Day 标签聚焦、主题更新；面板收起与手机 padding；平移 / 缩放；定位转换与失败；鼠标选择、键盘、IME 与清除预览；拖动期间路线预览、Esc 还原与双向悬停；正常动效下预览节点复用与手动中止飞行；手机双指缩放 / 单指平移；手机英文黑夜全屏搜索与批量对话框交接。
- `npm run build` 与 `git diff --check` 通过。构建提示主包偏大（见下文），没有构建错误。

**偏离与决定**

- **提前落地 `geo.ts` 的 M3 必需部分**：M3 的地图绘制依赖 `arcPath`，尽管完整 `geo.ts` 排在 M6；本次只做投影、球面距离和弧线，路程估算 / 智能排序仍留在 M6。
- **地图类型的小扩展**：增加 `getCenter`、`isInteracting`、`markerHover`，以及标记的名称 / dayId / hovered 字段；用于控件、悬停联动及避免程序移动打断用户。腾讯适配器在 M4 实现同一接口。
- **M3 固定用 mock**：不因 `.env` 设置了腾讯 provider 就提前加载真地图。按 M4 的安排再接入 provider 选择、HTTP 地理代理与腾讯 SDK。
- **浏览器定位的坐标边界**：Web Geolocation 提供 WGS-84，不能直接当成 GCJ-02。增加本地转换函数，变换范围外保持输入；用已知坐标、范围外和非法坐标单测验证。未增加联网转换依赖。
- **搜索请求暂不缓存**：M3 的内置夹具由可取消的防抖请求驱动；M4 换 HTTP 时再接入 TanStack Query 的服务端状态缓存。两者都经 `GeoClient`，组件不绑定提供方。
- **Day 标签暂不显示距离**：只显示本地化的 Day N，避免伪造尚未实现的合计；M6 有路段合计后补上聚焦 / 高缩放时的距离。

**遗留问题**

- M3 的四项里程碑验收全部通过；腾讯真地图 / 真实地理服务、路程合计、手机抽屉手势分别留在 M4 / M6 / M8，没有跨里程碑施工。
- 新增路段目前直接绘制；DESIGN §5.1 的最后一段沿线生长动画尚未接线，留在 M8 动效打磨。路线插值接口已实现，M6 排序时使用。
- 生产主 JS 包当前 1,140.78 KB（gzip 367.89 KB）；行程页仍未懒加载，继续由 M8 分包，不能把当前构建结果当作 ≤200 KB 性能目标已达成。
- 真机定位及触摸手感未做人工实机验收；当前验证是 mock / 浏览器模拟。M1 / M2 的其他 M8 遗留项继续保留。
