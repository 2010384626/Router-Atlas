# Route Atlas 部署与恢复

当前公网版本为 **v2.0 / M14**。本手册覆盖首次部署、升级、备份与恢复；需求见 [PLAN.md](./PLAN.md) §11。实际部署记录：[M10 首次发布](./DEPLOYMENT-2026-12-08.md)、[M14 正式升级与回滚点](./DEPLOYMENT-2026-12-11.md)。

## 1. 准备

需要 Docker Engine + Compose v2.20 以上、可用磁盘、开放相应入口端口。Node 24 Debian 多阶段镜像支持 amd64 / arm64，原生 SQLite 在相同 ABI 的构建阶段安装。最终镜像只有生产依赖、打包后的 server、web dist、迁移和运维脚本，不包含 `.env`、测试、开发源码或编译器。

**不要覆盖现有根 `.env`。** Compose 使用独立 `RA_*` 变量，避免它自动读到开发 `.env` 后误开启真实地图。部署配置单独放 `.env.compose`（Git 忽略），只允许管理员读取。服务端秘密只以运行环境传入；构建只传四个公开的 Vite 设置及公开站点地址 `PUBLIC_ORIGIN`（用于静态分享图）。不要打印 `docker compose config`、`docker inspect` 的完整环境或把环境文件传入镜像。

首次本地 mock 验收：

```sh
# 只在文件不存在时创建；需要本机 Node，或用安全随机生成器生成 >=32 字符值。
node --input-type=module -e 'import {writeFileSync} from "node:fs"; import {randomBytes} from "node:crypto"; writeFileSync(".env.compose", "RA_SESSION_SECRET=" + randomBytes(48).toString("hex") + "\n", {flag:"wx", mode:0o600})'
docker compose --env-file .env.compose config --quiet
docker compose --env-file .env.compose up -d --build --wait
```

打开 `http://localhost`：建行程、搜索“宽窄巷子”、分享给另一独立浏览器。默认前后端都是 mock，无地图密钥也能验收。默认只绑定 127.0.0.1；端口冲突可设 `RA_HTTP_PORT=18882`，同时设 `RA_PUBLIC_ORIGIN=http://localhost:18882`。生产 Cookie 仅在明确配置 loopback HTTP 时不加 Secure；任何公网 origin 必须为 HTTPS，不从请求头判断是否降级。

## 2. 环境变量

| 配置 | 默认 / 用途 |
| --- | --- |
| `RA_SESSION_SECRET` | **必填**；安全随机 >=32 字符，长期保存。更换会使原访客会话失效 |
| `RA_IMAGE` | `route-atlas:local`；建议每个发布用独立标签 |
| `RA_PUBLIC_ORIGIN` | `http://localhost`；正式设 `https://你的域名`，用于分享、转移地址和 Cookie 策略。构建时还生成品牌 OG 分享图的绝对 URL；更换域名后需重建镜像 |
| `RA_CADDY_SITE_ADDRESS` | `http://localhost`；独立公网部署填域名（无 http 前缀）以启用自动 HTTPS；已有反代可填 `http://域名` |
| `RA_BIND_ADDRESS` | `127.0.0.1`；Caddy 直接对公网服务时用 `0.0.0.0` |
| `RA_HTTP_PORT` / `RA_HTTPS_PORT` | `80` / `443`；映射 Caddy，应用本身不映射宿主机端口 |
| `RA_MAP_PROVIDER` / `RA_GEO_PROVIDER` | `mock` / `mock`；真实环境两者设 `tencent` |
| `RA_TENCENT_MAP_KEY` | 浏览器公开 Key；构建时成为 `VITE_TENCENT_MAP_KEY` |
| `RA_TENCENT_STYLE_LIGHT` / `RA_TENCENT_STYLE_DARK` | `LIGHT` / `DARK`；可用已绑定的 `styleN` |
| `RA_TENCENT_WS_KEY` / `RA_TENCENT_WS_SK` | WebService Key / 与它配对的签名 SK，**仅服务端运行环境** |
| `RA_GEO_DAILY_LIMIT_SUGGEST` / `REVERSE` | 各 800；此处后缀需带完整 `RA_GEO_DAILY_LIMIT_` |
| `RA_GEO_DAILY_LIMIT_MATRIX_PAIRS` | 4000，按点对计数 |
| `RA_GEO_DAILY_LIMIT_ROUTE_DRIVING` / `WALKING` / `BICYCLING` / `TRANSIT` | 每种 200；0 关闭该种新规划，缓存仍可读。公交用 `RA_GEO_DAILY_LIMIT_ROUTE_TRANSIT` 单独计数，路径缓存 15 分钟；公交排序仅用估算，不扣矩阵额度 |
| `RA_GEO_ROUTE_QPS` / `RA_GEO_ROUTE_CONCURRENCY` | 1 / 2，所有用户共享，不是每用户额度 |
| `RA_DATA_VOLUME` | `route-atlas-sqlite`；数据库目录卷，不要只挂一个 `.db` 而漏掉 WAL |
| `RA_BACKUP_VOLUME` | `route-atlas-backups`；独立备份卷 |
| `RA_BACKUP_HOUR_UTC` | 19，即北京时间次日 03:00；每天一次 |

