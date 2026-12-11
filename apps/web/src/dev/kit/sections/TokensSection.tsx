import type { ReactNode } from "react"
import { useTranslation } from "react-i18next"
import { Avatar } from "@/components/ui/avatar"
import { demoTrip } from "@/dev/fixtures/demoTrip"
import { cn } from "@/lib/utils"

/**
 * /dev/kit · 令牌（DESIGN.md §2）：中性色、品牌色、语义色、8 个每日颜色（填充 / 其上文字 / 文字色 / 淡底）、
 * 8 个协作者色、字号表、圆角、阴影、毛玻璃 / 光晕 / 极光。色块直接取 CSS 变量，切主题时一起变。
 * 令牌名（CSS 变量名）是代码标识，不翻译。
 */

const NEUTRALS = [
  "--bg",
  "--surface",
  "--surface-2",
  "--surface-sunken",
  "--ink",
  "--ink-2",
  "--ink-3",
  "--line",
  "--line-strong",
  "--scrim",
] as const

const BRAND = [
  "--brand",
  "--brand-hover",
  "--on-brand",
  "--brand-text",
  "--brand-tint",
  "--brand-tint-hover",
  "--focus",
] as const

const SEMANTIC = [
  { token: "--success", sample: "trip.sync.synced" },
  { token: "--warning", sample: "trip.sync.offline" },
  { token: "--danger", sample: "common.delete" },
] as const

const EIGHT = [0, 1, 2, 3, 4, 5, 6, 7] as const

const TYPE_SCALE = [
  { token: "display", className: "text-display", spec: "44 / 52 · 700", sample: "home.titleLine1" },
  {
    token: "display-sm",
    className: "text-display-sm",
    spec: "32 / 40 · 700",
    sample: "home.titleLine1",
  },
  { token: "title", className: "text-title", spec: "20 / 28 · 600", sample: "home.myTrips" },
  { token: "heading", className: "text-heading", spec: "15 / 22 · 600", sample: null },
  { token: "body", className: "text-body", spec: "15 / 22 · 400", sample: "itinerary.emptyDay" },
  { token: "lead", className: "text-lead", spec: "17 / 26 · 400", sample: "itinerary.emptyDay" },
  { token: "label", className: "text-label", spec: "13 / 18 · 500", sample: "itinerary.addDay" },
  {
    token: "caption",
    className: "text-caption",
    spec: "12 / 16 · 400",
    sample: "optimize.disabledHint",
  },
  { token: "micro", className: "text-micro", spec: "11 / 14 · 700", sample: "common.dayN" },
] as const

const RADII = [
  { token: "--r-sm", className: "rounded-sm", value: "10" },
  { token: "--r-md", className: "rounded-md", value: "16" },
  { token: "--r-lg", className: "rounded-lg", value: "24" },
  { token: "--r-full", className: "rounded-full", value: "999" },
] as const

const SHADOWS = [
  { token: "--shadow-panel", className: "shadow-(--shadow-panel)" },
  { token: "--shadow-pop", className: "shadow-(--shadow-pop)" },
  { token: "--shadow-drag", className: "shadow-(--shadow-drag)" },
  { token: "--shadow-card", className: "shadow-(--shadow-card)" },
  { token: "--shadow-marker", className: "shadow-(--shadow-marker)" },
  { token: "--shadow-seg", className: "shadow-(--shadow-seg)" },
  { token: "--shadow-brand", className: "shadow-(--shadow-brand)" },
] as const

function KitCard({
  title,
  children,
  className,
  testId,
}: {
  title: string
  children: ReactNode
  className?: string
  testId?: string
}) {
  return (
    <div
      data-testid={testId}
      className={cn(
        "flex min-w-0 flex-col gap-3 rounded-lg border border-float-line bg-surface p-4 shadow-(--shadow-card)",
        className,
      )}
    >
      <h3 className="text-heading text-ink">{title}</h3>
      {children}
    </div>
  )
}

/** 令牌名（CSS 变量名，属于代码标识，不翻译） */
function TokenName({ children }: { children: ReactNode }) {
  return <code className="ellipsis block font-sans text-caption text-ink-3">{children}</code>
}

