# Route Atlas · Web 端开发方案

> 版本：v2.0（2026-12-10 定稿；2026-12-11 修订品牌量化线场与独立 `/auth` 页）。M0–M10（v1.x）已全部开发并完成公网部署验收。v2.0 在既有稳定架构上规划四项产品与视觉升级（M11–M14）：① **Portal 满屏天幕双主题响应式首页与双尺寸品牌体系**（小尺寸扁平 SVG + 60fps Canvas 动态量化线场 `<QuantizedEmblem />`）；② **唯一用户名 + 密码账号体系、独立 `/auth` 响应页、访客行程自动归属与跨端云同步**（保留零摩擦访客体验）；③ **四模态真实路线规划**（新增腾讯公交 / 地铁换乘 `transit` 及其日预算与换乘详情）；④ **腾讯地图深度自定义图层**（500m 步行可达圈、实时路况开关、跨天衔接弧线）。**双模板路线海报导出**明确记为“暂缓 / 后续阶段”，不纳入本轮开发。配套文件：[DESIGN.md](./DESIGN.md)（v3.0，设计规范，与本文件同等效力）。
> 背景材料：仓库根目录的 `多点路线规划应用调研---Google-Gemini.md`（产品由来，仅供了解，**不是需求来源**；需求以本文件为准）。

---

## 0. 给执行模型的说明

你要按本方案从零实现 Route Atlas 的 Web 端。请先完整读完本文件和 DESIGN.md，再动手。

**硬规则**

1. **按里程碑顺序做**（§11，M0 → M10）。一次只做一个里程碑，做完跑 `npm run check`，通过后 git 提交，再在 `docs/web/PROGRESS.md` 追加一段：完成了什么、与方案的偏离及原因、遗留问题。
2. **范围以 §1 为准**。§1.3 列出的"不做"事项一律不做，也不要顺手加方案里没有的功能。
3. **库的 API 以官方文档为准**。本文件里出现的库 API 名称是意图说明，不保证与当前版本逐字一致。用任何库之前先查它当前版本的文档（§15 有链接）。§3 的版本号是 2026-12-06 查到的最新版，作为下限使用；装到更新的版本没问题，不要无故降级。
4. **不依赖地图密钥也必须能开发和测试**。所有地图与地理服务都经过适配层（§8、§6.4），默认用 mock 实现；真实实现在有密钥时才启用。不要因为缺密钥而停下。
5. **密钥只进环境变量**，不进代码、不进提交。服务端密钥永远不下发到浏览器。仓库根目录已经有一个含真实腾讯密钥的 `.env`（已被 `.gitignore` 忽略）：不要覆盖它，不要把其中的值打印到日志、测试快照、文档或提交信息里；任何 SK 都不能加 `VITE_` 前缀。
6. **坐标一律 GCJ-02**，对象字段名统一 `lat` / `lng`，存 6 位小数。各家接口的经纬度顺序不同，只在各自的适配函数内部转换（§9 有坑点说明）。
7. **界面是中英双语**。所有给用户看的文字都走 `apps/web/src/locales/` 下的 `zh-CN.ts` 与 `en.ts`，组件、hook、工具函数里不写死任何中文或英文文案。规则见 §10.4。
8. 遇到本方案没覆盖的决定：选最简单、最可逆的做法，写进 PROGRESS.md，继续推进。只有 §2 列出的事项需要用户提供或确认。
9. 设计还原按 DESIGN.md 的令牌和规格执行，不要自创配色、字号、圆角或动效参数。

---

## 1. 目标与范围

Route Atlas 是一款多点路线规划工具：把想去的地方放到一张地图上，按天排成顺路的路线，和同伴一起改，出门时一键跳到导航 App。

### 1.1 用户确认的需求（必须全部实现）

| # | 需求 |
| --- | --- |
| F1 | 顺路规划 / 制作路线：同一张地图上选多个点，手动或智能排出路线 |
| F2 | 多人实时共编 + 智能顺路排序 |
| F3 | 按行程 / 天数保存多张路线图 |
| F4 | 点击站点直接唤起高德 / 百度 / 腾讯导航，不用手动输入起终点 |
| Q | 功能做到以上即可，但 UI 设计和交互体验要力求完美和精致 |
| L | 界面做成中英文双语 |
| T | 白天、黑夜两套主题 |

### 1.2 本方案对四项需求的具体化

这些是把 F1–F4 做成可用产品所必需的细节，全部在范围内：

- **加点方式**：搜索加点、地图点选加点、粘贴多行地名批量加点。
- **行程结构**：行程 → 天（Day 1 / Day 2 …）→ 站点；另有"待安排"候选池放还没定哪天去的点。
- **手动排序**：站点在同一天内、跨天、与候选池之间拖拽移动。
- **路程信息**：相邻两站之间的距离与预计时间，每天的合计。出行方式按天设置：驾车 / 步行 / 骑行 / 公交地铁（v2.0 M13 扩展为四模态）。
- **真实路线（M6；M13 扩展公交）**：稳定状态下，当前聚焦的天（没有聚焦时为活动的天）优先展示与出行方式对应的道路路径（或公交换乘分段几何）、方向箭头和站点编号；其他天保留淡化的概览。拖拽时用明确区分的示意线即时预览，放下后再更新真实路径。路径不可用时退回带说明的示意线；已显示的道路路径与路段数字必须来自同一份规划结果（§6.3、§7.4–7.5）。
- **智能排序**：对某一天的站点求最顺路的顺序，可固定第一站为起点、最后一站为终点。结果可撤销。
- **协作与账号云同步（M5 + v2.0 M12）**：保持免注册访客零摩擦建行程与分享链接邀请；同时提供可选的**唯一用户名 + 密码**账号登录/注册，经由独立响应页 `/auth` 完成认证（支持安全同源 `?next=` 回跳，保留本地编辑零丢失），登录后自动归属当前浏览器的访客行程，实现跨设备“我的行程”云同步；仍保留扫码身份转移。
- **地图自定义图层（v2.0 M14）**：工作台提供可按需开关的 500m 步行可达圈、腾讯实时路况图层与跨天衔接弧线。
- **首页门户与品牌标识（v2.0 M11）**：Portal 满屏天幕双主题响应式首页（白天 + 黑夜 B 方案）、双尺寸品牌体系（顶栏扁平 SVG + Canvas 动态量化线场 `<QuantizedEmblem />` 及同源静态图标）、全端去副标题两行无逗号大标题与纯白主 CTA。
- **导航**：每个站点一个"去这里"按钮；记住用户偏好的地图 App，可随时切换。
- **多端适配**：桌面浏览器、平板竖屏与手机浏览器都是一等公民（响应式）。
- **双语**：简体中文与英文两套完整文案，自动识别并可手动切换（§10.4）。
- **双主题**：白天（浅色）与黑夜（深色），默认跟随系统，可手动切换，首页天幕插画与地图底图随之切换（§10.5）。

### 1.3 明确不做（本阶段）与暂缓项

- 应用内逐转向导航、语音播报、持续定位跟随、偏航重算、多备选路线选择、收费 / 高速等路线偏好设置。真实路线用于行程规划预览，不保证实际通行；出发时仍交给导航 App。
- 大模型相关能力（自然语言提取地名、偏好理解）。"智能排序"是算法求解，不调用大模型。
- 营业时间、天气、停留时长、时间轴推演（后续阶段）。
- UGC 广场、公开路线模板、投票、分头行动、会员与支付。
- 邮箱 / 手机号短信 / 微信 OAuth 登录（v2.0 M12 只做唯一用户名 + 密码轻量账号，不接第三方认证与短信通道）。
- **双模板路线海报导出（暂缓 / Shelved）**：规格已留档于 DESIGN.md §11，不纳入 M11–M14 实施范围，待后续用户确认后再立项。
- 微信小程序、鸿蒙元服务、原生 App（但 `packages/core` 必须保持纯 TypeScript、不依赖 DOM，供小程序端以后复用）。
- 中英文以外的语言。
- 地点数据与地图底图文字的翻译：地点名称、地址、地图上的标注都来自腾讯地图，是中文；英文界面下这些内容仍显示中文。
出行执行模式 M9 已于 2026-12-08 完成落地，仅实现 §11 M9 与 DESIGN §8，不扩展为应用内导航。

---

## 2. 需要用户提供或确认的事项

执行模型不要自行解决这些事项，也不要被它们阻塞（都有不依赖它们的开发路径）。

### 2.1 需要用户提供

| 编号 | 事项 | 用途 | 没有时的做法 |
| --- | --- | --- | --- |
| P1 | 腾讯位置服务的两个 Key（浏览器用、服务端用）。**已提供（2026-12-06），在根目录 `.env` 里。** 服务端 Key 开启了签名校验，已实测可用（见 §6.4）。浏览器 Key 也带一个 SK，它只留在服务端备用，前端不使用 | 真实地图、搜索、距离计算 | 自动化测试仍然只用 mock |
| P1b | 在腾讯控制台确认浏览器 Key 已勾选 JavaScript API GL，并把 `localhost` 和正式域名加进域名白名单 | 真地图能在本地和线上显示 | 真地图加载失败时按 DESIGN.md §4.9 显示错误状态，并在 PROGRESS.md 记录 |
| P2 | 在腾讯位置服务控制台按 DESIGN.md §4.1 创建浅色、深色两个个性化地图样式并绑定到浏览器 Key，提供两个样式 ID | 低饱和自定义底图 | 用默认底图 |
| P3 | 登录控制台查看个人开发者的实际日配额（地点搜索、关键词输入提示、逆地址解析、批量距离计算、驾车 / 步行 / 骑行路线规划），并确认三种路线规划的权限、日配额与 QPS，填入 §14 的环境变量 | 配额保护与降级阈值 | 用保守的应用预算；没有权限或额度时降级，不把预算当作腾讯赠送额度 |
| P4 | 已备案的域名和一台大陆服务器（2 核 2G 起） | 正式上线；以后小程序也要用同一个备案域名 | 只做到本地可运行和 Docker 镜像可构建 |

### 2.2 方案已做的决定（用户可在开工前否决）

| 编号 | 决定 | 理由 | 改动代价 |
| --- | --- | --- | --- |
| D1 | Web 端地图用**腾讯地图**（JavaScript API GL + WebService API），不用高德 | 高德个人开发者的地点搜索配额很低（JS API 每天 100 次、WebService 每月 5,000 次），免费额度只给非商业用途一年；腾讯的批量距离接口单次支持 25×25 矩阵，正好给排序用；小程序的 `map` 组件本来就是腾讯的，两端数据与样式一致 | 地图和地理服务都在适配层后面，换高德只需各写一个适配器 |
| D2 | **用户已确认（2026-12-08）**：M9 不再暂缓，完成只显示当前站和下一站的执行模式，再全面验收 M0–M9 | 出门时逐站查看备注、唤起导航和保存个人进度；不新增共享完成状态 | 独立懒加载页面，进度仅按行程 + 天存本地，不改共享文档 |
| D3 | 身份体系用"访客 + 分享链接"，不做注册登录 | 零摩擦；个人开发者接短信和微信网页登录都有资质门槛 | 表结构预留了 `email` 字段，以后加登录不需要迁移数据 |
| D4 | 数据库用 SQLite（单文件） | 单机部署、零运维，本机 Windows 开发不需要装数据库 | Drizzle schema 保持可移植，将来迁 PostgreSQL 只改驱动和少量类型 |
| D5 | 产品显示名暂用 "Route Atlas"（中英文界面相同） | 用户未给中文名 | 文案集中在语言文件里 |
| D6 | **用户已确认（2026-12-07）**：M6 同时实现真实道路路线、路程与智能排序；先完成 M5，不返工 M3/M4、不推迟到 M8 | 规划时需要看到实际绕行；路径获取和路段数字、方式切换、排序天然关联 | 扩展地理服务与路线渲染，不改变行程文档结构；mock 与弧线保留作测试 / 降级 |

---

## 3. 技术选型

### 3.1 总览

| 层 | 选型 | 说明 |
| --- | --- | --- |
| 包管理 | npm workspaces | 本机已有 npm 11，不引入 pnpm |
| 语言 | TypeScript（strict） | 全仓库 |
| 前端构建 | Vite + React（SPA） | 工具型应用，不需要 SSR |
| 路由 | React Router（库模式） | |
| 样式 | Tailwind CSS v4 + CSS 变量令牌 | 令牌定义见 DESIGN.md §2 |
| 组件基础 | shadcn CLI 生成到仓库内，底层用 Base UI（`@base-ui/react`） | 组件代码归仓库所有，可任意改 |
| 动效 | `motion` | 布局动画、弹簧、手势 |
| 拖拽 | `@dnd-kit/core` + `@dnd-kit/sortable` | 稳定版；`@dnd-kit/react` 仍是 0.x，不用 |
| 协同数据 | Yjs + `@hocuspocus/provider` + `y-indexeddb` | CRDT，离线可编辑，重连自动合并 |
| 服务端状态 | TanStack Query | 行程列表、搜索、路段数据 |
| 本地界面状态 | Zustand | 选中项、面板状态、偏好 |
| 服务端 | Node.js 22+，Hono（HTTP）+ Hocuspocus（WebSocket），同一进程 | |
| 数据库 | SQLite + Drizzle ORM + `better-sqlite3` | 若 `better-sqlite3` 在本机装不上，改用 `@libsql/client`（`file:` 地址），Drizzle 写法几乎相同 |
| 校验 | zod | 请求体与共享类型 |
| 会话 | `jose` 签发 JWT，放 httpOnly Cookie | |
| 测试 | Vitest（单元）+ Playwright（端到端） | |
| 代码规范 | Biome | 格式化 + lint |
| 国际化 | `i18next` + `react-i18next` | 中英双语、英文单复数、插值 |
| 字体 | `@fontsource-variable/geist` | 西文与数字，自托管 |
| 图标 | `lucide-react` | |
| 提示 | `sonner` | |
| 二维码 | `qrcode` | |

