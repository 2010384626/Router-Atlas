import type { TripListItem } from "@route-atlas/core"
import { Ellipsis, Plus, Smartphone } from "lucide-react"
import { lazy, Suspense, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import type { HomeTripAction } from "./HomeDialogs"
import { TripCard } from "./TripCard"

const HomeMoreMenu = lazy(() =>
  import("./HomeMenus").then((module) => ({ default: module.HomeMoreMenu })),
)

export function HomeMemberActions({ onTransfer }: { onTransfer: () => void }) {
  const { t } = useTranslation()
  const [menuRequested, setMenuRequested] = useState(false)
  const trigger = (
    <IconButton
      label={t("a11y.moreActions")}
      data-testid="home-more"
      aria-haspopup="menu"
      aria-expanded={false}
      aria-busy={menuRequested || undefined}
      onClick={() => setMenuRequested(true)}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault()
          setMenuRequested(true)
        }
      }}
    >
      <Ellipsis aria-hidden="true" />
    </IconButton>
  )
  return (
    <>
      <Button
        variant="text"
        className="max-md:hidden"
        data-testid="home-continue-on-phone"
        onClick={onTransfer}
      >
        <Smartphone aria-hidden="true" />
        {t("common.continueOnPhone")}
      </Button>
      <div className="md:hidden">
        {menuRequested ? (
          <Suspense fallback={trigger}>
            <HomeMoreMenu onTransfer={onTransfer} />
          </Suspense>
        ) : (
          trigger
        )}
      </div>
    </>
  )
}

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
    <section className="pt-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-title">{t("home.myTrips")}</h1>
        <span className="text-caption text-ink-3">
          {t("home.tripCount", { count: trips.length })}
        </span>
      </div>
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
    </section>
  )
}