function SwatchGrid({ tokens }: { tokens: readonly string[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-3">
      {tokens.map((token) => (
        <div key={token} className="flex min-w-0 flex-col gap-1.5">
          <div
            className="h-10 rounded-sm border border-line"
            style={{ background: `var(${token})` }}
          />
          <TokenName>{token}</TokenName>
        </div>
      ))}
    </div>
  )
}

export function TokensSection() {
  const { t } = useTranslation()
  const k = "devkit.primitivesKit.tokens" as const
  const sampleStop = demoTrip.days[0]?.stops[0]?.name ?? ""

  return (
    <div data-testid="kit-tokens" className="grid items-start gap-4 lg:grid-cols-2">
      <KitCard title={t(`${k}.neutral`)} testId="kit-tokens-neutral">
        <SwatchGrid tokens={NEUTRALS} />
      </KitCard>

      <KitCard title={t(`${k}.brand`)} testId="kit-tokens-brand">
        <SwatchGrid tokens={BRAND} />
      </KitCard>

      <KitCard title={t(`${k}.semantic`)} testId="kit-tokens-semantic">
        <div className="grid grid-cols-3 gap-3">
          {SEMANTIC.map(({ token, sample }) => (
            <div key={token} className="flex min-w-0 flex-col gap-1.5">
              <div className="h-10 rounded-sm" style={{ background: `var(${token})` }} />
              <span
                className="ellipsis text-label font-semibold"
                style={{ color: `var(${token})` }}
              >
                {t(sample)}
              </span>
              <TokenName>{token}</TokenName>
            </div>
          ))}
        </div>
      </KitCard>

      <KitCard title={t(`${k}.effects`)} testId="kit-tokens-effects">
        <div className="grid grid-cols-3 gap-3">
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="grid h-16 place-items-center overflow-hidden rounded-md bg-map-land">
              <span className="glass h-8 w-16 rounded-full shadow-(--shadow-panel)" />
            </div>
            <TokenName>glass</TokenName>
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="wash h-16 rounded-md border border-line bg-bg" />
            <TokenName>--wash</TokenName>
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="aurora h-16 rounded-md" />
            <TokenName>--aurora</TokenName>
          </div>
        </div>
      </KitCard>

      <KitCard title={t(`${k}.day`)} className="lg:col-span-2" testId="kit-tokens-day">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-caption text-ink-2" data-day={0}>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-3 rounded-full bg-day" />
            {t(`${k}.dayFill`)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-3 rounded-full bg-day-text" />
            {t(`${k}.dayText`)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-3 rounded-full bg-day-tint ring-1 ring-line" />
            {t(`${k}.dayTint`)}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-3 md:grid-cols-8">
          {EIGHT.map((day) => (
            <div
              key={day}
              data-day={day}
              data-testid={`token-day-${day}`}
              className="flex min-w-0 flex-col items-start gap-2"
            >
              <span className="inline-flex h-6 items-center whitespace-nowrap rounded-full bg-day px-2.5 text-caption font-bold text-day-on">
                {t("common.dayN", { n: day + 1 })}
              </span>
              <span className="grid size-[26px] place-items-center rounded-full bg-day text-label font-bold text-day-on">
                {day + 1}
              </span>
              <span className="text-heading text-day-text">{t("common.dayN", { n: day + 1 })}</span>
              <span className="inline-flex h-8 w-full items-center whitespace-nowrap rounded-sm bg-day-tint px-2 text-caption font-medium text-day-text">
                {t("common.dayN", { n: day + 1 })}
              </span>
              <TokenName>{`--day-${day}`}</TokenName>
            </div>
          ))}
        </div>
      </KitCard>

      <KitCard title={t(`${k}.peer`)} testId="kit-tokens-peer">
        <div className="grid grid-cols-4 gap-3 md:grid-cols-8 lg:grid-cols-4">
          {EIGHT.map((peer) => (
            <div key={peer} className="flex min-w-0 flex-col items-start gap-1.5">
              <Avatar name={String(peer)} color={peer} />
              <TokenName>{`--peer-${peer}`}</TokenName>
            </div>
          ))}
        </div>
      </KitCard>

      <KitCard title={t(`${k}.radius`)} testId="kit-tokens-radius">
        <div className="grid grid-cols-4 gap-3">
          {RADII.map((radius) => (
            <div key={radius.token} className="flex min-w-0 flex-col gap-1.5">
              <div
                className={cn("h-14 border border-line-strong bg-surface-2", radius.className)}
              />
              <TokenName>{`${radius.token} · ${radius.value}`}</TokenName>
            </div>
          ))}
        </div>
      </KitCard>

      <KitCard title={t(`${k}.type`)} className="lg:col-span-2" testId="kit-tokens-type">
        <div className="flex flex-col divide-y divide-line">
          {TYPE_SCALE.map((row) => (
            <div
              key={row.token}
              className="grid grid-cols-[88px_minmax(0,1fr)] items-baseline gap-x-4 py-2 first:pt-0 last:pb-0 md:grid-cols-[112px_minmax(0,1fr)_120px]"
            >
              <TokenName>{row.token}</TokenName>
              <span className={cn("ellipsis text-ink", row.className)}>
                {row.sample === null ? (
                  <span lang="zh-CN">{sampleStop}</span>
                ) : row.sample === "common.dayN" ? (
                  t(row.sample, { n: 2 })
                ) : (
                  t(row.sample)
                )}
              </span>
              <span className="text-caption text-ink-3 max-md:col-start-2">{row.spec}</span>
            </div>
          ))}
        </div>
      </KitCard>

      <KitCard title={t(`${k}.shadow`)} className="lg:col-span-2" testId="kit-tokens-shadow">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-x-4 gap-y-4 rounded-md bg-bg p-4">
          {SHADOWS.map((shadow) => (
            <div key={shadow.token} className="flex min-w-0 flex-col gap-2">
              <div className={cn("h-12 rounded-md bg-surface", shadow.className)} />
              <TokenName>{shadow.token}</TokenName>
            </div>
          ))}
        </div>
      </KitCard>
    </div>
  )
}