以上额度是应用预算，不代表腾讯赠送配额。以控制台权限 / 日额 / QPS 为准；更低则调低。`TENCENT_WEB_SK` 是历史备用，不需传给本栈。任何 SK 都不能有 `VITE_` 前缀。

腾讯控制台：浏览器 Key 开启 JavaScript API GL，域名白名单加入 `localhost` 和正式域名（当前为 `trip.pingu.cc.cd`），其他访问域名也须授权；WebService Key 的 SK 必须与该 Key 配对，启用 IP 白名单时包含服务器出口 IP。浏览器 Key 与服务端 Key 不可混配 SK。个性化样式发布后绑定到浏览器 Key，使用绑定后的 `styleN`。重配浏览器 Key / 样式 / provider 后**重建镜像**，只重启不会更新 Vite 产物。

## 3. 独立服务器：Caddy 自动 HTTPS

确认域名 A / AAAA 指向服务器，80/TCP、443/TCP（可选 443/UDP）放通且未被其他进程占用。不要用停止其他应用的方式抢占端口。

在私有配置设置：

```dotenv
RA_PUBLIC_ORIGIN=https://trips.example.com
RA_CADDY_SITE_ADDRESS=trips.example.com
RA_BIND_ADDRESS=0.0.0.0
RA_MAP_PROVIDER=tencent
RA_GEO_PROVIDER=tencent
# Key/SK 与随机会话密钥通过安全编辑填入，不进入 shell 历史。
```

`docker compose --env-file .env.compose up -d --build --wait`。Caddy 自动申请 / 更新证书，`caddy-data` 卷必须保留。应用启动自动执行 Drizzle 迁移并开启 WAL。`/api/health` 为公开健康接口，`/collab` WebSocket 与 SPA 同源；没有跨域 CORS。

## 4. 已有 Nginx：本次共存方式

不要替换全局配置。参考 [nginx-existing.example.conf](../../deploy/nginx-existing.example.conf)，只添加一个域名虚拟主机并执行 `nginx -t` 后 reload。替换模板域名、证书路径和 loopback 端口。

```dotenv
RA_PUBLIC_ORIGIN=https://trip.pingu.cc.cd
RA_CADDY_SITE_ADDRESS=http://trip.pingu.cc.cd
RA_BIND_ADDRESS=127.0.0.1
RA_HTTP_PORT=18881
RA_HTTPS_PORT=18443
```

主机已有 Certbot 时，可先建只提供 `/.well-known/acme-challenge/` 的 HTTP 站点，再用：

```sh
sudo certbot certonly --webroot -w /var/www/acme -d trips.example.com --non-interactive --agree-tos --deploy-hook 'nginx -t && systemctl reload nginx'
```

须已有 ACME 账号；新账号按 Certbot 指引设置联系人。完成后启用 HTTPS 虚拟主机，保留续期定时器。`certbot renew --cert-name trips.example.com --dry-run --no-random-sleep-on-renew` 可演练。

**本次用户明确保留 Cloudflare 当前模式：浏览器到边缘 HTTPS、边缘到源站 HTTP。** 不宣称端到端 TLS。模板只允许已知 Cloudflare 原始来源 IP 且转发协议为 HTTPS 的 HTTP 回源，其余 HTTP 重定向到 HTTPS；不能仅信任任意请求的 `X-Forwarded-Proto`。源站 443 另有真实证书，可独立验证。不更改该设置不影响应用 Secure Cookie。Cloudflare 官方 IP 段变化后需维护模板。若日后使用完全加密回源，可简化 HTTP 站点为全量重定向（仍保留 ACME 路径）。

