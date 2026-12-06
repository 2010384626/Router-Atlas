import { zhCN } from "@/locales/zh-CN"

/** M0 占位首页。M1 接入 i18next 与设计令牌后替换。 */
export function App() {
  return (
    <main className="flex min-h-dvh items-center justify-center">
      <h1 data-testid="app-name" className="text-3xl font-semibold">
        {zhCN.common.appName}
      </h1>
    </main>
  )
}
