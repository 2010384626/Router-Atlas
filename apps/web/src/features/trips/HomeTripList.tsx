import type { TripListItem } from "@route-atlas/core"
import { Plus } from "lucide-react"
import { useTranslation } from "react-i18next"
import type { HomeTripAction } from "./HomeDialogs"
import { TripCard } from "./TripCard"

export function HomeTripList({
  trips,
  onCreate,
  onAction,
  onInteract,
}: {
  trips: TripListItem[]
  onCreate: () => void
  onAction: (action: HomeTripAction) => void
  onInteract: () => void
}) {
  const { t } = useTranslation()
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-testid="trip-grid">
      <button
        type="button"
        data-testid="new-trip-card"
        onClick={onCreate}
        className="flex min-h-60 flex-col items-center justify-center gap-4 rounded-lg border-[1.5px] border-line-strong border-dashed bg-surface-2 text-label text-ink hover:border-brand"
      >
        <span className="grid size-11 place-items-center rounded-full bg-brand-tint text-brand-text">
          <Plus aria-hidden="true" className="size-5" />
        </span>
        {t("home.newTrip")}
      </button>
      {trips.map((trip, index) => (
        <TripCard
          key={trip.id}
          trip={trip}
          index={index}
          onAction={(kind, trip) => onAction({ kind, trip })}
          onInteract={onInteract}
        />
      ))}
    </div>
  )
}
