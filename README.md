# Route Atlas

Route Atlas 是一个面向多日旅行的地图路线规划与实时协同 Web 应用（中英双语，支持桌面与移动端）。

## 核心功能

- **多日行程工作台**：按天管理地点、拖拽排序、备注与停留信息，地图与列表双向联动。
- **实时协同与分享**：基于 Yjs + Hocuspocus 的多人实时编辑与只读/编辑邀请链接。
- **四种出行方式与智能排序**：支持驾车、步行、骑行及公交/地铁换乘路线规划，支持一键路线优化。
- **工作台地图图层**：500m 步行可达圈、实时路况与跨天衔接弧线，支持明暗双主题。
- **账号与跨设备同步**：支持访客零门槛体验、唯一用户名账号注册/登录、访客行程一键归属与跨设备同步。
- **出行执行模式与导航唤起**：移动端执行视图、打卡进度记录，以及高德/腾讯/百度/Apple 地图外部导航唤起。
- **零密钥开发与测试**：地图与地理服务均通过适配层接入，默认 `mock` 模式无需任何 API Key 即可完整运行与测试。

## 仓库结构

```text
.
├── packages/core        # 纯 TypeScript 领域模型、CRDT、排序与几何工具（无 DOM / Node 专有依赖）
├── apps/server          # Node.js 后端（HTTP API、SQLite + Drizzle、Yjs 协同、地理服务代理与限流缓存）
├── apps/web             # React + Vite + Tailwind 前端（中英双语、腾讯地图 / Mock 适配层、Playwright E2E）
├── deploy               # Docker 健康检查、SQLite 在线备份脚本与 Nginx 反向代理示例
├── scripts              # 文案校验与生产/部署验收脚本
└── docs/web             # 需求方案（PLAN.md）、设计规范（DESIGN.md）、进度记录（PROGRESS.md）与部署手册（DEPLOY.md）
```

## 快速开始

环境要求：Node.js `>= 22`、npm。

```bash
# 1. 安装依赖
npm ci

# 2. 启动开发服务（默认 mock 地图与 mock 地理服务，无需密钥）
#    server: http://localhost:8787
#    web:    http://localhost:5173
npm run dev
```

如需接入真实腾讯地图与腾讯位置服务，复制 `.env.example` 为 `.env` 并填写对应 Key/SK（`.env` 已在 `.gitignore` 中忽略，**任何 SK 都不要添加 `VITE_` 前缀**）。

## 常用命令

| 命令 | 说明 |
| :--- | :--- |
| `npm run dev` | 同时启动服务端（8787）与前端开发服务（5173） |
| `npm run build` | 构建 `core`、`server`、`web` 生产产物 |
| `npm run check` | 运行 TypeScript 类型检查、Biome 代码检查、Vitest 单元测试、备份测试与双语文案检查 |
| `npm run e2e` | 运行 Playwright 端到端测试（自动以 mock 模式启动 8788 / 5174） |
| `npm run verify:production` | 生产产物全链路验收（静态托管、迁移、HTTP/WS、协同与重启恢复） |

## Docker 部署

容器化部署（含 Caddy 自动 HTTPS、SQLite WAL 在线定时备份与恢复、以及与宿主机 Nginx 共存方案）详见 [docs/web/DEPLOY.md](docs/web/DEPLOY.md)。

## 文档索引

- 开发方案：[docs/web/PLAN.md](docs/web/PLAN.md)
- 设计规范：[docs/web/DESIGN.md](docs/web/DESIGN.md)
- 里程碑进度：[docs/web/PROGRESS.md](docs/web/PROGRESS.md)
- 部署与运维：[docs/web/DEPLOY.md](docs/web/DEPLOY.md)