### 3.2 版本基线（2026-12-06 的最新版）

```
react 19.3 · vite 8.4 · typescript 7.0 · tailwindcss 4.3 · motion 15.0
react-router 8.5 · @base-ui/react 1.9 · shadcn(cli) 4.24
@dnd-kit/core 6.3 · @dnd-kit/sortable 10.0
yjs 13.6 · y-indexeddb 9.0 · @hocuspocus/server 4.9 · @hocuspocus/provider 4.9
@tanstack/react-query 5.108 · zustand 5.1 · zod 4.6
hono 4.13 · @hono/node-server 2.1 · drizzle-orm 0.45 · drizzle-kit 0.31 · better-sqlite3 13.2
jose 6.3 · nanoid 6.0 · fractional-indexing 4.0 · qrcode 1.5
vitest 5.1 · @playwright/test 1.65 · @biomejs/biome 2.6 · tsx 4.23
sonner 2.0 · lucide-react 1.88 · i18next 27.2 · react-i18next 18.0 · @fontsource-variable/geist 5.3
```

注意：

- Hocuspocus 4 和 better-sqlite3 13 都要求 Node ≥ 22。本机是 Node 24。
- TypeScript 7 是较新的大版本。如果某个工具（例如 drizzle-kit 或某个 Vite 插件）与它不兼容，把 `typescript` 降到该工具支持的最高版本，并在 PROGRESS.md 记录。
- 抽屉组件：优先用 Base UI 的 Drawer（经 shadcn 安装），先确认它支持多个吸附点。如果不支持，用 `motion` 的拖拽手势自己实现（DESIGN.md §5.5 给了参数）。`vaul` 自 2024 年底起没有更新，不要用。

---

## 4. 仓库结构

```
D:\Route Atlas\
├─ package.json                 # workspaces: ["apps/*", "packages/*"]
├─ biome.json
├─ tsconfig.base.json
├─ .env.example
├─ AGENTS.md                    # M0 创建：指向 docs/web/PLAN.md 与 DESIGN.md，重申 §0 硬规则
├─ docs/
│  └─ web/ PLAN.md · DESIGN.md · PROGRESS.md
├─ packages/
│  └─ core/                     # 纯 TypeScript，无 DOM、无 Node 专有 API
│     └─ src/
│        ├─ types.ts            # LatLng, Place, TravelMode, Stop, Day, TripSnapshot …
│        ├─ schema.ts           # zod：API 请求/响应、字段长度限制常量
│        ├─ rank.ts             # 分数索引封装
│        ├─ geo.ts              # haversine、估算速度、墨卡托投影、弧线采样
│        ├─ tripDoc.ts          # Yjs 文档结构的读写函数（createTripDoc、actions、toSnapshot）
│        ├─ tsp.ts              # 排序求解器
│        ├─ nav.ts              # 三家地图的唤起链接生成
│        └─ format.ts           # 距离、时长的格式化（按语言，见 §10.4）
├─ apps/
│  ├─ server/
│  │  ├─ drizzle/               # 迁移文件
│  │  └─ src/
│  │     ├─ index.ts            # 启动 HTTP + WebSocket，生产环境同时托管 web 的静态产物
│  │     ├─ env.ts              # zod 校验环境变量
│  │     ├─ db/ schema.ts · client.ts
│  │     ├─ auth/ session.ts · middleware.ts
│  │     ├─ routes/ auth.ts · me.ts · trips.ts · geo.ts · route.ts · health.ts
│  │     ├─ collab/ hocuspocus.ts          # 鉴权、加载、存储、元数据回写
│  │     ├─ geo/ provider.ts · tencent.ts · mock.ts · cache.ts · quota.ts · polyline.ts
│  │     │                       # polyline.ts：腾讯差分坐标解码与校验（M6）
│  │     └─ lib/ errors.ts · rateLimit.ts
│  └─ web/
│     ├─ index.html
│     ├─ e2e/                   # Playwright 用例
│     └─ src/
│        ├─ main.tsx
│        ├─ app/ router.tsx · providers.tsx · routes/
│        ├─ features/
│        │  ├─ trips/           # 首页、行程列表、新建行程
│        │  ├─ auth/            # 独立 /auth 认证页、表单、已登录用户菜单（M12）
│        │  ├─ trip/            # 文档绑定：useTrip、selectors、actions、undo
│        │  ├─ itinerary/       # 行程面板、DaySection、StopCard、LegConnector、PoolSection、拖拽
│        │  ├─ map/             # MapCanvas、adapters/{types,mock,tencent}、markerDom、routes
│        │  ├─ route/           # useDayRoute、路段缓存合并、路径状态；不写 Yjs（M6）
│        │  ├─ search/          # SearchBar、结果列表、BatchImportDialog、MapClickPopover
│        │  ├─ optimize/        # 智能排序按钮、动画编排、结果提示
│        │  ├─ nav/             # NavButton、NavChooser、launch.ts
│        │  ├─ collab/          # 连接管理、在场、ShareDialog、头像
│        │  └─ go/              # 出行执行模式（M9）
│        ├─ components/
│        │  ├─ brand/           # BrandMark（小尺寸扁平 SVG）、QuantizedEmblem（Canvas 量化线场，M11）
│        │  └─ ui/              # shadcn 生成的基础组件
│        ├─ lib/ api.ts · env.ts · platform.ts · i18n.ts · theme.ts
│        ├─ styles/ tokens.css · globals.css
│        └─ locales/ zh-CN.ts · en.ts
```

根目录脚本：

| 脚本 | 作用 |
| --- | --- |
| `npm run dev` | 同时启动 server（8787）和 web（5173），web 把 `/api` 和 `/collab` 代理到 server |
| `npm run build` | 构建 core、server、web |
| `npm run check` | typecheck + biome + vitest + 文案检查（§10.4），全部通过才算完成 |
| `npm run e2e` | Playwright（自动起 dev 服务，使用 mock 地图与 mock 地理服务） |
| `npm run db:generate` / `db:migrate` | Drizzle 迁移 |

---

## 5. 领域模型

行程的内容（天、站点、顺序、备注）是一个 Yjs 文档，是唯一事实来源。服务端只存它的二进制状态和少量用于列表展示的元数据。

道路路径、距离 / 时间、请求状态均为可重新获取的派生数据，放服务端缓存和前端 TanStack Query，**不写 Yjs、awareness 或撤销栈**。协作者同步站点与方式后，各自按当前查看的天取路径，服务端合并相同请求；不会把大型 polyline 放进 1 MB 的协同文档。

### 5.1 Yjs 文档结构

文档名：`trip:{tripId}`。

```
Y.Doc
├─ meta   : Y.Map
│    schemaVersion : 1
│    title         : string
│    regionName    : string          // 例 "成都市"，用于搜索时限定城市
│    regionLat / regionLng : number  // 地图初始中心
│    createdAt     : number          // 毫秒时间戳
├─ days   : Y.Map<dayId, Y.Map>
│    rank      : string              // 分数索引，决定天的顺序
│    title     : string              // 可空；空时显示 "Day N"（N 为排序后的序号）
│    date      : string              // 可空，YYYY-MM-DD
│    mode      : "driving" | "walking" | "bicycling" | "transit"
│    color     : number              // 0–7，对应 DESIGN.md 的每日色板
│    lockStart : boolean             // 智能排序时固定第一站
│    lockEnd   : boolean             // 智能排序时固定最后一站
└─ stops  : Y.Map<stopId, Y.Map>
     dayId     : string              // 某个 dayId，或字面量 "pool"
     rank      : string              // 在所属天（或候选池）内的顺序
     name      : string
     address   : string
     lat / lng : number              // GCJ-02
     poiId     : string              // 可空
     poiSource : string              // 可空，例 "tencent"
     category  : string              // 可空
     note      : string
     createdBy : string              // userId
     createdAt : number
```

`dayId`、`stopId` 用 `nanoid()`。

**为什么顺序用 `rank` 字段而不是 Y.Array**：用数组时"移动"等于删除再插入，两个人同时移动同一个站点会产生重复项。把顺序和归属都做成站点自身的字段后，移动只是改两个键，冲突时后写者胜出，不会重复也不会丢失。

### 5.2 派生规则（读文档时统一处理）

`packages/core/tripDoc.ts` 提供 `toSnapshot(doc): TripSnapshot`，所有界面只读这个快照：

- 天按 `(rank, dayId)` 升序；站点在各自分组内按 `(rank, stopId)` 升序。用 id 做第二排序键，是为了两个客户端并发生成相同 `rank` 时结果仍然确定。
- 站点的 `dayId` 指向不存在的天时（例如一个人删了天，另一个人同时把站点拖进去），该站点视为在候选池。
- 字段缺失或类型不对的站点直接忽略，不抛错。
- 颜色：新建天时取"当前未使用的最小色号"，全部用过则按天数取模。

### 5.3 写操作

全部经 `tripDoc.ts` 导出的 action 函数，每个 action 在一个 `doc.transact(fn, origin)` 内完成，`origin` 用常量 `LOCAL_ORIGIN`，以便撤销管理器只追踪本地操作：

```
addDay(doc, { afterDayId? }) → dayId
updateDay(doc, dayId, patch)
removeDay(doc, dayId)                  // 该天的站点全部移入候选池，同一事务
moveDay(doc, dayId, { before?, after? })
addStop(doc, place, { dayId | "pool", index? }, userId) → stopId
updateStop(doc, stopId, patch)         // name / note
moveStop(doc, stopId, { dayId | "pool", before?, after? })
removeStop(doc, stopId)
applyOrder(doc, dayId, orderedStopIds) // 智能排序结果：一次性重写该天所有站点的 rank
```

撤销 / 重做：`Y.UndoManager` 追踪 `days` 和 `stops`，`trackedOrigins = {LOCAL_ORIGIN}`，`captureTimeout` 设 500ms。快捷键 `Ctrl/⌘+Z`、`Ctrl/⌘+Shift+Z`。

### 5.4 限制（常量放 `schema.ts`，前后端共用）

| 项 | 上限 |
| --- | --- |
| 行程标题、站点名称 | 60 字 |
| 备注 | 500 字 |
| 天数 | 30 |
| 每天站点数 | 40 |
| 单个行程站点总数（含候选池） | 300 |
| 参与智能排序的站点数 | 40；其中真实矩阵最多 25，26–40 点用估算矩阵（§7.2）；这个限制**不限制真实路径展示**，40 站仍可逐段规划 |
| 文档二进制大小 | 1 MB（服务端拒绝更大的文档） |

---

## 6. 服务端

### 6.1 数据表（SQLite，Drizzle 定义）

时间字段统一用整数毫秒时间戳。

```
users
  id TEXT PK                  -- nanoid
  username TEXT NULL UNIQUE   -- v2.0 M12：唯一用户名（存规范化小写，3–24 位 [a-z0-9_-]）；访客为 NULL
  password_hash TEXT NULL     -- v2.0 M12：Node crypto.scrypt 加随机盐哈希（格式 scrypt$salt$hash）；访客为 NULL
  is_guest INTEGER NOT NULL DEFAULT 1 -- 1 为访客，0 为已注册账号
  nickname TEXT NOT NULL      -- 默认按建号时的语言："旅行者1234" 或 "Traveler 1234"
  color INTEGER NOT NULL      -- 0–7，协作者色，见 DESIGN.md §2.3
  email TEXT NULL UNIQUE      -- 预留，本期不用
  created_at, last_seen_at

trips
  id TEXT PK                  -- nanoid(12)
  owner_id TEXT NOT NULL → users.id
  title TEXT NOT NULL
  region_name TEXT, region_lat REAL, region_lng REAL
  edit_token TEXT NOT NULL UNIQUE   -- nanoid(22)，可编辑邀请
  view_token TEXT NOT NULL UNIQUE   -- nanoid(22)，只读邀请
  day_count INTEGER, stop_count INTEGER     -- 由协同存储钩子回写，仅用于列表
  created_at, updated_at, deleted_at NULL   -- 软删除

trip_members
  trip_id, user_id            -- 联合主键
  role TEXT NOT NULL          -- "owner" | "editor" | "viewer"
  joined_at, last_opened_at

trip_docs
  trip_id TEXT PK → trips.id
  state BLOB NOT NULL         -- Y.encodeStateAsUpdate 的结果
  updated_at

geo_cache
  key TEXT PK                 -- "{provider}:{kind}:{规范化参数}"；M6 的 route-path 也存这里
  payload TEXT NOT NULL       -- JSON；路径缓存把 geometry 与同次返回的距离 / 时间原子保存
  expires_at

leg_cache
  key TEXT PK                 -- "{mode}:{fromLat},{fromLng}:{toLat},{toLng}"，坐标取 5 位小数
  distance_m INTEGER, duration_s INTEGER
  expires_at

api_usage
  day TEXT, service TEXT      -- 联合主键；day = "YYYY-MM-DD"（Asia/Shanghai）
  count INTEGER

identity_transfers
  token TEXT PK               -- nanoid(32)
  user_id, expires_at, used_at NULL
```

