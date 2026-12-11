import { formatDuration, type TransitStep } from "@route-atlas/core"
import { ArrowRight, BusFront, TrainFront, TrainFrontTunnel } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useLang } from "@/lib/i18n"
import { chipTextColor } from "@/lib/transitColor"

type Ride = Extract<TransitStep, { kind: "ride" }>
const VEHICLE_ICONS = { BUS: BusFront, SUBWAY: TrainFrontTunnel, RAIL: TrainFront }

function RideDetails({ ride }: { ride: Ride }) {
  const { t } = useTranslation()
  const Icon = VEHICLE_ICONS[ride.vehicle]
  const ink = chipTextColor(ride.color)
  const stations = [
    ride.fromStation && t("route.boardAt", { station: ride.fromStation }),
    ride.toStation && t("route.getOffAt", { station: ride.toStation }),
    ride.stationCount !== undefined && t("route.stationCount", { count: ride.stationCount }),
  ]
    .filter(Boolean)
    .join(" · ")
  return (
    <div className="flex min-w-0 flex-col items-start gap-1">
      <span
        data-testid="transit-chip"
        data-vehicle={ride.vehicle}
        className="inline-flex min-h-5 max-w-full items-center gap-1 rounded-full bg-day-tint px-2 text-micro font-semibold text-day-text"
        style={ink ? { backgroundColor: ride.color, color: ink } : undefined}
      >
        <Icon
          role="img"
          aria-label={t(`route.vehicle.${ride.vehicle}`)}
          className="size-3 shrink-0"
        />
        <span className="min-w-0 wrap-anywhere">{ride.title}</span>
      </span>
      {stations && (
        <span data-testid="transit-stations" className="max-w-full wrap-anywhere text-ink-2">
          {stations}
        </span>
      )}
    </div>
  )
}

/** All figures and line details come from the same leg as the map geometry. */
export function TransitDetails({
  steps,
  estimate,
}: {
  steps: readonly TransitStep[]
  estimate: boolean
}) {
  const { t } = useTranslation()
  const lang = useLang()
  if (!steps.length) return null
  const rides = steps.filter((step) => step.kind === "ride")
  const walkS = steps.reduce((sum, step) => sum + (step.kind === "walk" ? step.durationS : 0), 0)
  // Whole-leg durations round up to at least a minute. A ride with no walking must still say zero.
  const duration = walkS === 0 ? t("route.zeroMinutes") : formatDuration(lang, walkS)
  return (
    <div className="flex min-w-0 basis-full flex-col items-start gap-1 pb-1">
      {rides.length > 0 && (
        <ol className="flex min-w-0 max-w-full flex-wrap items-start gap-1">
          {rides.map((ride, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: rides are an immutable ordered plan and a line may occur more than once.
            <li key={index} className="flex min-w-0 max-w-full items-start gap-1">
              {index > 0 && <ArrowRight aria-hidden="true" className="mt-1 size-3 shrink-0" />}
              <RideDetails ride={ride} />
            </li>
          ))}
        </ol>
      )}
      <span data-testid="transit-summary" className="text-ink-2">
        {rides.length
          ? t("route.transitSummary", {
              count: rides.length - 1,
              duration:
                estimate && walkS > 0 ? t("route.approximateDuration", { duration }) : duration,
            })
          : t("route.directWalk")}
      </span>
    </div>
  )
}
