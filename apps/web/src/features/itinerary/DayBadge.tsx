import { useTranslation } from "react-i18next"
import { cn } from "@/lib/utils"

type DayBadgeProps =
  | {
      /** Day N 的 N（从 1 开始） */
      n: number
      /** 每日色号 0–7；不传时沿用外层 data-day 作用域的颜色 */
      color?: number
      pool?: false
      className?: string
    }
  | {
      /** 待安排的中性徽标 */
      pool: true
      n?: undefined
      color?: undefined
      className?: string
    }

/**
 * Day 徽标（DESIGN.md §4.3）：胶囊，高 24px，内边距 0 10，该天填充色底 + --day-N-on 文字，12px / 700。
 * pool：中性胶囊（--surface-sunken 底、--ink-2 文字），内容"待安排"。
 */
export function DayBadge(props: DayBadgeProps) {
  const { t } = useTranslation()
  return (
    <span
      data-testid="day-badge"
      data-day={props.pool ? undefined : props.color}
      className={cn(
        "inline-flex h-6 shrink-0 items-center whitespace-nowrap rounded-full px-2.5 text-caption transition-colors duration-200 ease-ra motion-reduce:transition-none",
        props.pool ? "bg-surface-sunken font-semibold text-ink-2" : "bg-day font-bold text-day-on",
        props.className,
      )}
    >
      {props.pool ? t("itinerary.pool") : t("common.dayN", { n: props.n })}
    </span>
  )
}
