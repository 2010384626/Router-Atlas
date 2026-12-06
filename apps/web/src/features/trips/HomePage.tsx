import { useTranslation } from "react-i18next"
import { LanguageToggle } from "@/components/ui/language-toggle"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { BrandMark } from "./BrandMark"

/**
 * M1 占位首页（行程列表在 M4，引导区在 M8）。
 * 顶栏按 DESIGN.md §9：高 64px、透明底；左侧产品标志 + 产品名（title），右侧语言切换、主题切换。
 * "在手机上继续"和"新建行程"等功能就绪后再加入顶栏；"滚动后变毛玻璃"留到页面有长内容的 M4。
 */
export function HomePage() {
  const { t } = useTranslation()
  const lang = useLang()
  return (
    <div className="wash min-h-dvh bg-bg">
      <header className="mx-auto flex h-16 max-w-[1040px] items-center gap-4 px-4 md:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <BrandMark />
          <span data-testid="app-name" className="ellipsis text-title text-ink">
            {t("common.appName")}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto flex max-w-[1040px] flex-col items-center gap-4 px-4 pt-24 text-center md:px-6">
        <h1
          data-testid="home-title"
          className="max-w-[680px] text-balance text-display-sm text-ink md:text-display"
        >
          {t("home.title")}
        </h1>
        {/* 副标题最大宽：中文 460px，英文 540px（DESIGN.md §9） */}
        <p
          data-testid="home-subtitle"
          className={cn("text-lead text-ink-2", lang === "en" ? "max-w-[540px]" : "max-w-[460px]")}
        >
          {t("home.subtitle")}
        </p>
      </main>
    </div>
  )
}