Caddy 不启用访问日志，并排除含完整 URI 的 HTTP 错误日志；Nginx 本域访问日志关闭、错误级别 crit。保留应用机器码、证书和启动诊断；不要记录 Cookie、邀请路径、签名 URL 或完整坐标串。

**账号限流（M12）**：注册和登录按客户端 IP 共用每分钟 10 次的额度。直接启动 Node 时使用 TCP 对端；Compose 中 `AUTH_TRUSTED_PROXY=caddy`，只有该受信对端传来的单个 `X-Forwarded-For` 会被使用。独立 Caddy 用连接来源覆写此头，不保留访客自填的地址。

在上面的 **Nginx 共存模式**，先让 Nginx 按示例覆写 `X-Forwarded-For`（仅对已核实的 Cloudflare 对端采用其客户端地址），然后在私有 Compose 环境中设 `RA_CADDY_NGINX_PEER` 为 **Caddy 实际看到的宿主机代理的单个地址**（`/32` 或 `/128`；桥接模式可用 `docker network inspect <项目名>_default --format '{{(index .IPAM.Config 0).Gateway}}'` 核对）。保持 Caddy 只发布到 loopback；不要填整个私网、Cloudflare 网段或通配符。未确认可信链前保持默认：不同访客可能共享代理限额，但不能靠自填头绕过。更改后按升级步骤验证并重载代理。旧部署在引入账号密码前，应将边缘到源站也改为受验证的 HTTPS；历史 HTTP 回源不能保护这段链路上的密码。此次改代码不更改线上 TLS 设置。

## 5. 日常运维与升级

当前部署路径 `/opt/route-atlas/current`、私有配置 `/opt/route-atlas/config/production.env`，Compose 项目名 `route-atlas`：

```sh
cd /opt/route-atlas/current
docker compose --env-file /opt/route-atlas/config/production.env -p route-atlas ps
docker compose --env-file /opt/route-atlas/config/production.env -p route-atlas exec -T app node deploy/healthcheck.mjs
docker compose --env-file /opt/route-atlas/config/production.env -p route-atlas logs --tail 80 app backup
```

有的主机需要 `sudo` 访问 Docker；不要为了方便把配置文件改为全局可读。

升级：

1. 在新 release 目录放入已验收源码，保留老 release、镜像标签、配置及数据库卷。
2. 先做一次在线备份：`docker compose ... run --rm --no-deps backup once`。
3. `npm ci`、`npm run check`、mock build / e2e 在开发环境通过；远端 `docker compose ... build app`（完整命令使用同一 env-file、项目名）。
4. 使用新 `RA_IMAGE` 标签，`docker compose ... up -d --wait`；检查健康、网页、邀请和 WS。不要 `down -v`。正常停止给协同服务 90 秒刷盘；不要 `kill -9`。
5. 浏览器构建内容变动后，Caddy 无需改配置；替换挂载 Caddyfile 时需 `caddy validate` 再 `caddy reload`，或重建 caddy 容器。
6. 回滚镜像前确认数据库迁移向后兼容；不确定则恢复到新数据卷、切换 `RA_DATA_VOLUME`，保留当前卷供回退。

### 从 M10 升级至 v2.0（M11–M14）

- **切换镜像前**：新版本会同时开放 `/auth` 密码登录。按本次 M14 发布决定，Full (strict) 或等效 HTTPS 回源不是前置条件，不改 Cloudflare 模式。核对 §4 的可信代理链并保持公网 HTTPS 与 Secure Cookie；若沿用 HTTP 回源，密码和会话在边缘→源站这一跳不受 TLS 保护。浏览器的小锁或源站单独有证书，都不证明实际回源已加密。
- **源码与运行权限**：独立 release 的外层目录及配置保持私有；从已核验的源码包解包时，保留源码文件的标准可读权限（普通文件 `0644`、源码目录和可执行文件 `0755`）。不要把密钥文件的 `0600` 掩码套到镜像的全部源码上。切换前，以镜像默认的 UID 1000 核对服务入口、迁移和 web 产物可读，并在备份副本上实际启动再关闭一次。
- **回滚点**：记下当前 release、镜像标签和实际数据卷，按上面的升级步骤做在线备份并验证可读。M12 会增量迁移账号表；迁移后的回滚遵循 §5 第 6 步，不覆盖当前卷。当前 M14 使用 release 内的 `docker-compose.override.yml` 固定镜像及单个可信代理地址；不要单独指定基础 Compose 文件而跳过 override。
- **发布后**：在专用验收行程核对双主题首页、访客登录后的行程归属、公交换乘和原邀请的协同。为相邻两天各放一个不同地点，打开步行圈后选中地点、开关实时路况、切换跨天虚线，刷新验证三个开关保留。路况须在正式域名的真实腾讯地图上核对；mock 的开关状态不算路况瓦片验收。仅清理本次验收行程，保留备份及旧 release。