### 6.2 身份与权限

- **访客身份**：浏览器首次访问时调用 `POST /api/auth/guest`，服务端建一条 `users` 记录并种下 Cookie `ra_session`（JWT，载荷 `{ uid }`，有效期 400 天，`HttpOnly; SameSite=Lax`，生产环境加 `Secure`）。之后所有 `/api/*` 请求由中间件解析出 `uid`；没有有效 Cookie 时返回 401，前端自动补一次 guest 调用后重试。
- **加入行程**：打开 `/join/{token}` → 前端调用 `POST /api/join/{token}` → 服务端按 token 是 `edit_token` 还是 `view_token` 写入 `trip_members`（已是更高权限则不降级）→ 返回 `tripId` → 前端跳到 `/trip/{tripId}`。
- **权限**：`owner` 可改标题、删行程、重置分享链接；`editor` 可编辑内容；`viewer` 只读。非成员访问行程一律 404（不暴露行程是否存在）。
- **唯一用户名账号与云同步（v2.0 M12）**：
  - 保留零摩擦访客体验；用户可随时通过 `POST /api/auth/register`（`{ username, password, nickname? }`）或 `POST /api/auth/login`（`{ username, password }`）升级或登录账号。
  - 密码使用 Node 内置 `crypto.scrypt` + 16 字节随机盐 + `crypto.timingSafeEqual` 校验，不引入原生编译依赖；登录与注册接口加严格限流（每 IP 10 次/分钟）。
  - **访客行程自动归属**：
    - 注册时若当前会话已是访客（`is_guest = 1`），在同一事务内直接把该访客记录就地升级（写入 `username`、`password_hash`、`is_guest = 0`），其原有 `trips` 与 `trip_members` 零迁移成本自动保留。
    - 登录到已有账号时，若当前浏览器存在访客 `uid` 且拥有行程/成员关系，在同一事务内将该访客作为 `owner` 的行程转归目标账号、合并 `trip_members`（保留更高权限），随后签发目标账号的 `ra_session` Cookie。
  - `POST /api/auth/logout` 清除登录会话 Cookie，前端随后按需自动补建新访客会话，不删除云端已保存的行程。
- **换设备继续**：`POST /api/me/transfer` 生成 5 分钟有效的一次性 token，前端显示成二维码和链接 `/transfer/{token}`。另一台设备打开后调用 `POST /api/auth/transfer/{token}`，服务端把该设备的 Cookie 换成同一个 `uid`。用途是"电脑上排好，手机扫码后在我的行程里直接看到"（访客与登录账号均适用）。

### 6.3 REST API

所有接口前缀 `/api`，JSON。错误统一 `{ "error": { "code": string, "message": string } }`，HTTP 状态码照常使用。`message` 是给日志看的英文；**前端只根据 `code` 取本地化文案**，不把 `message` 显示给用户。`code` 的全集定义在 `packages/core/schema.ts`，两个语言文件都必须为每个 `code` 提供文案。请求体用 `packages/core/schema.ts` 的 zod schema 校验。

**身份**

| 方法与路径 | 说明 |
| --- | --- |
| `POST /auth/guest` | 请求体 `{ locale: "zh-CN" \| "en" }`，用于生成默认昵称。建访客并种 Cookie；已有有效 Cookie 时直接返回当前用户 |
| `POST /auth/register`（M12） | `{ username, password, nickname? }`。用户名 3–24 位 `[a-zA-Z0-9_-]`，不区分大小写唯一；密码 ≥ 8 位。访客就地升级并保留其行程；重名返回 409 `USERNAME_TAKEN` |
| `POST /auth/login`（M12） | `{ username, password }`。校验通过后自动合并当前访客行程并种新 Cookie；失败统一返回 401 `INVALID_CREDENTIALS` |
| `POST /auth/logout`（M12） | 清除 `ra_session` Cookie |
| `GET /me` | `{ id, username: string \| null, isGuest: boolean, nickname, color }` |
| `PATCH /me` | 改昵称（1–20 字） |
| `POST /me/transfer` | `{ token, url, expiresAt }` |
| `POST /auth/transfer/:token` | 接管身份 |

**行程**

| 方法与路径 | 说明 |
| --- | --- |
| `GET /trips` | 我参与的行程，按 `last_opened_at` 倒序。每项：`id, title, regionName, dayCount, stopCount, role, updatedAt` |
| `POST /trips` | `{ title, region: { name, lat, lng } }`。同一事务内：建 `trips`、建 owner 成员、用 `createTripDoc()` 生成初始文档（`meta` + 一个 Day 1）存入 `trip_docs`。返回 `{ id }` |
| `GET /trips/:id` | `{ id, title, role, editUrl?, viewUrl? }`（两个邀请地址只给 owner 和 editor）。同时更新 `last_opened_at` |
| `PATCH /trips/:id` | owner 改标题（同步写入文档的 `meta.title`，见 §6.5） |
| `DELETE /trips/:id` | owner 软删除 |
| `POST /trips/:id/leave` | 非 owner 退出行程 |
| `POST /trips/:id/duplicate` | 复制为自己的新行程（任何成员可用） |
| `POST /trips/:id/share/rotate` | owner 重置两个 token，旧链接失效 |
| `POST /join/:token` | 见 §6.2 |
| `GET /trips/:id/ws-token` | 返回 5 分钟有效的 JWT `{ uid, tripId, role }`，供 WebSocket 鉴权 |

**地理服务（代理腾讯 WebService，见 §6.4）**

| 方法与路径 | 说明 |
| --- | --- |
| `GET /geo/suggest?q=&region=&lat=&lng=` | 关键词联想。返回 `Place[]`（最多 10 条） |
| `GET /geo/reverse?lat=&lng=` | 逆地址解析。返回一个 `Place`（优先最近的 POI 名称，否则推荐地址） |
| `POST /geo/resolve-batch` | `{ lines: string[]（≤30）, region }` → `[{ line, candidates: Place[]（≤3） }]` |
| `GET /geo/regions?q=` | 城市搜索，用于新建行程时选城市。返回 `{ name, lat, lng }[]` |

`Place = { id, name, address, lat, lng, category?, source }`。

**路程**

| 方法与路径 | 说明 |
| --- | --- |
| `POST /route/legs` | `{ mode, points: LatLng[]（有序，2–41 个） }` → `{ legs: [{ distanceM, durationS, source }] }`，`legs.length = points.length - 1`。保留 M4 已实现的轻量数字接口，供非当前天摘要按需使用；`source` 为 `"road"` 或 `"estimate"`，不表示拥有道路几何 |
| `POST /route/path`（M6 新增） | `{ mode, points: LatLng[]（有序，2–41 个） }` → `{ legs: PathLeg[] }`（定义见下方），每一项对应输入的一个相邻有向点对，数量严格为 `points.length - 1`，包括失败项。一次前端请求由服务端按相邻对查缓存 / 调用路线规划 |
| `POST /route/optimize` | `{ mode, points: [{ id, lat, lng }]（当前顺序，3–40 个）, lockStart, lockEnd }` → `{ order: id[], before: { distanceM, durationS }, after: { … }, improved: boolean, source }`。前后数字来自同一份代价矩阵，不附带路径几何 |

`PathLeg` 的共享 zod 判别联合（落在 `packages/core/schema.ts`；路径均为 GCJ-02、6 位小数）：

```ts
interface PathGeometry {
  path: LatLng[]                    // 有效坐标至少 2 个；mock 是测试几何，不宣称可通行
  distanceM: number
  durationS: number
  fetchedAt: number                 // 毫秒；本次规划数据的获取时间
  expiresAt: number                 // 毫秒；客户端不得把过期数据当作新规划
}
type PathLeg =
  | (PathGeometry & { geometrySource: "road"; source: "road" })
  | (PathGeometry & { geometrySource: "mock"; source: "estimate" })
  | {
      geometrySource: "unavailable"
      path: null                    // 前端自己生成示意线，服务端不把弧线包装成道路
      distanceM: number
      durationS: number
      source: "road" | "estimate"   // 可复用有效矩阵缓存；否则用估算，不额外扣矩阵额度
      reason: "quota" | "no_route" | "upstream" // 机器码；不透传上游 message
    }
```

- 每个成功项的 `path`、距离、耗时、时间戳必须来自**同一次**规划响应及其缓存，不可拼接矩阵数字和另一次规划的几何；校验非负有限数值及 `fetchedAt < expiresAt`。
- 单段无结果、超时、响应无效或额度用尽时保留该项并降级，其余可用段照常返回（200）；既不能把整天标为成功道路，也不能因为失败而把相邻两段跨接。`401/429/5xx` 等整个请求失败时，前端走本地示意降级（§7.5）。
- 所有路程接口均需有效访客身份；路径接口不接收任意上游 URL，不扩展为公共代理。保留 64 KB 请求体限制。

**其他**：`GET /health` → `{ ok: true, version }`。

**限流**（按 `uid`，内存滑动窗口即可）：`suggest` 60 次/分钟，`reverse` 60 次/分钟，`resolve-batch` 6 次/分钟，`legs` 60 次/分钟，`path` 12 次/分钟，`optimize` 12 次/分钟。超限返回 429。`path` 的一次请求最多涉及 40 个上游点对任务（不含重试），必须另经 §6.4 的全局调度与逐次额度预留，不能只限前端请求数。

### 6.4 地理服务提供方

接口（`apps/server/src/geo/provider.ts`）：

```ts
interface GeoProvider {
  readonly kind: "mock" | "tencent"
  suggest(q: string, opts?: { region?: string; near?: LatLng }): Promise<Place[]>
  reverse(p: LatLng): Promise<Place>
  regions(q: string): Promise<{ name: string; lat: number; lng: number }[]>
  matrix(mode: TravelMode, from: LatLng[], to: LatLng[]): Promise<Cell[][]>  // Cell = { distanceM, durationS }
  route(mode: TravelMode, from: LatLng, to: LatLng, opts?: { signal?: AbortSignal }): Promise<{
    path: LatLng[]
    distanceM: number
    durationS: number
  }> // M6：一个有向点对的一条推荐路径；异常交给 GeoService 逐段降级
}
```

两个实现：

- **`mock.ts`**（`GEO_PROVIDER=mock`，默认）：内置一份夹具数据，至少覆盖成都、上海两个城市各 30 个知名地点（名称、地址、坐标、类别）；`suggest` 做子串匹配；`reverse` 返回最近的夹具地点或"地图上的点"；`matrix` 用 §7.3 的估算公式。M6 的 `route` 返回按 mode 和有向坐标确定的带转折夹具（不能仍只是 `arcPath`），并从该夹具计算距离 / 估算时间；传给前端时标 `geometrySource="mock"`、`source="estimate"`，显示“示例路线”。无匹配点对时用确定性的合成折线；不得声称它真实沿道路。结果确定、不联网；测试可注入延迟、无路线、单段失败和额度耗尽。
- **`tencent.ts`**（`GEO_PROVIDER=tencent`）：调用腾讯 WebService API。
  - 关键词联想：`GET https://apis.map.qq.com/ws/place/v1/suggestion`（`keyword`、`region`、`location`）
  - 逆地址解析：`GET https://apis.map.qq.com/ws/geocoder/v1/`（`location=lat,lng`、`get_poi=1`）
  - 批量距离：`https://apis.map.qq.com/ws/distance/v1/matrix`（`mode`、`from`、`to`；坐标格式 `lat,lng`，多个用 `;` 分隔）。限制：起点数 × 终点数 ≤ 625，单侧 ≤ 50。**计量按起终点对数算，不按请求次数算。**
  - 城市搜索：`GET https://apis.map.qq.com/ws/district/v1/search`（`keyword`）。
  - **路线规划（M6；M13 扩展公交）**：
    - 驾车 / 步行 / 骑行：`GET https://apis.map.qq.com/ws/direction/v1/{driving|walking|bicycling}/`，`from` / `to` 为 `lat,lng`。只取第一条有效推荐方案；驾车明确用 `policy=LEAST_TIME`、`get_mp=0`、`get_speed=0`、`no_step=1`，步行 / 骑行不传驾车专属参数。
    - **公交 / 地铁换乘（v2.0 M13）**：`GET https://apis.map.qq.com/ws/direction/v1/transit`，`from` / `to` 为 `lat,lng`，`policy=LEAST_TIME`。只取第一条有效换乘方案，解析 `steps` 中的 `WALKING` 与 `TRANSIT`（含 `lines[0].title`、`vehicle`、`color`、`station_count`、起止站名与各段 `polyline`），在 `PathLeg` 中附带可选 `transitSteps` 供前端渲染官方线路色与换乘胶囊；步行接驳段与乘车段各自保留解码后坐标。
    - 四种方式统一按相邻有向点对请求，不依赖途经点能力，不调用付费的 `waypoint_order=1`。驾车多途经点合批留待有真实用量依据时优化。
  - **签名是必须的**（这个 Key 不带签名会返回 `status: 111`）。全部用 GET 请求，签名算法已实测通过：
    1. 把所有请求参数（含 `key`，不含 `sig`）按参数名升序排列，拼成 `k1=v1&k2=v2`，**值用原文，不做 URL 编码**。
    2. `sig = md5( 路径 + "?" + 上一步的串 + SK )`，取 32 位小写十六进制。路径例如 `/ws/place/v1/suggestion`、`/ws/geocoder/v1/`（注意这个路径末尾有斜杠，签名里也要带）。
    3. 实际发出的 URL 里参数值要做 `encodeURIComponent`，最后追加 `&sig=...`。
  - 2026-12-06 用真实 Key 实测到的返回结构（据此写解析和测试夹具）：
    - 联想：`{ status: 0, count, data: [{ id, title, address, category, location: { lat, lng }, adcode, province, city, district }] }`。默认一次返回很多条，请求时加 `page_size=10`。
    - 逆地址解析：`{ status: 0, result: { address, formatted_addresses: { recommend, rough }, pois: [{ id, title, location: { lat, lng } }] } }`。名称优先取 `pois[0].title`，没有则取 `formatted_addresses.recommend`。
    - 批量距离：`{ status: 0, result: { rows: [{ elements: [{ distance, duration }] }] } }`，`distance` 单位米，`duration` 单位秒。
    - 城市搜索：`{ status: 0, result: [[{ id, name, fullname, level, location: { lat, lng } }]] }`（`result` 是二维数组，取第一个数组）。
  - **路线响应依据官方文档核对，尚不是本项目真密钥验收结果**：`{ status: 0, result: { routes: [{ distance, duration, polyline }] } }`。三种方式的 `distance` 均为米，`duration` 均为**分钟**，适配层乘 60 后统一成 `durationS`；矩阵接口的 `duration` 是秒，不得共用错误的转换。
  - `polyline` 是数值数组 `[lat0,lng0,Δlat1,Δlng1,…]`，**不是 Google encoded polyline 字符串**。复制后从 `i=2` 起依次执行 `coords[i] = coords[i-2] + coords[i] / 1_000_000`，再两两组为 `{lat,lng}`。校验长度为偶数、至少两点、数值有限、坐标有效，最终保留 6 位小数；不得修改原响应夹具。解码失败按单段 `upstream` 降级。
  - 官方说明起终点会吸附到附近道路。M6 只传坐标，不擅自选择入口或把道路端点拉到 POI 中心；末端差异按 §7.4 展示。步行 / 骑行过短、过长或无法吸附时可能没有路线，按官方状态码映射 `no_route`，不得捏造可通行路径。
  - 腾讯返回 `status` 非 0 时：`120`（每秒超限）退避重试一次；`121`（当日额度用尽）抛出 `QuotaExceeded`；其余记录日志并抛出 `UpstreamError`。状态码含义以官方"状态码说明"为准。

