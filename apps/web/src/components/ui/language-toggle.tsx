import { useTranslation } from "react-i18next"
import { type Lang, setLang, useLang } from "@/lib/i18n"
import { SegmentedControl } from "./segmented-control"

/**
 * 语言切换（DESIGN.md §4.8）：两段的分段控件，高 28px。
 * 文字固定为"中"和"EN"（语言名称，不随界面语言变化），取自 common.langNames（两个语言文件里值相同）。
 */
export function LanguageToggle({
  className,
  lightweight = false,
}: {
  className?: string
  lightweight?: boolean
}) {
  const { t } = useTranslation()
  const lang = useLang()
  return (
    <SegmentedControl<Lang>
      size="sm"
      lightweightIndicator={lightweight}
      value={lang}
      onValueChange={setLang}
      aria-label={t("a11y.switchLanguage")}
      data-testid="lang-toggle"
      className={className}
      options={[
        {
          value: "zh-CN",
          label: t("common.langNames.zhCN"),
          lang: "zh-CN",
          testId: "lang-option-zh-CN",
        },
        { value: "en", label: t("common.langNames.en"), lang: "en", testId: "lang-option-en" },
      ]}
    />
  )
}
