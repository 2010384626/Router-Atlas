import { CalendarDays, Navigation, Plus, Users } from "lucide-react"
import { type CSSProperties, Fragment, useId } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { useLang } from "@/lib/i18n"
import { dur, stagger } from "@/lib/motion"
import { splitHomeTitle } from "./homeTitle"

const features = [
  { key: "collab", day: 0, Icon: Users },
  { key: "days", day: 3, Icon: CalendarDays },
  { key: "nav", day: 1, Icon: Navigation },
] as const

/** Original, deliberately non-geographic illustration. No SDK, document or geo client. */
const sampleDays = [
  {
    day: 0,
    path: "M86 100 Q160 36 252 76 Q352 80 400 148",
    stops: [
      [86, 100],
      [252, 76],
      [400, 148],
    ],
  },
  {
    day: 1,
    path: "M400 224 Q564 240 608 96",
    stops: [
      [400, 224],
      [608, 96],
    ],
  },
] as const

export function HomeIntro({ onCreate }: { onCreate: () => void }) {
  const { t } = useTranslation()
  const lang = useLang()
  const gradient = useId()
  const grid = useId()
  const title = t("home.title")
  const parts = splitHomeTitle(title, t("home.titleHighlight"), lang)
  const unitCount = parts.reduce((sum, part) => sum + part.units.length, 0)
  const titleEnd = stagger(unitCount - 1) + dur.base
  const timings = {
    "--home-enter-duration": `${dur.base}s`,
    "--home-title-end": `${titleEnd}s`,
    "--home-underline-duration": `${dur.slow}s`,
    "--home-route-start": `${titleEnd + dur.slow}s`,
    "--home-route-duration": `${dur.route}s`,
  } as CSSProperties
  return (
    <section className="home-intro" data-testid="home-intro" style={timings}>
      <h1
        data-testid="home-title"
        aria-label={title}
        className="home-title max-w-[680px] text-balance text-display-sm text-ink md:text-display"
      >
        <span aria-hidden="true" key={lang}>
          {parts.map((part) => {
            const units = part.units.map(({ text, index }) => (
              <span
                key={index}
                data-testid="home-title-unit"
                className="home-title-unit"
                style={{ animationDelay: `${stagger(index)}s` }}
              >
                {text}
              </span>
            ))
            return part.highlighted ? (
              <span className="home-title-highlight" key={part.units[0].index}>
                {units}
                <svg
                  className="home-title-underline"
                  data-testid="home-title-underline"
                  viewBox="0 0 100 12"
                  preserveAspectRatio="none"
                  focusable="false"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id={gradient} x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0%" stopColor="var(--aurora-0)" />
                      <stop offset="52%" stopColor="var(--aurora-1)" />
                      <stop offset="100%" stopColor="var(--aurora-2)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M3 8 Q44 2 97 5"
                    pathLength="1"
                    fill="none"
                    stroke={`url(#${gradient})`}
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            ) : (
              <Fragment key={part.units[0].index}>{units}</Fragment>
            )
          })}
        </span>
      </h1>
      <p data-testid="home-subtitle" className="home-subtitle text-lead text-ink-2" lang={lang}>
        {t("home.subtitle")}
      </p>
      <Button data-testid="new-trip-empty" variant="primary" size="lg" onClick={onCreate}>
        <Plus aria-hidden="true" />
        {t("home.newTrip")}
      </Button>
      <ul className="home-features" data-testid="home-features">
        {features.map(({ key, day, Icon }) => (
          <li key={key} className="home-feature" data-testid={`home-feature-${key}`}>
            <span
              data-day={day}
              className="grid size-5 shrink-0 place-items-center rounded-full bg-day-tint text-day-text"
            >
              <Icon aria-hidden="true" className="size-3" />
            </span>
            {t(`home.features.${key}`)}
          </li>
        ))}
      </ul>
      <figure
        className="home-sample"
        data-testid="home-sample"
        aria-label={t("home.sampleDescription")}
      >
        <div className="home-sample-map" aria-hidden="true">
          <svg
            className="size-full"
            viewBox="0 0 720 280"
            preserveAspectRatio="none"
            focusable="false"
            aria-hidden="true"
          >
            <defs>
              <pattern id={grid} width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M40 0H0V40" fill="none" stroke="var(--map-grid)" strokeWidth="1" />
              </pattern>
              <mask id={`${grid}-reveal`}>
                {sampleDays.map(({ day, path }) => (
                  <path key={day} d={path} pathLength="1" className="home-sample-reveal" />
                ))}
              </mask>
            </defs>
            <path d="M0 210 Q200 140 280 210 T720 220 V280 H0Z" fill="var(--map-water)" />
            <rect x="500" y="24" width="128" height="120" rx="24" fill="var(--map-green)" />
            <rect width="720" height="280" fill={`url(#${grid})`} />
            <path
              d="M0 156L720 156 M180 0V280 M440 0V280"
              fill="none"
              stroke="var(--map-road-case)"
              strokeWidth="18"
            />
            <path
              d="M0 156L720 156 M180 0V280 M440 0V280"
              fill="none"
              stroke="var(--map-road)"
              strokeWidth="16"
            />
            <g mask={`url(#${grid}-reveal)`}>
              {sampleDays.map(({ day, path }) => (
                <g key={day} data-day={day}>
                  <path className="home-sample-route-edge" d={path} />
                  <path className="home-sample-route" d={path} />
                </g>
              ))}
            </g>
          </svg>
          {sampleDays.map(({ day, stops }) =>
            stops.map(([x, y], index) => (
              <div
                key={`${day}:${x}:${y}`}
                data-day={day}
                className="home-sample-place"
                style={{ left: `${x / 7.2}%`, top: `${y / 2.8}%` }}
              >
                {index === 0 && (
                  <span className="home-sample-day" data-testid="home-sample-day">
                    {t("common.dayN", { n: day + 1 })}
                  </span>
                )}
                <span className="home-sample-number" data-testid="home-sample-stop">
                  {index + 1}
                </span>
              </div>
            )),
          )}
        </div>
        <figcaption className="home-sample-caption" data-testid="home-sample-caption">
          {t("home.sampleCaption")}
        </figcaption>
      </figure>
    </section>
  )
}