**缓存**（`cache.ts`，查表 `geo_cache` / `leg_cache`，外加进程内 LRU 500 条；所有键包含 provider，mock / 腾讯隔离）：

| 类型 | 键的规范化 | 有效期 |
| --- | --- | --- |
| suggest | 关键词去首尾空格并转小写 + region + near（若有，5 位小数） | 7 天 |
| reverse | 坐标取 5 位小数 | 30 天 |
| 距离对（矩阵，`leg_cache`） | mode + 有向起终点各取 5 位小数；M6 升级缓存版本，不复用 M4 的旧 30 天数据 | M6 起：驾车 15 分钟，步行 / 骑行 24 小时 |
| 路径及同源数字（`geo_cache` 的 `route-path`） | provider + 解码 / 缓存版本 + mode + 固定策略 + 有向起终点各取 **6 位小数** | 驾车 15 分钟，步行 / 骑行 24 小时；geometry 与数字同生效 / 同过期 |

- 上述 TTL 是应用的保守缓存策略，不是实时 ETA 保证；应在地图服务授权允许的范围内缓存。路径用 6 位小数，避免相近入口或道路两侧的点误命中。A→B 与 B→A 不共享，出行方式不能混用。
- 复用 `geo_cache` 保存带版本的路径 JSON，无需为路径新增协同字段或数据库表。矩阵数据和路径数据**不互相覆盖**；请求 `/route/legs` 时可先复用有效的路径同源数字，再查矩阵缓存。
- 只缓存校验成功的规划结果；降级结果不写成道路缓存。相同路径键的在途请求服务端 single-flight 合并，避免协作者重复消耗；某个调用者取消不能中断仍有其他调用者等待的共享请求。
- 定期清理过期路径项；路径 LRU 除条数还设 16 MiB 的序列化大小预算。单段上游响应最多 2 MiB、解码最多 50,000 点；整天 JSON 响应最多 4 MiB（均可在实现压测后记录调整）。超限段降级并记录原因，不简单截断路线，不用大幅抽稀把道路画穿建筑；末端、转弯和几何误差需有测试。

**配额保护与降级**（`quota.ts`）：

- 距离服务按“起终点对数”累加；路线规划按实际上游请求次数（含重试）累加，分别记 `route:driving`、`route:walking`、`route:bicycling`、`route:transit`（M13 新增），使用 §14 的独立预算。并发前先原子预留，不因并发穿透日上限；命中缓存 / 合并到既有请求不重复扣额度。
- **公交换乘排序与缓存说明（M13）**：腾讯批量距离矩阵不支持公交，因此 `mode === "transit"` 时：`/route/optimize` 直接使用 §7.3 的估算矩阵（标 `source: "estimate"`）；`/route/path` 走腾讯 `/ws/direction/v1/transit` 并按 15 分钟 TTL 缓存到 `geo_cache`；mock 模式下返回确定性的“步行 + 轨交 + 步行”三段式夹具，带官方测试色与换乘摘要。
- 路径请求共享进程级队列：默认最多 2 个上游请求并发、所有方式合计每秒最多启动 1 个（按控制台确认值调整）；不对一天 39 段直接 `Promise.all`。单次上游超时 8 秒，`/route/path` 总预算 60 秒，前端该接口超时 65 秒；排队超过总预算的项标 `upstream` 降级。加载不锁住地图或编辑器，不承诺路径网络时间包含在排序预览动画中。
- 调用者离开、切天或顺序失效时撤销订阅，停止无订阅者的排队任务；已发出的请求可能仍计费，需靠前端防抖与服务端合并避免浪费，不能把取消当作额度退还。
- `suggest` / `reverse` / `resolve-batch` 额度用尽：503，`code="GEO_QUOTA"`。前端提示“今日搜索额度已用完，仍可在地图上直接点选”。
- `legs` / `optimize` 的矩阵不可用：回退估算，`source="estimate"`，数字前加“≈”。
- `path`：先用有效缓存；剩余缺失段的路线额度不足时标 `reason="quota"`，无路线标 `no_route`，上游失败标 `upstream`。单段无路线不影响其他段；额度耗尽停止该方式剩余上游调用。只复用已存在的有效矩阵数字，否则本地估算；不要为了降级再触发一轮矩阵请求。权限、错误码和异常日志沿用 §6.6，不记录带签名的 URL。
- 降级返回不触发自动重试风暴：前端退避 60 秒，手动“重试”仍受服务端限流 / 队列限制；额度耗尽不自动轮询，当天不再发同方式的新上游路线请求，次日或配置恢复后才能重新取用。

### 6.5 实时协同（Hocuspocus）

- WebSocket 路径 `/collab`，与 HTTP 同端口。用 Hocuspocus 4 提供的方式把它挂到 Node HTTP 服务的 upgrade 事件上（具体 API 查其文档）。
- **鉴权**：客户端 provider 的 `token` 用函数形式，每次连接前调 `GET /api/trips/:id/ws-token` 取新 token。服务端在鉴权钩子里校验 JWT、确认 `documentName === "trip:" + tripId`、成员关系仍然有效；`viewer` 把连接设为只读。
- **加载 / 存储**：从 `trip_docs.state` 读；存储钩子（Hocuspocus 默认带防抖）写回 `state`，同时用 `toSnapshot()` 算出 `title`、`day_count`、`stop_count` 回写 `trips`，并更新 `updated_at`。
- **保护**：单条消息超过 256 KB 或文档超过 1 MB 时断开连接并记录日志。
- **标题同步**：`PATCH /trips/:id` 改标题时，服务端通过 Hocuspocus 的直连文档能力写 `meta.title`，保证在线客户端也收到。实现困难时退而求其次：前端直接改文档里的 `meta.title`（owner 才显示编辑入口），由存储钩子回写表。两种做法二选一，记录在 PROGRESS.md。
- **在场信息**（awareness）每个客户端广播：

```ts
{ user: { id, name, color }, selectedStopId: string | null, draggingStopId: string | null }
```

### 6.6 安全清单

- 服务端 Key、JWT 密钥只从环境变量读取；`env.ts` 启动时校验，缺失必需项直接退出。
- 浏览器 Key 会暴露在前端，靠腾讯控制台的域名白名单限制使用。
- 所有写接口校验成员角色；行程 id 和 token 均为不可枚举的随机串。
- 请求体大小上限 64 KB；`resolve-batch` 每行截断到 60 字。
- 站点名称、备注按纯文本渲染，不使用 `dangerouslySetInnerHTML`。
- 生产环境前后端同源，不开 CORS。
- 日志不记录 token、Cookie 和完整坐标串。

---

## 7. 核心算法（全部在 `packages/core`，必须有单元测试）

### 7.1 顺序键（`rank.ts`）

封装 `fractional-indexing`：

```ts
rankBetween(before: string | null, after: string | null): string
ranksFor(n: number): string[]          // 生成 n 个递增键，用于 applyOrder
```

测试：任意多次在两键之间插入后顺序正确；`ranksFor(40)` 严格递增。

### 7.2 排序求解器（`tsp.ts`）

```ts
solveOrder(input: {
  n: number
  cost: number[][]            // cost[i][j] = 从第 i 个点到第 j 个点的耗时（秒），可不对称
  lockStart: boolean          // true：下标 0 必须在首位
  lockEnd: boolean            // true：下标 n-1 必须在末位
}): { order: number[]; total: number }
```

- 求的是**开放路径**（不回到起点）。
- `n ≤ 13`：Held-Karp 动态规划求精确解。起点不锁定时枚举所有起点（等价于加一个到各点代价为 0 的虚拟起点）；终点锁定时只取以 `n-1` 结尾的状态。
- `14 ≤ n ≤ 40`：从每个允许的起点各做一次最近邻构造，再用 2-opt 与 Or-opt 改进到收敛，取最优。因为代价矩阵不对称，2-opt 翻转片段后要重新计算片段内的代价，不能只算两端。求解器必须是确定性的（不用随机数）。
- 返回前与输入顺序比较：新总代价不低于原顺序的 99.5% 时，返回原顺序（视为没有改进）。

测试：

- `n ≤ 8` 的随机矩阵（固定种子生成）上，与暴力枚举结果一致，四种锁定组合都测。
- 结果永不劣于输入顺序；锁定的首末位不变；`order` 是 `0..n-1` 的一个排列。
- `n = 40` 在 1 秒内完成。

服务端 `/route/optimize` 的流程：

1. `n ≤ 25`：取完整的 n×n 代价矩阵。先查 `leg_cache`，缺失的对数超过 0 就整体调用一次矩阵接口并把所有结果写入缓存。
2. `n > 25` 或矩阵接口不可用：用估算矩阵，`source = "estimate"`。
3. 调 `solveOrder`，算出前后两种顺序的总距离和总时间，返回。
4. **排序矩阵与展示路径分开**：求解过程中不取 n×n 条路线几何。新顺序提交后，才为实际相邻的 n−1 对请求 `/route/path`；超过 25 点只影响排序矩阵来源，不禁止 40 站的真实路径展示。
5. `before` / `after` 必须用同一份矩阵比较。矩阵无效或不足以构成有效解时，整体退回估算矩阵，不能把不可达的哨兵值当成正常耗时。结果提示表达“预计节省”；若只缩短耗时但增加距离，不显示“少走”或负的节省距离。后续界面合计以显示路径的同源数字为准，不能把新路径的合计与旧矩阵的合计相减当作排序收益。

### 7.3 距离估算（`geo.ts`）

无真实数据时的兜底，也用于拖拽过程中的即时显示：

| 方式 | 绕行系数 | 平均速度 |
| --- | --- | --- |
| driving | 1.4 | 30 km/h |
| walking | 1.25 | 4.8 km/h |
| bicycling | 1.3 | 13 km/h |
| transit | 1.35 | 22 km/h |

`distanceM = haversine × 绕行系数`，`durationS = distanceM / 速度`。

### 7.4 路线的画法（M6：道路路径为主，弧线为辅）

**默认展示**

- 路线查看目标 = `focusedDayId` → 有效 `activeDayId` → 第一天。只有该天自动请求道路路径；切换天后取新目标，不预取所有天。0 / 1 个站点及候选池均不请求、不画路线。其余天标记保留；已有匹配缓存的路径淡化保留，无缓存时用淡化的虚线概览。
- 当前天有道路几何的段画实线，按输入顺序连接各相邻站点对应的规划路径，不再平滑成贝塞尔弧线。方向箭头沿实际道路走；颜色和编号仍按 DESIGN §4.2。往返重叠是路网事实，不为“分开线条”偏移道路坐标。
- 只有本地拖拽 / 排序预览、加载未命中、不可用段及非当前天的概览使用 `arcPath`；这些线统一虚线、无方向箭头，带“示意连线”说明。真实几何用实线，不能仅靠颜色区分。mock 路径必须标“示例路线”，不冒充真路网。
- **不补造道路末端**：地图站点坐标不变。路径端点与站点相差超过 10 米时，另画中性点状“位置连接”并提示“道路端点与地点之间为示意连接”；不带方向箭头、不计入规划距离 / 时间、不代表可步行或驾车。相邻两段吸附点不一致时不实线直连。重合点不调用上游：用 `no_route` 的示意状态、0 距离 / 时间；不伪造道路绕行。
- 路径只是某次算路结果，不保证入口开放、实际可达或实时路况；出发仍用 M7 的地图 App 导航。路线规划次数可由缓存、仅取当前天和增量复用控制，**不再以“个人配额一定承受不了”为不做依据**；真实额度以控制台为准。

