import { Eye } from "lucide-react"
import { useTranslation } from "react-i18next"
import { cn } from "@/lib/utils"

/**
 * 只读提示（DESIGN.md §7 "你是以只读方式打开的"）。以 viewer 身份打开行程时，
 * 编辑入口全部隐藏（PLAN.md §10.3），面板底栏的位置改放这条提示。
 * 中性色：它不是动作（不用品牌色），也不是警告（不用 --warning）。
 * 一行时是胶囊（高 32、圆角 16）；英文在窄面板里折成两行时自然变成圆角矩形。
 */
export function ReadOnlyBanner({ className }: { className?: string }) {
  const { t } = useTranslation()
  return (
    <p
      data-testid="read-only-banner"
      className={cn(
        "inline-flex min-w-0 items-center gap-2 rounded-md bg-surface-sunken px-3 py-2 text-caption text-ink-2",
        className,
      )}
    >
      <Eye className="size-3.5 shrink-0" aria-hidden="true" />
      <span className="min-w-0">{t("trip.readOnly")}</span>
    </p>
  )
}