## 6. 每日在线备份、保留与恢复

`backup` sidecar 使用同镜像、无网络、无应用秘密、UID 1000，通过 `better-sqlite3.backup()`（SQLite 在线备份 API）读取包含已提交 WAL 的一致快照。启动时补当日备份，之后每天 UTC 19:00；同日已有完整快照则不重复。只清理自身严格命名且日期早于“今天及此前 13 个 UTC 日期”的文件；未知名称不删。临时文件与快照在同卷，校验 / flush 后无覆盖地原子发布；同秒多次手动备份不会覆盖。

```sh
docker compose --env-file .env.compose run --rm --no-deps backup once
docker compose --env-file .env.compose exec -T backup node deploy/backup.mjs health
# 列出文件名，不输出文件内容
docker compose --env-file .env.compose exec -T backup node --input-type=module -e 'import {readdirSync} from "node:fs";console.log(readdirSync("/var/backups/route-atlas").join("\n"))'
```

健康检查要求 36 小时内的完整快照；Docker 不会仅因 unhealthy 自动重启，应监测 `ps`。备份失败进程以非零退出，restart 策略重试。备份不包括仍未刷入 SQLite 的协同防抖窗口；重要升级前正常停止 app 可完全刷盘。

**恢复永不覆盖原库：建立新卷，保留原卷与 WAL；脚本拒绝已存在的目标或其 WAL / SHM。** 以实际镜像标签、备份卷名和文件名替换：

```sh
# 先正常停应用和备份，避免切换过程中继续修改。
docker compose --env-file .env.compose stop app backup
docker volume create route-atlas-restored-YYYYMMDD
# Docker 首次挂载空卷，继承镜像目录的 node uid=1000 权限。
docker run --rm --network none \
  -v route-atlas-backups:/var/backups/route-atlas \
  -v route-atlas-restored-YYYYMMDD:/var/lib/route-atlas \
  --entrypoint node route-atlas:YOUR_RELEASE \
  deploy/backup.mjs restore route-atlas-YYYY-MM-DDTHH-MM-SSZ-PID-RANDOM.db /var/lib/route-atlas/route-atlas.db
```

恢复成功后，将私有配置 `RA_DATA_VOLUME` 改为新卷；`docker compose ... up -d --force-recreate --wait app backup`。验证原会话、邀请、完整行程与协同后再交付。原卷保持不动，回退只需换回变量。不要在运行中的数据库旁直接复制 `.db`，更不要删除 WAL 来强行恢复。

备份卷仍在同机：磁盘或整机丢失会同时丢数据和备份。定期把已完成的 `.db` 加密复制到另一台机器或安全存储；会话密钥要另行安全保管。此版本未新增第三方云备份。

## 7. 可重复验收

```sh
npm run check                   # 包含真实临时 SQLite 备份测试
VITE_MAP_PROVIDER=mock VITE_TENCENT_MAP_KEY= npm run build
npm run verify:production       # 产物 HTTP / WS / 静态 / 重启
RA_CHECK_BUNDLE=1 npm run e2e   # 全量 mock，不访问腾讯
npm run verify:deployment -- seed http://localhost .chrome-tmp/deploy-state.json
# 正常停止/重新创建 app 容器，保留数据卷
npm run verify:deployment -- verify http://localhost .chrome-tmp/deploy-state.json
npm run verify:deployment -- cleanup http://localhost .chrome-tmp/deploy-state.json
```

部署脚本用真实 Chromium、无网络拦截，创建独立测试行程并检查两浏览器同步、Cookie、深链接、缺失文件和截图；也可对正式 HTTPS origin 运行，会产生少量真实搜索 / 规划调用。私有 state 文件含 Cookie / 邀请，必须放忽略目录，验收后 cleanup；不要传入已有用户行程。`RA_BROWSER_PROXY` 可仅为验收浏览器指定本机代理，不改变系统设置。截图 / 浏览器模拟不能代替 M7–M9 的实体手机验收。