**弧线保留用途**（`packages/core/geo.ts`，已有实现可复用）：

```ts
arcPath(a: LatLng, b: LatLng, opts?: { bulge?: number; samples?: number }): LatLng[]
```

在 Web 墨卡托平面上取 a、b 的中点，沿“从 a 看向 b 的右手侧”偏移 `bulge × |ab|`（默认 0.12）得到控制点，按二次贝塞尔曲线采样 `samples` 个点（默认 24），再转回经纬度。两点距离小于 30 米时直接返回直线。该函数**不推断路网**，不得把结果标成 `road`。

### 7.5 路段与路径数据的取用（前端）

1. **当前天只走 `/route/path`**：它同时带回 geometry 与数字，不并行再请求同一天 `/route/legs`。非当前天的列表摘要先用有效缓存 / 估算；用户展开该天时可防抖请求轻量 `/route/legs`，但不因一次协同更新而把 30 天都请求一遍。变成当前天时取消无用的 legs 请求。
2. **400ms 防抖**：加点、删除、跨天移动、方式切换、撤销 / 重做、协同变更都会重新派生“有向相邻对 + mode”。未变的有效路段按键复用；变化的缺失段立即显示示意线和估算数字，然后请求。服务端只调用缺失的相邻对；前端整天参数重发不等于重新算全部段。
3. **拖拽零请求**：拿起时取消本地旧订阅，整个拖拽期间禁用 legs/path 查询。受影响天按预览顺序画虚线弧线、显示估算数字；标记颜色在落下前保持原天。有效放下后再防抖；取消时恢复当前文档和有效缓存，不为了取消专门重算。
4. **身份与竞态**：前端维护指纹 `tripId + dayId + mode + 有序(stopId, lat, lng)` 与请求代次。切天、删天、方式切换、编辑、撤销或卸载时取消订阅；响应应用前再次验证指纹。即使网络不能取消，旧响应也不能覆盖新路线；逐对缓存可以复用，但不能复活已删除站点或旧顺序。其他人修改数据遵循相同规则。
5. **缓存分层**：Query key 为 `["route-path", mode, 固定策略版本, 有向坐标串(6位)]`；每段缓存键同服务端，UI 指纹另含 stopId。只在有效期内复用。使用服务端 `expiresAt` 限定新鲜期、成功数据不无限 `staleTime`，也不为实时路况定时轮询；重新进入 / 切天 / 修改时按 TTL 取用。`legs` 的 query key 保留 mode 与有向坐标串（5 位），新鲜期遵守 §6.4。含降级的结果按 60 秒重试窗口处理，不缓存成成功道路。
6. **数字与形状同源**：任何仍在显示的实线路段（包括其他天的有效缓存概览）都使用其 PathLeg 的 distance/time，后到的 `/route/legs` 不能覆盖它。新结果的形状和数字同一次状态更新。path 未就绪时可用有效缓存的矩阵数字，但必须保留“路径未就绪 / 示意”状态；数字 `source="road"` 不能反推有道路几何。合计中任何一段为估算就加“≈”；若全部是路网数字但有段无几何，合计不必加“≈”，仍标“部分示意”。Day 标签和手机摘要沿用同一合计。
7. **过期 / 离线 / 部分失败**：只保留与当前相邻对及 mode 匹配的数据；有效已缓存路径仍可显示。过期但完全匹配的旧路径可淡化保留并标“已缓存 · 待更新”，其距离 / 时间及合计加“≈”，不当作本次成功；顺序已变化的旧段不得继续画。无可用几何的段画虚线；一次返回允许实线与虚线并存，状态在当前天汇总，不连续弹 39 条 Toast。退出页面或切换目标后不自动飞图。
8. **排序两阶段**：点击时将被排序的天设为活动天并聚焦，捕获站点顺序 / 坐标、mode 与首末锁定指纹；求解返回后和动画写入前都核对。相关内容被其他协作者修改则取消应用并本地化提示，不覆盖对方。按 DESIGN §5.3 用临时虚线预览动画，末尾一次 `applyOrder`；之后独立取道路路径。几何到达用 `dur.base` 淡入替换，禁止把旧道路逐点拉扯成新道路。网络失败不撤销已经完成的排序。
9. **看全部与视野**：“看全部”是相机操作，不触发所有天规划。框选当前天 / 全部时，包含站点和已匹配的已加载路径，避免道路绕行被裁掉；没有几何时先框站点，异步结果不自动二次抢相机。主题、语言、地图平移 / 缩放不触发路线请求；只更新样式、箭头或投影。

路径获取及动画均不阻塞备注编辑、地图操作或导航；可用性标识与重试入口见 DESIGN §4.2、§4.9、§7。

---

## 8. 地图适配层（前端）

`apps/web/src/features/map/adapters/types.ts`：

```ts
interface MapAdapter {
  mount(el: HTMLElement, init: { center: LatLng; zoom: number; theme: "light" | "dark" }): Promise<void>
  destroy(): void
  setTheme(theme: "light" | "dark"): void

  /** 被面板或抽屉遮住的边距，flyTo / fitBounds 要把目标放进未被遮挡的区域 */
  setPadding(p: { top: number; right: number; bottom: number; left: number }): void
  flyTo(t: { center?: LatLng; zoom?: number; bounds?: LatLng[] }, o?: { duration?: number }): void
  getZoom(): number

  /** 声明式：传入全量，适配器按 id 做增删改 */
  setMarkers(markers: MarkerSpec[]): void
  setRoutes(routes: RouteSpec[]): void
  /** 仅让示意弧线预览在 duration 毫秒内变形；道路几何只能切换 / 淡入 */
  animateRoutesTo(routes: RouteSpec[], o: { duration: number }): Promise<void>

  on(e: "click",       h: (ev: { latLng: LatLng; poi?: { name: string; latLng: LatLng } }) => void): () => void
  on(e: "markerClick", h: (ev: { id: string }) => void): () => void
  on(e: "dayTagClick", h: (ev: { dayId: string }) => void): () => void
  on(e: "viewChange",  h: () => void): () => void

  project(p: LatLng): { x: number; y: number } | null   // 相对地图容器的像素坐标，用于定位浮层
}

/** 一天的三个颜色，取自 DESIGN.md §2.4，已按当前主题解析成具体色值 */
interface DayTone {
  fill: string                   // --day-N：标记、路线、Day 标签的底
  on: string                     // --day-N-on：底上的文字（深字或白字）
  edge: string                   // --day-N-text：标记和路线的 1px 外缘
}

interface MarkerSpec {
  id: string
  position: LatLng
  kind: "stop" | "pool" | "preview"
  label?: string                 // 站点序号
  tone?: DayTone                 // kind="stop" 时必填
  dayTag?: string                // 该天第一站才有：Day 标签的文字，例 "Day 2 · 12.6 km"
  selected?: boolean
  dimmed?: boolean               // 不属于当前聚焦的天
  peerColor?: string             // 被其他协作者选中时的描边色
}

interface RouteSpec {
  id: string                     // 稳定的几何分组 id；同一天可拆成多个样式 / 路段组
  dayId: string                  // 与标记 / 聚焦态关联，不从 id 反推
  tone: DayTone
  kind: "road" | "schematic" | "connector" | "mock"
  dimmed?: boolean
  arrows?: boolean               // 仅当前天有效 road / mock 线；不可因颜色不匹配直接省略
  paths: LatLng[][]              // 每项独立绘制，不跨段自动连通；road 是解码路径，schematic 才用 arcPath
}
```

M6 按 `kind` 拆开同一天的道路、失败示意段与末端连接，同一天部分失败时不可整天共用“成功”样式。`dimmed` 也用于过期缓存线；状态说明由 React 层依据 PathLeg / 缓存元数据生成，不放进地图 SDK。已有 M3/M4 的 `revealLastSegment` 等增量选项需改为按 dayId 定位对应末段，不能依赖 `RouteSpec.id === dayId`；逐组 diff 保持稳定 id。`animateRoutesTo` 只接收固定采样数的 schematic 预览；腾讯路径的点数不固定，不套用其插值算法。

**标记的外观由前端统一生成**：`markerDom.ts` 导出 `createMarkerEl(spec)` / `updateMarkerEl(el, spec)`，只用 DOM 和 CSS 类（样式见 DESIGN.md §4.2）。两个适配器都调用它，保证外观一致。

**`mock` 适配器**（默认，`VITE_MAP_PROVIDER=mock`）：一个带网格背景的 `div`；用 Web 墨卡托公式自己做投影；支持鼠标 / 触摸拖动平移和滚轮 / 双指缩放（够用即可，不追求惯性）；标记是绝对定位的 DOM；路线是一层 SVG，支持真实 / 示例几何、虚线示意、点状连接和方向箭头。`animateRoutesTo` 只对示意弧线用 `requestAnimationFrame` 做线性插值加缓动，road / mock 几何直接按原形状切换或淡入。点击空白处触发 `click`（不带 `poi`）。

**`tencent` 适配器**（`VITE_MAP_PROVIDER=tencent` 且有 `VITE_TENCENT_MAP_KEY`）：

- 动态插入脚本 `https://map.qq.com/api/gljs?v=1.exp&key={KEY}` 加载 SDK，只在进入行程页时加载。
- 地图：`TMap.Map`，`viewMode: "2D"`，关闭默认控件（缩放、比例尺、旋转等控件用我们自己的按钮），`mapStyleId` 取环境变量里的白天 / 黑夜样式 ID；切主题时调用设置样式 ID 的方法。
- 标记：用 `TMap.DOMOverlay` 的子类承载 `createMarkerEl` 生成的元素，这样样式和动画完全由 CSS 控制。
- 路线：`TMap.MultiPolyline`，按 `kind` / dimmed / tone 分样式（色值、实线 / 虚线 / 点线见 DESIGN §4.2）。`road` 直接绘制路径坐标，保持道路形状；异步更新用淡入或直接切换，不逐帧变形道路。`animateRoutesTo` 仅用于固定采样的示意弧线；段数不同时补齐较少的一方再插值，动画结束后删除预览。
- 箭头：当前天的有效道路路径必须有方向指示。优先使用官方 `showArrow` / `arrowOptions`，不传不存在的颜色字段。文档只列出 width / height / space / animSpeed：原生箭头颜色不可调时，两主题都允许使用其静态默认色，需保证辨识度；5px 线上按实测缩小图标或在适配层加轻量屏幕空间箭头。不能延续 M4 的“因主题颜色不符而省略”作为 M6 完成态。示意 / 末端连接 / dimmed / 过期线不画箭头。
- `click` 事件：腾讯地图在点到底图 POI 时事件对象里带 `poi`，原样透传。这样点选 POI 不消耗逆地址解析配额。
- `setPadding`：用地图的视野偏移 / `fitBounds` 的 `padding` 选项实现。
- **深度自定义图层（v2.0 M14）**：在 `MapAdapter` 上扩展轻量声明式方法 `setOverlays(opts: { walkRingCenter?: { position: LatLng; radiusM: number; color: string } | null; showTraffic?: boolean; crossDayArcs?: LatLng[][] })`：
  - 腾讯适配器使用 `TMap.MultiCircle` 渲染 500m 步行可达圈、`TMap.TrafficLayer` 控制实时路况开关、`TMap.MultiPolyline` 渲染跨天虚弧线。
  - mock 适配器用 SVG `<circle>` 与 `<path>` 渲染步行圈与跨天弧线，并记录 `showTraffic` 状态到 `__raMap` 供自动化测试断言。
- 以上类名和选项是意图说明，实现前逐项对照腾讯 JavaScript API GL 的参考手册。

选择逻辑放在 `features/map/adapters/index.ts`：有 Key 且 provider 为 `tencent` 时用腾讯，否则用 mock，并在控制台提示一次当前使用的适配器。

---

## 9. 导航唤起（`packages/core/nav.ts` + `apps/web/src/features/nav/`）

### 9.1 链接生成

```ts
type NavApp = "amap" | "baidu" | "tencent"
buildNavLinks(app: NavApp, dest: { name: string; lat: number; lng: number }, mode: TravelMode,
              opts: { tencentReferer: string }): { scheme?: string; web: string }
```

目的地坐标一律直接传 GCJ-02，三家都支持，**不做坐标转换**。起点一律不传，由地图 App 用当前定位。

| App | `web`（任何环境都能打开） | `scheme`（手机上直接拉起 App） |
| --- | --- | --- |
| 高德 | `https://uri.amap.com/navigation?to={lng},{lat},{name}&mode={car\|walk\|ride}&src=routeatlas&callnative=1` | 不需要；这个网页链接带 `callnative=1` 时自己会尝试拉起 App |
| 百度 | `https://api.map.baidu.com/marker?location={lat},{lng}&title={name}&content={name}&output=html&coord_type=gcj02&src=webapp.routeatlas.web` | `baidumap://map/direction?destination=name:{name}\|latlng:{lat},{lng}&coord_type=gcj02&mode={driving\|walking\|riding}&src=webapp.routeatlas.web` |
| 腾讯 | `https://apis.map.qq.com/uri/v1/routeplan?type={drive\|walk\|bike}&to={name}&tocoord={lat},{lng}&referer={referer}` | `qqmap://map/routeplan?type={drive\|walk\|bike}&fromcoord=CurrentLocation&to={name}&tocoord={lat},{lng}&referer={referer}` |

