# M10 正式部署记录 · 2026-12-08

操作手册见 [DEPLOY.md](./DEPLOY.md)；本文件只记录本次环境与实际结果，不替代 PLAN / DESIGN。最终完成状态及提交见 [PROGRESS.md](./PROGRESS.md)。

## 环境与部署方式

- 访问地址：**https://trip.pingu.cc.cd**。
- 用户提供的 Ubuntu 24.04 ARM64 服务器，Docker 29.8.1 / Compose 5.5.1；镜像 Node 24.23.0。本机 Windows 没有 Docker，所以在服务器部署隔离的 mock Compose 栈，并由本机 Chromium 经 SSH 隧道验收；没有将 Node 子进程冒充容器。
- 主机已有多个 Nginx 站点占用 80 / 443。本次只新增 `trip.pingu.cc.cd` 虚拟主机，不停止或替换其他应用。
- 正式链路：浏览器 HTTPS → Cloudflare → 现有 Nginx → loopback Caddy → app。应用只在 Docker 内部开放 8787；Caddy HTTP 映射到 `127.0.0.1:18881`。测试栈使用独立项目名、18882 端口、数据库卷和备份卷。
- 项目目录 `/opt/route-atlas`，`current` 指向当前 release；运行配置在 `config/production.env`，权限 600，不进入构建上下文。镜像仅包含生产依赖、server bundle、web dist、迁移及运维脚本；应用 UID 1000、只读根文件系统、去掉额外 capabilities。
- 数据卷 `route-atlas-sqlite`，备份卷 `route-atlas-backups`；这些不是容器临时文件。不要执行 `docker compose down -v`。

## HTTPS 与用户确认的边界

- 为此域名单独取得有效的 Let's Encrypt 证书，证书到期日 **2027-03-08**，使用主机已有 Certbot 定时器。源站直接 HTTPS 请求已通过证书校验；不是自签名，也没有使用 `curl -k` 作为验收依据。
- 用户明确要求**不切换 Cloudflare 的 SSL/TLS 模式**。因此保留当前 HTTPS 边缘、HTTP 回源；不宣称浏览器到源站全程加密。
- 公网 `PUBLIC_ORIGIN` 固定 HTTPS，Cookie 仍为 Secure / HttpOnly / SameSite=Lax。只对官方 Cloudflare 来源 IP 且 `X-Forwarded-Proto=https` 的请求接受 HTTP 回源；普通 HTTP 和本机伪造此头的请求返回 308 HTTPS 跳转，避免 Flexible 重定向循环，同时不信任任意来源的转发头。
- 模板为 [deploy/nginx-existing.example.conf](../../deploy/nginx-existing.example.conf)，Cloudflare 网段来自官方清单。日后网段改变需同步更新；保持 DNS 代理开启。已启用 `strict-origin` Referrer-Policy，隐藏邀请路径但保留腾讯域名白名单所需的来源域名。
- 标准 `docker-compose.yml` 仍支持没有既有 Nginx 的服务器直接由 Caddy 自动签证；当前服务器使用主机 Certbot 管理公网证书，是避免影响其他站点的部署偏离。

## 腾讯配置与真实服务

- 新提供的 SK 与本机现有浏览器 Key 的 SK 一致，但不同于现有 WebService Key 的 SK。直接把它配给 WebService Key 时，真实城市查询返回 `111`。随后只在服务器环境中改回项目原有的 WebService Key / SK 配对，实际查询恢复成功；本机 `.env` / `.env.local` 未修改，SK 从未进入前端。
- 正式域名上真实城市搜索、三个地点搜索、腾讯 SDK 底图、日间 `style1` / 夜间 `DARK` 及道路方向箭头均实际显示。没有访问或修改腾讯控制台，当前可用不等于代替用户核对正式域名白名单或配额设置。
- 验收期间三种方式各 2 段，共 6 次实际规划调用；各方式重复请求命中相同缓存，几何、距离、耗时及时间戳完全一致；`/route/legs` 与相应路径数字一致。无坐标或签名 URL 写入本文。
- 已查看正式站的日夜地图截图与 390×844 英文夜间执行页，执行模式推进和刷新恢复成功。这是 Chromium 桌面 / 手机模拟，不是实体手机验收。

## 已执行验收

- 本机最终 `npm run check` 通过：64 文件 / 990 条 Vitest，另 7 条真实 SQLite 备份测试；类型、Biome、409 个中英键与 13 错误码检查通过。覆盖静态边界、SPA 深链接、HEAD / range、目录逃逸、隐藏文件、保留路径、Cookie 与 HTTP 配置边界。
- 全仓高并发测试复现原 WebSocket 测试客户端的时序缺陷：先创建 socket 再等 HTTP 票据，`open` 事件可能已发生，认证函数却重新等待它。增加“socket 已打开”的确定性回归先失败，再只修测试客户端的 readyState 判断；没有修改生产协同实现或放宽 5 秒超时。
- `npm run verify:production` 12 个环节通过：实际构建入口、静态托管、自动迁移、HTTP / WS 权限、协同、磁盘 WAL / 完整性、两次启动与关闭及路径缓存恢复。
- mock 容器和正式容器都实际完成浏览器建行程、搜索加点、独立浏览器分享加入、备注同步；SIGTERM 正常退出为 0、无 OOM，重新创建 app 容器后原会话、完整内容、邀请与 WS 同步保持。
- 正式镜像内确认无 web/server 源码、TypeScript、Vite 或根 `.env`；扫描 30 个产物文件未发现运行时服务端 Key / SK / SESSION_SECRET 值。SQLite `journal_mode=wal`、`quick_check=ok`。
- 全量 e2e 首轮 125/126：权限升级后的键盘拖拽断言一次失败；原用例定向重复 3/3 通过，随后全量 **126/126** 通过。没有修改产品拖拽代码、放宽断言、重试或视觉基线。
- 最终在线备份实测在应用运行时生成；停止隔离测试 app 后恢复到全新卷，逐表比较全部 **8 张表**，包括 Yjs 二进制、身份、成员、原邀请与缓存全部一致。切换到恢复卷启动后，独立浏览器原会话 / 邀请 / 内容与双向同步再次通过；未覆盖正式库。
- 正式 backup sidecar 已启动并健康，每日 UTC 19:00（北京时间 03:00）生成在线快照，保留今天及此前 13 个 UTC 日期。手动最终备份与完整性健康检查通过；7 条测试覆盖 WAL、并发同秒快照不覆盖、真实 20 日期→14 日期清理、原库/WAL不破坏及损坏输入拒绝。
- Certbot 首次 dry-run 因 SSH 在随机延迟期间断开触发 BrokenPipe，未当作成功；使用无随机延迟且输出到服务端文件重跑，最终 **all simulated renewals succeeded**。`certbot.timer` 已启用并 active。
- 验收后仅删除本次创建的测试行程与私有会话文件，停止隔离测试栈并删除其 5 个测试卷，关闭 SSH 验收隧道；正式容器与生产数据/备份卷继续运行。随后再次生成正式在线备份并通过健康检查。
- 秘密与邀请状态从未进入 Git；不提交原有未跟踪腾讯文档或压缩包。

## 不属于本次已验证范围

实体 iOS / Android / 微信的 App 唤起、相机扫码、触摸手感和读屏仍见 M7–M9 待验清单；腾讯 P2 精确夜间样式 / POI 尺寸与 P3 控制台实际配额边界不变。本次使用用户指定服务器，未新增大陆备案证明，也不据此宣称已满足大陆服务器备案条件。备份为同机独立卷，不能抵御整机或磁盘丢失，应另行复制到异机安全存储。
