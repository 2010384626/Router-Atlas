import { useTranslation } from "react-i18next"
import { LanguageToggle } from "@/components/ui/language-toggle"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { BrandSection } from "./sections/BrandSection"
import { ItinerarySection } from "./sections/ItinerarySection"
import { LayoutSection } from "./sections/LayoutSection"
import { PrimitivesSection } from "./sections/PrimitivesSection"
import { SearchSection } from "./sections/SearchSection"
import { StatesSection } from "./sections/StatesSection"
import { TokensSection } from "./sections/TokensSection"

/**
 * /dev/kit 组件陈列页（仅开发环境，PLAN.md §10.1）。主题和语言都可切换。
 * 每个分区是一个独立文件（sections/），各自展示一组组件及其全部状态。
 */
export function DevKitPage() {
  const { t } = useTranslation()
  const sections = [
    { id: "tokens", title: t("devkit.sections.tokens"), Body: TokensSection },
    { id: "primitives", title: t("devkit.sections.primitives"), Body: PrimitivesSection },
    { id: "itinerary", title: t("devkit.sections.itinerary"), Body: ItinerarySection },
    { id: "search", title: t("devkit.sections.search"), Body: SearchSection },
    { id: "layout", title: t("devkit.sections.layout"), Body: LayoutSection },
    { id: "states", title: t("devkit.sections.states"), Body: StatesSection },
    { id: "brand", title: t("brand.kit"), Body: BrandSection },
  ]
  return (
    <div data-testid="dev-kit" className="min-h-dvh bg-bg">
      <header className="glass sticky top-0 z-(--z-map-ui) border-x-0 border-t-0">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-4 px-4 md:px-6">
          <div className="min-w-0 flex-1">
            <h1 className="ellipsis text-title text-ink">{t("devkit.title")}</h1>
          </div>
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto flex max-w-[1200px] flex-col gap-12 px-4 py-8 md:px-6">
        <p className="text-body text-ink-2">{t("devkit.subtitle")}</p>
        {sections.map(({ id, title, Body }) => (
          <section
            key={id}
            id={id}
            data-testid={`kit-section-${id}`}
            className="flex flex-col gap-4"
          >
            <h2 className="text-title text-ink">{title}</h2>
            <Body />
          </section>
        ))}
      </main>
    </div>
  )
}