坑点（都要有单元测试）：

- **经纬度顺序**：高德是"经度,纬度"，百度和腾讯是"纬度,经度"。
- 百度的网页版路线接口要求必须传起点，所以网页兜底用"地图标点"接口，用户在页面上点"到这去"。
- 腾讯网页版 `type` 不支持 `bike` 时退回 `walk`（实现前核对其 URI API 文档）。
- 名称先去掉 `|`、`;`、`,`、`&`、`=` 和换行，再做 `encodeURIComponent`；超过 30 字截断。
- `referer` 用浏览器 Key（腾讯要求）；没有 Key 时用字符串 `routeatlas`。
- 高德网页链接最多带 1 个途经点，这是"逐站唤起"而不是"整条路线一次导入"的原因。

### 9.2 唤起流程（`launch.ts`）

1. 判断环境（`lib/platform.ts`，解析 UA）：`desktop` / `ios` / `android` / `harmony`，以及是否在微信、QQ、钉钉、微博等内置浏览器里。
2. **桌面**：新标签页打开 `web`。同时弹出一个小浮层，显示该站点的二维码（内容是 `web` 链接），提示"用手机扫码导航"。
3. **手机，内置浏览器内**：这些环境会拦截 scheme。直接打开 `web`；另外首次出现时提示"在系统浏览器中打开可直接拉起地图 App"。
4. **手机，系统浏览器**：有 `scheme` 时先 `location.href = scheme`，并启动 1800ms 定时器；期间若页面变为不可见（`visibilitychange`），说明 App 已拉起，取消定时器；否则定时器到点后打开 `web`。没有 `scheme`（高德）时直接打开 `web`。

### 9.3 偏好

- `localStorage` 键 `ra.navApp`。未设置时，点"去这里"弹出选择面板（三个 App 图标 + "记住我的选择"开关，默认开）。
- 已设置后单击直达。切换入口：桌面端按钮旁的下拉箭头；手机端长按按钮。

---

## 10. 前端架构

### 10.1 路由

| 路径 | 页面 |
| --- | --- |
| `/` | 首页。有行程时显示"我的行程"；没有时显示引导区和"新建行程" |
| `/auth` | 独立登录 / 注册页（M12；支持可选 `?mode=login\|register` 与安全同源 `?next=` 回跳；桌面/平板横屏左右分栏，平板竖屏/手机单栏） |
| `/trip/:tripId` | 行程编辑器（核心页面） |
| `/trip/:tripId/go` | 出行执行模式（M9） |
| `/join/:token` | 加入行程，成功后跳转 |
| `/transfer/:token` | 接管身份，成功后回首页 |
| `/dev/kit` | 组件陈列页，仅开发环境 |
| `*` | 404 |

### 10.2 状态分层

| 层 | 放什么 | 工具 |
| --- | --- | --- |
| 行程内容 | 天、站点、顺序、备注 | Yjs 文档。`useTrip()` 用 `useSyncExternalStore` 订阅，返回 `toSnapshot()` 的结果；未变化的天和站点对象保持引用不变，避免整列表重渲染 |
| 服务端数据 | 我的信息、行程列表、搜索结果、路段数字、道路几何与新鲜期 | TanStack Query；路径不进 Yjs / awareness / 撤销栈 |
| 界面状态 | 选中的站点、活动的天、聚焦的天、面板 / 抽屉状态、主题、导航偏好 | Zustand。主题和导航偏好持久化到 `localStorage` |
| 在场 | 其他人的选中与拖拽状态 | Hocuspocus provider 的 awareness，封装为 `usePresence()` |

"活动的天"（`activeDayId`）是新加站点的默认去处：最近一次操作过的天；没有时为第一天。

### 10.3 文档连接的生命周期（`features/collab/`）

进入 `/trip/:id`：

1. `GET /api/trips/:id`。404 时显示"行程不存在或你没有权限"。
2. 新建 `Y.Doc`，挂 `y-indexeddb`（库名 `ra-trip-{id}`），本地有缓存时立即渲染。
3. 建 Hocuspocus provider 连接 `/collab`，文档名 `trip:{id}`。
4. 连接状态显示在标题旁：已同步 / 同步中 / 离线（离线可继续编辑，重连后自动合并）。
5. 离开页面时销毁 provider 和文档。

`viewer` 角色：隐藏所有编辑入口（拖拽手柄、添加、删除、排序按钮），只保留查看和导航。

### 10.4 双语（中文 / 英文）

**语言的确定**（`lib/i18n.ts`）

1. `localStorage` 的 `ra.lang`（用户手动选过）。
2. 否则看 `navigator.languages`：第一个以 `zh` 开头的匹配项 → `zh-CN`；否则 → `en`。
3. 切换语言后立即生效，不刷新页面；同步设置 `<html lang>` 和页面标题。

切换入口：首页顶栏、行程页的"更多"菜单（桌面在右上角头像组旁，手机在顶部 ⋯ 里）。显示为"中 / EN"的两段式切换。

**文案文件**

- `locales/zh-CN.ts` 是基准，导出一个嵌套对象；`locales/en.ts` 必须满足 `typeof zhCN` 的类型（缺键或多键在类型检查阶段报错）。
- 键按功能分组：`common`、`home`、`auth`（M12）、`trip`、`itinerary`、`search`、`route`（路径状态 / 降级）、`optimize`、`nav`、`share`、`go`、`errors`（按错误 `code`）、`a11y`（`aria-label` 与播报用语）。
- 插值用 i18next 的 `{{name}}` 语法。英文里涉及数量的文案用单复数形式（i18next 的 `_one` / `_other` 后缀），例如 "1 place" / "3 places"；中文只有一种形式。
- 两种语言的固定文案见 DESIGN.md §7。

**不随界面语言变化的内容**

| 内容 | 处理 |
| --- | --- |
| 地点名称、地址、类别 | 来自腾讯地图，原样显示（中文） |
| 地图底图上的文字 | 中文。实现腾讯适配器时查一下 JavaScript API GL 是否提供英文底图选项；有就在英文界面下启用，没有就保持中文，并记入 PROGRESS.md |
| 用户输入的内容（行程标题、备注、昵称、自定义的天名称） | 原样显示 |
| 天的默认名称 | 文档里 `title` 为空，显示时按语言生成："Day 2"（中英文相同，中文界面也用 "Day N"） |
| 候选池 | 文档里是字面量 `"pool"`，显示名取自语言文件（"待安排" / "Unscheduled"） |
| 默认昵称、新建行程的默认标题 | 创建时按当时的界面语言生成一次，之后就是普通的用户内容 |

**格式化**（`packages/core/format.ts`，所有函数第一个参数是 `locale`）

| | zh-CN | en |
| --- | --- | --- |
| 距离 | `850 m`、`3.4 km`、`128 km` | 相同 |
| 时长 | `42 分钟`、`1 小时 20 分`、`2 小时` | `42 min`、`1 h 20 min`、`2 h` |
| 相对时间 | `刚刚`、`5 分钟前`、`昨天`、`3 天前`，更早显示 `12月3日` | 用 `Intl.RelativeTimeFormat("en", { numeric: "auto" })`，更早显示 `Dec 3` |
| 日期 | `12月6日 周日` | `Sun, Dec 6` |
| 数量 | `3 天 · 12 个地方` | `3 days · 12 places` |

距离始终用公制。

**文案检查脚本**（`scripts/check-copy.mjs`，纳入 `npm run check`）

- 扫描 `apps/web/src` 下的 `.ts` / `.tsx`，排除 `locales/`、测试文件和夹具数据；出现中日韩文字就报错并列出位置。
- 比较两个语言文件的键集合，不一致就报错（类型检查已经覆盖，这里是第二道保险，也检查值不为空字符串）。
- 检查 `packages/core/schema.ts` 里的每个错误 `code` 在两个语言文件的 `errors` 下都有文案。

**版式要求**：英文文案通常比中文长 30%–60%。所有按钮、标签、菜单项、Toast 在两种语言下都不能截断或换行错位；写组件时不给文字容器定死宽度。验收时两种语言都要看（DESIGN.md §10）。

**服务端**：不做本地化。日志和错误 `message` 用英文。

### 10.5 双主题（白天 / 黑夜）

- 两套主题的全部颜色见 DESIGN.md §2，实现方式是 `<html data-theme="light|dark">` + CSS 变量。
- 确定顺序（`lib/theme.ts`）：`localStorage` 的 `ra.theme`（用户手动选过）→ 否则跟随系统的 `prefers-color-scheme`，并监听其变化。
- **首屏不闪烁**：在 `index.html` 的 `<head>` 里放一段内联脚本，在样式加载前就把 `data-theme` 设好；同时设置 `color-scheme` 和 `<meta name="theme-color">`（取 `--bg` 的值）。
- 切换入口：地图右下角的控件、首页顶栏。界面上的叫法是"白天 / 黑夜"（英文 "Day / Night"）。切换时用 200ms 的颜色过渡，不做全屏动画。
- 地图：切主题时调用适配器的 `setTheme`，腾讯适配器换成对应的个性化样式 ID，mock 适配器换网格配色。
- 每日颜色的填充色两套主题相同，用作文字和外缘的取值不同（DESIGN.md §2.4）。`features/map` 里提供 `dayTone(colorIndex)`，从 CSS 变量读出当前主题下的 `DayTone`；切主题后重新生成 `MarkerSpec` / `RouteSpec`。
- 二维码始终黑码白底（黑夜主题下给二维码加白色衬底），保证可扫。

---

## 11. 里程碑

每个里程碑的"验收"是完成的定义。端到端用例放 `apps/web/e2e/`，全部基于 mock 地图和 mock 地理服务。

**v1.4 执行顺序**：M0–M8 已完成代码与所列自动化验收（真实设备及外部配置边界见 PROGRESS）；当前按 **M9 → M0–M9 全面验收与修补 → M10** 推进，不跳过 M9。下文 M3/M4 的弧线是当时阶段成果，不再是产品最终形态；无需倒回去重做。可以在同一里程碑内并行实现不同模块，不跨里程碑施工。

### M0 · 工程基线

- `git init`，加 `.gitignore`（`node_modules`、`dist`、`.env*`（保留 `.env.example`）、`*.db*`、`test-results`、`playwright-report`）。
- 按 §4 建 workspaces、三个包的骨架、根脚本、`tsconfig.base.json`、`biome.json`。
- `apps/server`：Hono 起在 8787，`GET /api/health`。
- `apps/web`：Vite + React + Tailwind v4，开发代理 `/api`、`/collab`（WebSocket）到 8787。
- Vitest 在 `packages/core` 能跑；Playwright 装好并有一个冒烟用例（打开首页看到产品名）。
- 写 `AGENTS.md` 和 `.env.example`（§14，只放占位值）。根目录已有 `.gitignore` 和 `.env`，在 `.gitignore` 的基础上补充，不要动 `.env`。`git init` 后先确认 `git status` 里没有 `.env` 再做第一次提交。

验收：`npm run dev` 后浏览器打开 `http://localhost:5173` 显示占位首页；`npm run check` 与 `npm run e2e` 通过。

### M1 · 设计系统与静态界面

- 按 DESIGN.md §2 写 `tokens.css`（白天 / 黑夜两套 CSS 变量）并接入 Tailwind 主题；按 §10.5 实现主题确定、切换与首屏不闪烁。
- 按 §10.4 接入 i18next：两个语言文件、语言确定与切换、`format.ts` 的双语格式化及单元测试、`scripts/check-copy.mjs`。从这一步起，所有新写的界面文字都同时提供中英文。
- `shadcn init`（Base UI 底层），生成 Button、IconButton、Dialog、Popover、Tooltip、DropdownMenu、Tabs、Drawer/Sheet、Toast、Input、Textarea、Switch。全部改用令牌。
- 用假数据做出静态的：编辑器桌面布局、手机布局、StopCard（各状态）、LegConnector、DaySection、PoolSection、SearchBar、头像组、NavButton、空状态。先不接数据和地图（地图区域放占位色块）。
- `/dev/kit` 陈列以上所有组件及其状态，主题和语言都可切换。

验收：DESIGN.md §10 的检查清单逐项通过；`npm run check` 里的文案检查通过；端到端：切换语言后界面文字全部变化且刷新后保持，切换主题后刷新不闪烁；Playwright 对 `/dev/kit` 存 6 张截图基线：1440×900 与 390×844 两个视口 × 白天 / 黑夜（中文），外加两个视口的英文白天版。

### M2 · 行程数据与行程面板（纯本地）

- `packages/core`：`types`、`schema`、`rank`、`tripDoc`（§5）及单元测试。
- `features/trip`：`useTrip`、actions、撤销管理。此阶段文档只挂 `y-indexeddb`，行程 id 用固定的 `local-demo`。
- `features/itinerary`：把 M1 的静态组件接上真实文档。
  - 天：新增、重命名、设日期、改出行方式、删除（确认框；站点进候选池）、折叠。
  - 站点：展开编辑备注和名称、删除、"移到…"菜单。
  - 拖拽：同天内排序、跨天移动、与候选池互拖；拖到折叠的天的标题上也能放入。键盘可操作（dnd-kit 的键盘传感器）。动效按 DESIGN.md §5.2。
