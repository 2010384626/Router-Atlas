import { type Day, formatDistance, formatLegSummary, type Stop } from "@route-atlas/core"
import { ArrowLeft, Check, ChevronLeft, MapPinOff } from "lucide-react"
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "motion/react"
import { type ReactNode, useEffect, useId, useRef } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { DayBadge } from "@/features/itinerary/DayBadge"
import { NavButton } from "@/features/nav/NavButton"
import { RouteStatus } from "@/features/route/RouteStatus"
import type { DayRouteState, RouteLegState } from "@/features/route/types"
import { type SyncState, SyncStatus } from "@/features/trip/SyncStatus"
import { useLang } from "@/lib/i18n"
import { dur, ease, spring } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { type GoProgress, isPreviousSwipe } from "./progress"

export function GoFrame({
  children,
  color,
  dayId,
}: {
  children: ReactNode
  color?: number
  dayId?: string
}) {
  return (
    <main
      data-testid="go-page"
      data-day={color}
      data-day-id={dayId}
      className="relative min-h-dvh bg-bg pb-[calc(24px+env(safe-area-inset-bottom))] pt-[calc(16px+env(safe-area-inset-top))]"
      style={{
        paddingLeft: "max(16px, env(safe-area-inset-left))",
        paddingRight: "max(16px, env(safe-area-inset-right))",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[60dvh]"
        style={{
          backgroundImage:
            color === undefined
              ? "var(--wash)"
              : "radial-gradient(70% 40% at 50% 0%, color-mix(in srgb, var(--day) 18%, transparent), transparent)",
        }}
      />
      <div className="relative mx-auto flex w-full max-w-[560px] flex-col gap-6">{children}</div>
    </main>
  )
}

export function GoUnavailable({
  kind,
  onBack,
  backTestId = "go-back",
}: {
  kind: "empty" | "dayMissing"
  onBack: () => void
  backTestId?: string
}) {
  const { t } = useTranslation()
  return (
    <section
      data-testid={kind === "empty" ? "go-empty" : "go-day-missing"}
      className="flex flex-col items-center gap-4 rounded-lg border border-float-line bg-surface p-5 text-center shadow-(--shadow-panel)"
    >
      <span className="grid size-11 place-items-center rounded-full bg-surface-sunken text-ink-2">
        <MapPinOff aria-hidden="true" className="size-5" />
      </span>
      <h1 className="text-title" aria-live="polite">
        {t(`go.${kind}`)}
      </h1>
      <p className="text-body text-ink-2">{t(`go.${kind}Hint`)}</p>
      <Button data-testid={backTestId} variant="primary" size="lg" onClick={onBack}>
        {t("go.backToTrip")}
      </Button>
    </section>
  )
}

export interface GoDayViewProps {
  day: Day
  dayNumber: number
  progress: GoProgress
  route: DayRouteState | null
  syncState: SyncState
  persistent: boolean
  onStep: (direction: -1 | 1, expectedStopId?: string | null) => void
  onBack: () => void
  onRetry: () => void
}

/** All progression here is local. No editing actions, map, undo manager or shared progress exist. */
export function GoDayView({
  day,
  dayNumber,
  progress,
  route,
  syncState,
  persistent,
  onStep,
  onBack,
  onRetry,
}: GoDayViewProps) {
  const { t } = useTranslation()
  const lang = useLang()
  const reduced = useReducedMotion()
  const index = day.stops.findIndex((stop) => stop.id === progress.currentStopId)
  const current = progress.complete ? undefined : day.stops[index]
  const next = current ? day.stops[index + 1] : undefined
  const canPrevious = progress.complete || index > 0
  const advanced = progress.complete ? day.stops.length : Math.max(0, index)
  const nextLeg = route?.legs.find((leg) => leg.fromId === current?.id && leg.toId === next?.id)
  const root = useRef<HTMLDivElement>(null)
  const focusOnStep = useRef(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const step = (direction: -1 | 1, expectedStopId?: string | null) => {
    focusOnStep.current = true
    onStep(direction, expectedStopId)
  }
  useEffect(() => {
    void progress.currentStopId
    void progress.complete
    if (!focusOnStep.current) return
    focusOnStep.current = false
    // The old card becomes inert while it exits. Restore a predictable keyboard/reader target.
    const heading = root.current?.querySelector<HTMLElement>("[data-go-current-heading]")
    ;(heading ?? headingRef.current)?.focus()
  }, [progress.currentStopId, progress.complete])

  return (
    <GoFrame color={day.color} dayId={day.id}>
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <IconButton
            data-testid="go-back"
            label={t("go.backToTrip")}
            size="float"
            onClick={onBack}
          >
            <ArrowLeft />
          </IconButton>
          <DayBadge n={dayNumber} />
          <SyncStatus state={syncState} />
          <span data-testid="go-progress" className="ms-auto text-label text-ink-2">
            {progress.complete
              ? t("go.complete")
              : t("go.progress", { index: current ? index + 1 : 0, total: day.stops.length })}
          </span>
        </div>
        {day.title && (
          <p className="break-words text-heading [overflow-wrap:anywhere]">{day.title}</p>
        )}
        <div
          data-testid="go-progressbar"
          role="progressbar"
          aria-label={t("go.progressLabel")}
          aria-valuemin={0}
          aria-valuemax={day.stops.length || 1}
          aria-valuenow={advanced}
          aria-valuetext={t("go.progressValue", { count: advanced, total: day.stops.length })}
          className="h-1 overflow-hidden rounded-full bg-surface-sunken"
        >
          <motion.div
            className="h-full origin-left rounded-full bg-day"
            initial={false}
            animate={{ width: `${day.stops.length ? (advanced / day.stops.length) * 100 : 0}%` }}
            transition={reduced ? { duration: 0 } : spring.smooth}
          />
        </div>
      </header>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {progress.complete
          ? t("go.complete")
          : current
            ? t("go.announce", { index: index + 1, total: day.stops.length, name: current.name })
            : t("go.empty")}
      </p>
      {day.stops.length === 0 ? (
        <GoUnavailable kind="empty" onBack={onBack} backTestId="go-empty-back" />
      ) : (
        <div ref={root} className="relative flex flex-col gap-5">
          <AnimatePresence initial={false} mode="popLayout">
            {[current, next].flatMap((stop) =>
              stop ? (
                <motion.div
                  key={stop.id}
                  layout={!reduced}
                  initial={{ opacity: 0, y: reduced ? 0 : 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    y: reduced ? 0 : -20,
                    transition: { duration: dur.fast, ease },
                  }}
                  transition={{ ...spring.smooth, opacity: { duration: dur.base, ease } }}
                >
                  <GoStop
                    stop={stop}
                    number={stop.id === current?.id ? index + 1 : index + 2}
                    current={stop.id === current?.id}
                    mode={day.mode}
                    leg={nextLeg}
                    canPrevious={canPrevious}
                    onArrive={() => step(1, stop.id)}
                    onPrevious={() => step(-1, stop.id)}
                  />
                </motion.div>
              ) : (
                []
              ),
            )}
            {progress.complete && (
              <motion.section
                key="complete"
                data-testid="go-complete"
                layout={!reduced}
                initial={{ opacity: 0, y: reduced ? 0 : 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: dur.fast, ease } }}
                transition={reduced ? { duration: dur.base, ease } : spring.smooth}
                className="flex flex-col items-center gap-4 rounded-lg border border-float-line bg-surface p-5 text-center shadow-(--shadow-panel)"
              >
                <span className="grid size-11 place-items-center rounded-full border border-success text-success">
                  <Check aria-hidden="true" className="size-6" />
                </span>
                <h1 ref={headingRef} tabIndex={-1} className="text-title">
                  {t("go.complete")}
                </h1>
                <p data-testid="go-complete-summary" className="text-body text-ink-2">
                  {t("go.completeSummary", {
                    count: day.stops.length,
                    distance: route?.total.estimate
                      ? t("route.approximateDistance", {
                          distance: formatDistance(lang, route.total.distanceM),
                        })
                      : formatDistance(lang, route?.total.distanceM ?? 0),
                  })}
                </p>
                <Button
                  data-testid="go-complete-back"
                  variant="primary"
                  size="lg"
                  onClick={onBack}
                  className="w-full"
                >
                  {t("go.backToTrip")}
                </Button>
              </motion.section>
            )}
          </AnimatePresence>
          <Button
            data-testid="go-previous"
            variant="text"
            size="lg"
            disabled={!canPrevious}
            onClick={() => step(-1)}
            className="self-center"
          >
            <ChevronLeft aria-hidden="true" />
            {t("go.previous")}
          </Button>
          <RouteStatus route={route} onRetry={onRetry} />
        </div>
      )}
      <p
        data-testid="go-local-progress"
        role={persistent ? undefined : "status"}
        className="text-center text-caption text-ink-2"
      >
        {t(persistent ? "go.localProgress" : "go.storageUnavailable")}
      </p>
    </GoFrame>
  )
}

function GoStop({
  stop,
  number,
  current,
  mode,
  leg,
  canPrevious,
  onArrive,
  onPrevious,
}: {
  stop: Stop
  number: number
  current: boolean
  mode: Day["mode"]
  leg?: RouteLegState
  canPrevious: boolean
  onArrive: () => void
  onPrevious: () => void
}) {
  const { t } = useTranslation()
  const lang = useLang()
  const present = useIsPresent()
  const titleId = useId()
  const swipeId = useId()
  const gesture = useRef<{ id: number; x: number; y: number } | null>(null)
  return (
    <div
      inert={!present}
      aria-hidden={!present || undefined}
      className="flex min-w-0 flex-col gap-3"
    >
      {!current && (
        <p data-testid={present ? "go-next-leg" : undefined} className="text-caption text-ink-2">
          {leg
            ? t("go.nextSummary", {
                summary: formatLegSummary(lang, {
                  distanceM: leg.leg.distanceM,
                  durationS: leg.leg.durationS,
                  estimate: leg.stale || leg.leg.source === "estimate",
                }),
              })
            : t("go.upNext")}
        </p>
      )}
      <article
        data-testid={present ? (current ? "go-current-stop" : "go-next-stop") : undefined}
        data-stop-id={stop.id}
        aria-labelledby={titleId}
        aria-describedby={current && canPrevious ? swipeId : undefined}
        className={cn(
          "min-w-0 border border-float-line bg-surface [overflow-wrap:anywhere]",
          current
            ? "touch-pan-y touch-pinch-zoom rounded-lg p-5 shadow-(--shadow-panel)"
            : "flex min-h-14 items-center gap-3 rounded-md px-3 py-3 opacity-70",
        )}
        onPointerDown={(event) => {
          if (!current || !canPrevious || event.pointerType === "mouse" || event.button !== 0)
            return
          // A second pointer cancels rather than turning a pinch gesture into an accidental step.
          if (!event.isPrimary) {
            gesture.current = null
            return
          }
          gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
        }}
        onPointerCancel={() => {
          gesture.current = null
        }}
        onPointerUp={(event) => {
          const start = gesture.current
          gesture.current = null
          if (
            present &&
            start?.id === event.pointerId &&
            isPreviousSwipe(event.clientX - start.x, event.clientY - start.y)
          )
            onPrevious()
        }}
      >
        <span
          aria-hidden="true"
          className={cn(
            "grid shrink-0 place-items-center rounded-full bg-day font-bold text-day-on",
            current ? "mb-4 size-11 text-title" : "size-[26px] text-label",
          )}
        >
          {number}
        </span>
        {current ? (
          <>
            <h1
              id={titleId}
              data-go-current-heading={present ? "" : undefined}
              tabIndex={-1}
              className="text-[24px] leading-8 font-semibold"
            >
              {stop.name}
            </h1>
            {stop.address && <p className="mt-2 text-body text-ink-2">{stop.address}</p>}
            {stop.note && (
              <div className="mt-4 rounded-md bg-surface-sunken p-3">
                <p className="mb-1 text-caption text-ink-2">{t("itinerary.noteLabel")}</p>
                <p
                  data-testid={present ? "go-note" : undefined}
                  className="whitespace-pre-wrap text-body"
                >
                  {stop.note}
                </p>
              </div>
            )}
            <span id={swipeId} className="sr-only">
              {t("go.swipeHint")}
            </span>
          </>
        ) : (
          <h2 id={titleId} className="min-w-0 text-heading">
            {stop.name}
          </h2>
        )}
      </article>
      {current && present && (
        <>
          <NavButton
            placeName={stop.name}
            destination={stop}
            mode={mode}
            variant="primary"
            className="w-full"
          />
          <Button
            data-testid={present ? "go-arrived" : undefined}
            size="lg"
            onClick={onArrive}
            className="w-full"
          >
            <Check aria-hidden="true" />
            {t("go.arrived")}
          </Button>
        </>
      )}
    </div>
  )
}
