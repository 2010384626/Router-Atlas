# 首页包体积

从仓库根目录运行：

```sh
npm run build --workspace @route-atlas/web
node apps/web/scripts/check-bundle.mjs --json
node --test apps/web/scripts/check-bundle.test.mjs
```

构建自动生成 `dist/.vite/manifest.json` 并执行预算检查，超出 **200,000 bytes** 就失败。计量从 `index.html` 递归遍历全部静态 `imports`，按最终文件去重，逐文件用 Node/zlib **level 6** gzip 后求和；不是只看入口文件，也不是先拼接文件再压缩。Vite 8 原生报告器使用不同压缩实现，显示的圆整值可能稍有不同，以脚本的确定字节数作为回归标准。

**空账户与有行程账户使用同一首屏依赖图，都受 200KB 预算约束。** 首页不挂载 Motion `layoutId`，语言切换用同一 `spring.snappy` 生成的 CSS 指示块，网格进场使用既有 200ms / 40ms 规格的 CSS Blur Fade，因此不会在首屏额外加载 Motion 的 `layout-fetched` / `drag-measure`。`m8-home.spec.ts` 会检查这两项及 SDK、路线服务、行程页没有被请求。完整验收还应检查生产页面的实际网络请求；仅 manifest 无法证明运行时没有发动态请求。

Portal 天幕使用两张定稿母版（白天 `hero-portal-sky.png`，黑夜 B `hero-portal-night-2.png`），各离线导出 768、1080、1536 像素宽的 WebP。保留原图 3:2 比例；Pillow 使用 Lanczos 缩放、WebP `quality=85, method=6`。成品随 `apps/web/public/portal/` 提交，日常开发 / 构建不需要 Python 或原始 PNG。浏览器按当前主题、视口和 DPR 请求一个候选，图片单独计量，不列入 JS gzip 预算。

品牌的小图标、PWA 192/512 和 1200×630 OG 衍生图可以离线再生：`npx tsx --tsconfig apps/web/tsconfig.json apps/web/scripts/generate-brand.tsx`（只在重新制图时需要 Playwright Chromium、Python 3 + Pillow）。OG 直接调用组件用的 Canvas 绘制器，不另画一份近似轮廓。`m11-brand.spec.ts` 按 1× / 2× 对比 SVG 母版与 Canvas 的实际白色中心，分开验证面积重叠与四个尖端的位置。

行程缩略图只读当前 Query 缓存，或 `ra.trip-preview.v1.{id}` 中的轻量派生示意（仅天 / 地方 ID、颜色、坐标）。编辑器在离开与 `pagehide` 时保存；不保存名称 / 备注 / 道路几何 / 权限，不是行程事实来源。历史行程还没有该缓存、格式无效或存储不可用时，用既有空缩略图，不在后台下载 Yjs/IndexedDB 来补画；再次打开并退出该行程后会有预览。此缓存是可删、可再生的性能折中，不改变服务端成员授权与行程内容。

`HomeMenus` 在点击 / 键盘打开菜单时加载；`HomeDialogs`（新建、修改、转移、二维码）与 Toast 也只在用户操作时加载，不靠 idle 计时器躲开首屏统计。行程页、mock / Tencent provider 必须是独立动态边界，生产 manifest 不得含 dev-kit。预算不包含明确交互之后下载的菜单、表单及行程编辑器。

可选在主任务端到端验收中设 `RA_CHECK_BUNDLE=1`，启用 `m8-home.spec.ts` 的产物检查；否则该用例明确跳过，不拿开发服务器代码大小冒充生产测量。标准 Playwright 配置会自己启动 mock 服务，别与其他验收并行启动相同端口。

## 运行时性能与可访问性

```sh
# 根目录；先生产构建（Lighthouse脚本不替你构建）
npm run build
npm run audit:home
npm run e2e:performance
```

- `audit:home` 用隔离内存 SQLite、mock 地理服务（8790）与 Vite preview（5175），运行 Lighthouse 默认移动端节流，性能 / 可访问性任一小于 90 时退出失败。随后另用干净 Chromium 上下文检查空账户与已有行程的实际 JS 请求，逐文件 gzip 后合计均须 ≤200,000 bytes。日志 / 截图 / JSON 默认位于忽略目录 `.chrome-tmp/m8-lighthouse/`，可设置 `RA_HOME_AUDIT_OUTPUT=.chrome-tmp/m11-lighthouse` 单独保留本次结果。结束关闭本次进程，不读取或输出真实密钥。
- `e2e:performance` 自行用生产 React 构建隔离的 `dist-performance`（仍为 mock、测试模式只开放只读 `__raMap`），使用 8788 / 5174，不可与普通 E2E 同时运行。夹具为 3 天 ×40 个地方、117 段 ×800 路径点；断言道路与箭头不删减、拖拽零请求、取消与释放正确，并采样帧间隔 P95 <50ms、最长 Long Task <200ms。只对此测量关闭 Playwright DOM trace，避免详细 SVG 的追踪复制本身扭曲数据；`RA_PROFILE=1` 可采集 CPU profile，采样会增加开销。该指标是本机生产构建回归阈值，不代表实体手机性能保证。
- 标准 `npm run e2e` 另覆盖移动项目、英文键盘全流程、四种语言 / 主题组合的 axe WCAG A/AA 扫描、五尺寸与截图。不要把 Chromium 模拟当作 Safari / Android 实体设备验收。

这些工具仅在本机测试；不会创建公开页面、访问真实路线服务或做部署。