- 开发用入口：面板底部一个仅开发环境可见的"加入示例站点"按钮（从夹具里取 6 个点）。

验收：

- 单元测试覆盖 §5.2 的每条派生规则和 §5.3 的每个 action。
- 端到端：加示例站点 → 拖动改变顺序 → 把一个站点拖到 Day 2 → 刷新页面后状态保持；撤销 / 重做快捷键生效；删除一天后其站点出现在候选池。

### M3 · 地图与选点

- `features/map`：适配层类型、mock 适配器、`markerDom`、`MapCanvas`（把快照转成 `MarkerSpec[]` / `RouteSpec[]`）。本阶段先用 `arcPath` 示意弧线，M6 再扩展成道路路径 / 示意分层。
- 列表与地图联动（DESIGN.md §5.4）：点卡片 → 地图飞到该点并高亮；点标记 → 列表滚动到该卡片并展开；点某天标题或地图上的 Day 标签 → 地图框选该天全部站点，其他天变淡。`setPadding` 随面板 / 抽屉状态更新。
- `features/search`：定义前端的 `GeoClient` 接口，此阶段用内置夹具的 mock 实现（M4 换成 HTTP 实现）。
  - SearchBar：输入联想（250ms 防抖）、键盘上下选择、回车添加到活动的天、悬停结果时地图显示预览标记。
  - 地图点选：点击地图 → 在该点弹出 MapClickPopover（名称、地址、"添加到 Day N ▾ / 待安排"）。
  - 批量粘贴：SearchBar 检测到粘贴内容含换行时打开 BatchImportDialog；每行解析出候选，用户逐行确认或改选后一次性加入候选池。
- 地图控件：放大、缩小、定位到我（浏览器定位，失败时提示）、看全部、主题切换。

验收（端到端）：搜索"宽窄"→ 回车 → 站点出现在列表与地图上并带序号；点击地图空白处 → 弹层 → 添加成功；粘贴 3 行地名 → 确认 → 候选池多 3 个；点卡片后地图中心移动到该点（通过 mock 适配器暴露的测试钩子断言）。

### M4 · 服务端：身份、行程、地理代理、真地图

- `apps/server`：环境变量校验、Drizzle schema 与迁移、会话中间件、§6.3 的身份 / 行程 / 地理接口、限流、统一错误处理。
- 地理：`GeoProvider` 的 mock 与 tencent 实现、缓存、配额保护。
- `apps/web`：
  - 应用启动时确保访客身份；`lib/api.ts` 封装 fetch（401 自动补 guest 后重试一次）。
  - 首页：行程列表（卡片显示标题、城市、天数、站点数、更新时间）、新建行程对话框（标题 + 城市搜索）、重命名、删除、复制。
  - `GeoClient` 换成 HTTP 实现；处理 `GEO_QUOTA`。
  - tencent 地图适配器（§8）。
- 此阶段行程内容仍只在本地 IndexedDB（M5 接同步），但行程 id 改用服务端创建的 id。

验收：

- 服务端接口的集成测试（用临时 SQLite 文件 + mock 地理服务）：建访客、建行程、列表、非成员访问返回 404、加入链接赋予正确角色、限流生效。
- tencent 地理实现的单元测试：用录制的响应样例（自己按文档构造的 JSON）验证解析、缓存命中、`121` 触发降级。
- 用根目录 `.env` 里的真实密钥手动跑一遍（`GEO_PROVIDER=tencent`、`VITE_MAP_PROVIDER=tencent`）：搜索有结果、逆地址解析有名称、`/route/legs` 返回 `source: "road"`（此处仅代表路网数字，**不代表道路路径几何已完成**）、真地图能显示、点 POI 能直接取到名称。手动验证时控制调用次数（每个接口几次即可），结果记入 PROGRESS.md。真地图若因域名白名单等原因加载失败，记下报错并继续。

### M5 · 实时协同

- 服务端 Hocuspocus（§6.5）：鉴权、加载、存储、元数据回写、大小保护。
- 前端：provider 连接、连接状态指示、`viewer` 只读模式、`usePresence`。
- 在场表现（DESIGN.md §4.6）：顶部头像组；他人选中的站点卡片和地图标记显示其颜色的描边与小头像；他人拖拽中的卡片半透明。
- 分享对话框：可编辑链接、只读链接、复制按钮、二维码、"重置链接"（owner）。昵称可在此修改。
- `/join/:token`、`/transfer/:token` 两个页面；首页加"在手机上继续"入口（显示身份转移二维码）。

验收（端到端，两个独立的浏览器上下文）：

- A 建行程并复制可编辑链接，B 打开后看到相同内容；A 添加站点，B 在 2 秒内看到；B 拖动排序，A 看到相同顺序。
- A、B 同时把同一站点拖到不同的天，最终两边一致，且该站点只出现一次。
- B 断网后编辑两处，恢复网络后 A 看到这两处修改。
- 用只读链接加入的 C 看不到编辑入口，且服务端拒绝其写入。

### M6 · 路程、真实路线与智能排序

这是一个里程碑，内部按以下顺序集成；M4 已有的 `/route/legs` 和估算公式复用，不重复从零写：

1. **路径能力与缓存**：扩展 `GeoProvider.route`、腾讯三种方式、官方差分坐标解码、分钟→秒转换；增加共享 PathLeg schema、`POST /route/path`、逐段缓存 / single-flight / 队列 / 独立日预算 / 超时 / 部分失败。mock 带转折几何与故障注入不联网；`.env.example` 在实施时补 §14 的配置，不覆盖真实 `.env`。
2. **展示与状态**：`features/route` 统一当前天路径 / 数字及合计；地图适配器支持 road / schematic / connector / mock，当前天真实线与方向箭头、部分失败虚线、末端连接、缓存状态和重试；更新 LegConnector、Day 标签、抽屉摘要。三种出行方式、顺序 / 坐标变化、跨天拖放、协同、撤销 / 重做使用同一指纹与增量缓存机制（§7.5）。
3. **排序联动**：完成 `tsp.ts` 及 §7 的单测，`/route/optimize` 用矩阵求解；第一 / 最后一张卡片的锁定开关。按 DESIGN §5.3 用示意预览动画 → 仅一次 `applyOrder` → 请求新顺序道路路径 → 同源合计。无改进提示、预计节省、撤销和并发修改取消都要实现；不为动画去获取 n×n 条道路形状。

**验收（本里程碑必须通过，不留到 M8 才补核心功能）**

- 核心：§7 求解器的最优小样本、锁定、不变差和 40 点 <1 秒；路径 schema、腾讯解码的正负差分 / 无效 / 奇数数组 / 同点、三种方式分钟→秒、坐标顺序、签名路径末尾斜杠测试。
- 服务端：临时 SQLite + mock 验证重复有向段 / 多客户端 single-flight、反向与方式隔离、只调用缺失段、缓存与到期、命中不扣额度、并发不超预算、队列 / 超时、单段失败与配额耗尽仍返回对应项；降级不写道路缓存；超大响应、整个请求限流 / 未授权的语义正确。
- 端到端路径：3 站形成两条**有转折**的 mock 路径，`__raMap` 中坐标与返回夹具一致，箭头及序号正确，示例状态明确；数字来自同一 PathLeg。切换出行方式改变路径；两天只请求当前天路径，“看全部”不发全量路径请求。
- 端到端交互：拖拽中 path / legs 请求为零，放下防抖后请求且服务端只算缺失段；取消不改文档；删除 / 切天 / 连续改方式 / 卸载后的迟到响应不覆盖；双浏览器协同变更后路径与各自当前文档一致且不向 Yjs 写几何。
- 端到端降级：单段无路线、额度不足、离线、过期缓存、入口吸附差异分别可触发；实线 / 虚线和状态文案对应，不把道路首末点强拉到标记；重试去重且不刷屏。两语言 / 两主题与减少动态效果均覆盖。
- 端到端排序：一天放 6 个打乱的夹具站点 → 排序到确定结果 → 新顺序路径更新 → 提示预计节省 → 撤销恢复顺序和对应路径；固定起点后第一站不变；动画期间收到协作者的相关变更则不应用旧排序；路径网络失败不抹掉已提交的顺序。增加“耗时更少但距离更长”的文案用例。
- 真实腾讯低调用验收：选相距适当、可通行的 2–3 个点，三种方式各验证一次（驾车可用 3 点两段），核对道路转弯、方向箭头、起终点吸附和同源距离 / 时间；重复查看应命中缓存。只记录通过与否、状态类别和调用次数，不记密钥 / 签名 URL；权限或额度不足如实列为未通过 / 待验收，不用 mock 替代声称真实验收通过。
- `npm run check`、`npm run e2e`、`npm run build` 通过后提交，并记录实际验证、偏离和剩余问题。M8 继续做 120 站大行程性能、全尺寸和真机打磨。

### M7 · 导航唤起

- `packages/core/nav.ts` 及单元测试（§9.1 的每个坑点一条）。
- `features/nav`：`platform.ts`、`launch.ts`、NavButton、NavChooser、桌面端二维码浮层、内置浏览器提示。

验收：

- 单元测试：三家 × 三种出行方式的链接与预期字符串完全一致；名称清洗与截断。
- 端到端（桌面环境）：首次点"去这里"出现选择面板 → 选高德并记住 → 断言打开的新页面地址以 `https://uri.amap.com/navigation?to=` 开头且经纬度顺序正确 → 再点另一站点不再出现面板。
- 端到端（模拟 iPhone UA）：选腾讯后，断言页面尝试跳转到 `qqmap://` 开头的地址（拦截导航请求来断言）。
- 人工检查清单写入 PROGRESS.md，留给用户在真机上验证：iOS Safari、Android Chrome、微信内置浏览器三种环境下三家地图各点一次。

### M8 · 手机端与整体打磨

- 手机布局：底部三段抽屉（DESIGN.md §5.5）、顶部搜索、悬浮控件；抽屉高度变化时同步 `setPadding`。
- 触摸拖拽排序（长按 250ms 进入拖拽，带触感反馈 `navigator.vibrate`，不支持时忽略）。
- 所有空状态、加载骨架、错误状态（DESIGN.md §4.9）。
- 黑夜主题全面检查；英文界面全面检查（每个页面、对话框、菜单、Toast 都在英文下走一遍，修掉截断和错位）；`prefers-reduced-motion` 时关闭位移类动画。
- 可访问性：键盘可完成"搜索加点 → 排序 → 导航"全流程；焦点可见；图标按钮有 `aria-label`；提示用 `aria-live`。
- 性能：地图 SDK 与行程页代码分包懒加载；首页首屏 JS（gzip）不超过 200 KB；120 个站点、含详细道路几何的行程拖拽时不卡顿。复核当前天按需加载、路径内存预算、箭头随缩放 / 平移的开销和取消订阅；不得以删掉真实路线或方向指示来满足性能指标。
- 首页引导区（DESIGN.md §9）。

验收：DESIGN.md §10 的检查清单在 390×844 视口下、两种语言和两种主题下逐项通过；Lighthouse（移动端、首页）性能与可访问性均 ≥ 90；截图基线更新。

### M9 · 出行执行模式（2026-12-08 已明确确认，不再暂缓）

- `/trip/:id/go?day=`：只显示当前站与下一站；当前站卡片突出备注；"已到达"后卡片滑走，下一站成为当前站，并露出大号"去这里"按钮。
- 进度只存本地（`localStorage`，按行程 + 天），不写入共享文档。
- 规格见 DESIGN.md §8。

验收（端到端）：进入执行模式 → 点"已到达"三次 → 当前站依次前进 → 刷新后进度保持 → 最后一站完成后显示完成页。

### M10 · 部署

- 生产构建：`apps/server` 托管 `apps/web/dist` 静态文件（非 `/api`、`/collab` 的路径回退到 `index.html`）。
- `Dockerfile`（多阶段，最终镜像只含生产依赖与构建产物）、`docker-compose.yml`（应用 + Caddy 反向代理并自动签发证书；数据卷挂 SQLite 文件）。
- 启动时自动执行数据库迁移；SQLite 开启 WAL。
- 备份脚本：每日用 SQLite 的在线备份命令导出一份，保留 14 天。
- `docs/web/DEPLOY.md`：环境变量说明、首次部署步骤、升级步骤、备份恢复步骤、腾讯控制台的域名白名单要加哪些。

验收：本机 `docker compose up` 后访问 `http://localhost` 能完成"建行程 → 加点 → 分享链接在另一个浏览器打开并同步"；容器重启后数据仍在。

---

### v2.0 升级里程碑（M11–M14，接续 M10 之后按序执行）

M0–M10 已全部落地并完成公网部署（见 `PROGRESS.md`）。后续按 **M11 → M12 → M13 → M14** 顺序执行，每次只做一个里程碑，完成后跑 `npm run check`、提交并追加 `PROGRESS.md`。双模板路线海报导出保持暂缓，不纳入 M11–M14。

#### M11 · Portal 双主题响应式首页与双尺寸品牌体系

- 将 `docs/web/mockup/hero-portal-sky.png`（白天）与 `docs/web/mockup/hero-portal-night-2.png`（黑夜 B 方案）优化为 WebP/AVIF（保留高画质并控制首屏体积预算）纳入 `apps/web/public/` 或静态资源目录；不再引入早期厚涂图 `logo-portal-1.png`，浏览器 Favicon / PWA App Icon 改由同源几何或量化线场静态帧导出轻量化资产。
- 按 DESIGN.md §9.1 实现双尺寸品牌组件：顶栏小尺寸扁平 SVG `<BrandMark />` 与零依赖 60fps Canvas 动态量化线场 `<QuantizedEmblem />`（`poster` 51×21 / `badge` 29×13 等预设、各向异性四角星尖端保真、常驻扫光 + `Hover to scan` + `Reveal the source`、`prefers-reduced-motion: reduce` 静态回退，并纳入 `/dev/kit` 便于检验）。
- 按 DESIGN.md §9 实现满屏天幕响应式首页：桌面 / 平板 / 手机三端竖屏天空延展与遮罩融合、全端无副标题 + 两行无逗号衬线主标题、纯白主 CTA、手机端紧凑顶栏与毛玻璃抽屉；中英双语与白天/黑夜无缝切换；下方“我的行程”网格保持复用。
- 验收：`npm run check` 与 `npm run e2e` 通过；桌面 1440×900、平板 768×1024、手机 390×844 × 白天/黑夜 × 中英文检查无文字裁切、无横向溢出、机器人完整入画；`<QuantizedEmblem />` 在各预设尺寸与减动效模式下正常渲染；首页首屏 JS（gzip）仍 ≤ 200 KB。

#### M12 · 唯一用户名账号体系、访客归属与云端同步

- 数据库增量迁移：`users` 表新增 `username`、`password_hash`、`is_guest`。
- 服务端实现 `POST /api/auth/register`、`POST /api/auth/login`、`POST /api/auth/logout`、扩展 `GET /api/me`；使用 `crypto.scrypt` 哈希与防枚举限流；事务内完成访客就地升级或登录时访客行程自动归属合并。
- 前端按 DESIGN.md §4.10 实现独立 `/auth` 路由页（`AuthPage`）：
  - 桌面端（`≥ 1024px`）47/53 满高左右分栏（左侧内嵌圆角钴蓝 `<QuantizedEmblem variant="poster" />` 海报 + `Hover to scan` + `Reveal the source →`，右侧居中表单）；平板端自适应（`≥ 860px` 44/56 分栏，`768–859px` 单栏居中）；手机端（`< 768px`）独立单栏整页（居中 `64×64` `<QuantizedEmblem variant="badge" />` + 表单，避开软键盘弹窗问题）。
  - 严格校验同源相对路径 `?next=` 回跳（拒绝 `//` 及外域协议，回退 `/`），从首页或 `/trip/:tripId` 进入并回跳时依靠 Yjs 本地持久化保持编辑零丢失。
  - 实现登录/注册分段切换、访客行程归属提示条、`暂不登录，继续以访客使用` 返回、已登录顶栏头像菜单与退出登录。
- 验收：服务端集成测试覆盖注册、重名 409、错误密码 401、限流 429、访客建行程后注册/登录自动归属、跨上下文登录看到云端行程；Playwright e2e 覆盖桌面分栏与手机单栏 `/auth`、完整注册/登录/退出、`?next=` 同源回跳与开放重定向拦截、从行程页往返编辑零丢失及访客零摩擦回归。

#### M13 · 四模态真实路线（公交 / 地铁换乘）

- `packages/core`：`TravelMode` 扩展 `"transit"`，`PathLeg` 扩展可选 `transitSteps` 字段与 zod 校验，更新 `geo.ts` 估算参数与 `nav.ts` 三家地图公交唤起参数（高德 `mode=bus`、百度 `mode=transit`、腾讯 `type=bus`）。
- 服务端：`GeoProvider` 支持 `transit`；实现腾讯 `/ws/direction/v1/transit` 适配、解码与换乘步骤提取、`route:transit` 独立日预算（`GEO_DAILY_LIMIT_ROUTE_TRANSIT`）与 15 分钟缓存；实现 mock 确定性公交换乘夹具。
- 前端：DaySection 分段控件扩展为 4 项；LegConnector 渲染换乘线路胶囊与步行接驳摘要；地图适配器按官方线路色（回退 `--day-N`）绘制乘车实线、步行短虚线与换乘节点。
- 验收：核心单测 + 服务端集成测试 + Playwright e2e 覆盖切公交模式、换乘胶囊、官方色线段、配额降级与中英文双主题；真实腾讯密钥低调用验证公交规划（1–2 段）。

#### M14 · 腾讯地图深度自定义图层与 v2.0 全面验收

- 扩展 `MapAdapter.setOverlays`：实现 500m 步行可达圈、腾讯实时路况图层开关与跨天衔接弧线，及工作台“图层”弹出菜单与 `localStorage` 偏好记忆。
- 完成 M11–M14 全量 `npm run check`、`npm run e2e`、`npm run build`、`npm run verify:production` 回归，更新视觉基线并执行公网部署发布。

---

## 12. 测试策略

| 层 | 工具 | 覆盖 |
| --- | --- | --- |
| 单元 | Vitest | `packages/core` 全部模块；服务端的缓存、配额、腾讯响应解析 |
| 服务端集成 | Vitest + 临时 SQLite | §6.3 全部接口的成功与权限失败路径 |
| 端到端 | Playwright（Chromium；M8 起加一个手机视口项目） | 各里程碑验收里列出的用例 |
| 视觉 | Playwright 截图 | `/dev/kit` 的 6 张基线图（视口 × 主题 × 语言，见 M1） |

约定：

- 端到端一律使用 `VITE_MAP_PROVIDER=mock` 和 `GEO_PROVIDER=mock`，不访问外网。
- 端到端默认把浏览器语言设为 `zh-CN`、主题设为白天，用例里用 `data-testid` 或角色定位元素，**不用界面文字定位**，这样同一批用例在英文下也能跑。另有一个项目把语言设为 `en` 跑冒烟用例（建行程 → 加点 → 排序 → 导航）。
- mock 地图适配器在 `window.__raMap` 上暴露只读的测试钩子（当前中心、标记列表、路线列表，M6 含 dayId / kind / 几何 / 箭头状态），仅在开发 / 测试构建中存在。道路解析单测用按官方格式构造的响应，端到端用确定性转折夹具；另外拦截 / 注入延迟乱序响应与配额失败，不能只断言“地图上有线”。
- 修 bug 时先补一个能复现的测试。

---

## 13. 风险与不确定项

| 项 | 说明 | 应对 |
| --- | --- | --- |
| 腾讯个人开发者配额 | 2025 年 4 月下调过，公开文档里的“每日 10,000 次”可能已不准确；路线规划三种方式的权限 / 日额度 / QPS 也要以控制台为准（P3） | 仅当前天取路径、逐段缓存与 single-flight、防抖 / 全局队列 / 独立预算、明确示意降级；不预设个人配额必然不够 |
| 路线与数字不一致 | 矩阵数字不是特定 polyline 的承诺；驾车路况及算路时刻会变化 | PathLeg 原子缓存几何与同源数字、有限 TTL；排序收益按同一矩阵比较并标“预计”，路径合计不与其混算 |
| 吸附与不可达 | POI 中心可能在建筑或封闭区域，三种方式的推荐路线和端点可能不同 | 不捏造入口或实线补接；中性点状连接 + 提示、局部降级；不承诺图上路线一定可通行 |
| 大型路径 / 路由动画 | 路径点数比弧线多，逐点变形会穿建筑并加重负担 | 保持道路几何、淡入替换、预览才插值；数据量预算与 M8 详细几何性能验收 |
| 地图服务的商业授权 | 腾讯和高德都规定：以商业目的使用需购买商业授权。免费试用没问题，开始收费（例如会员）前必须处理 | 本期不涉及；上线收费功能前由用户评估 |
| 微信内置浏览器拦截 scheme | 高德文档明确说明微信、QQ 内无法调起 App | §9.2 的降级；小程序端上线后这个场景由小程序承担 |
| 腾讯 JS API GL 的具体 API | 本方案按记忆描述，可能与当前版本有出入 | 实现前对照参考手册；适配层把差异限制在一个文件里 |
| 访客身份丢失 | 用户清除浏览器数据后"我的行程"列表会空 | 行程仍可通过分享链接进入；提供"在手机上继续"的身份转移；以后可加登录 |
| SQLite 单机 | 不能水平扩展 | 早期足够；schema 可移植，需要时迁 PostgreSQL |
| 备案 | 大陆服务器上线必须完成域名备案 | P4，由用户办理 |
| 英文界面下的中文数据 | 地点名称、地址、底图文字是中文，英文用户看到的是混排 | §10.4 已说明这是已知限制；搜索支持输入拼音或英文关键词与否取决于腾讯接口，不额外处理 |

---

## 14. 环境变量（`.env.example`）

```
# ── server ──
NODE_ENV=development
PORT=8787
DATABASE_URL=file:./data/route-atlas.db
SESSION_SECRET=change-me-at-least-32-chars
PUBLIC_ORIGIN=http://localhost:5173        # 生成分享链接用

GEO_PROVIDER=mock                          # mock | tencent
TENCENT_WS_KEY=
TENCENT_WS_SK=                             # 填了就启用签名（当前的 Key 必须签名）
TENCENT_WEB_SK=                            # 浏览器 Key 的 SK，仅服务端备用，不要加 VITE_ 前缀
GEO_DAILY_LIMIT_SUGGEST=800                # 保守默认值，按控制台实际额度的 80% 填
GEO_DAILY_LIMIT_REVERSE=800
GEO_DAILY_LIMIT_MATRIX_PAIRS=4000
# M6 / M13 增补：以下是应用预算，不是腾讯承诺的免费额度；0 可关闭该方式的新上游调用
GEO_DAILY_LIMIT_ROUTE_DRIVING=200
GEO_DAILY_LIMIT_ROUTE_WALKING=200
GEO_DAILY_LIMIT_ROUTE_BICYCLING=200
GEO_DAILY_LIMIT_ROUTE_TRANSIT=200
GEO_ROUTE_QPS=1                            # 四种方式共用的保守启动速率；以控制台更低的限制为准
GEO_ROUTE_CONCURRENCY=2                    # 全进程共用，不按每个用户分别放大

# ── web（Vite，只有 VITE_ 前缀的会进前端）──
VITE_MAP_PROVIDER=mock                     # mock | tencent
VITE_TENCENT_MAP_KEY=
VITE_TENCENT_STYLE_LIGHT=                  # 例 style1
VITE_TENCENT_STYLE_DARK=                   # 例 style2
```

---

## 15. 参考文档

**腾讯位置服务**

- JavaScript API GL 指南：https://lbs.qq.com/webApi/javascriptGL/glGuide/glOverview
- JavaScript API GL 参考手册（地图）：https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap
- 个性化地图：https://lbs.qq.com/webApi/javascriptGL/glGuide/glCustommap
- WebService 批量距离计算（矩阵）：https://lbs.qq.com/service/webService/webServiceGuide/route/webServiceMatrix
- WebService 路线规划（三种方式、polyline 解码、道路吸附）：https://lbs.qq.com/service/webService/webServiceGuide/route/webServiceRoute
- JavaScript API GL 折线、样式与箭头：https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector
- 本地官方文档快照（2026-12-06，若工作区提供）：`docs/qqmap_docs_20261206/01_地图服务API.md` §20.2–20.4、§20.8–20.10；`04_Web端.md` 的“实战路线规划”、`PolylineStyle`、`ArrowOptions`。快照不是项目需求来源；SDK 接口实现时仍需核对当前官方版本。
- 用户提供的文档 / 工具 MCP：`qqmap-docs`（`https://mcp.pingu.cc.cd/qqmap/mcp`），可用时与本地快照共同查证；连接失败不阻塞开发，不能把 MCP 未连通当作腾讯路线 API 不支持。
- WebService 配额说明（公开版，可能过时）：https://lbs.qq.com/webservice_v1/guide-quota.html
- 配额调整公告（2025-03-18）：https://lbs.qq.com/news/lbs/DeveloperInterfaceQuotaUpdated
- URI API · 网页端路线规划：https://lbs.qq.com/webApi/uriV1/uriGuide/uriWebRoute
- URI API · 手机端导航 / 路线规划：https://lbs.qq.com/webApi/uriV1/uriGuide/uriMobileRoute

**高德**

- URI API · 路径规划：https://lbs.amap.com/api/uri-api/guide/travel/route
- 高德地图手机版 · Android 路径规划（scheme 参数参考）：https://lbs.amap.com/api/amap-mobile/guide/android/route
- 基础服务配额与计费：https://lbs.amap.com/pages/base_service_price

**百度**

- 地图调起 API · web 端：https://lbsyun.baidu.com/docs/webapi?title=mapadjustment/uri/web
- 地图调起 API · Android 端：https://lbsyun.baidu.com/docs/webapi?title=mapadjustment/uri/andriod

**库**

- Hocuspocus：https://hocuspocus.dev/introduction （v4 说明：https://github.com/ueberdosis/hocuspocus/blob/main/RELEASE_NOTES_V4.md ）
- Yjs：https://docs.yjs.dev
- dnd-kit：https://dndkit.com
- Motion：https://motion.dev
- Base UI：https://base-ui.com
- shadcn/ui：https://ui.shadcn.com
- Tailwind CSS：https://tailwindcss.com/docs
- Drizzle ORM：https://orm.drizzle.team
- Hono：https://hono.dev
- i18next：https://www.i18next.com · react-i18next：https://react.i18next.com
- TanStack Query：https://tanstack.com/query
