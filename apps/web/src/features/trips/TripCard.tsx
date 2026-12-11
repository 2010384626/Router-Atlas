import type { TripListItem, TripSnapshot } from "@route-atlas/core"
import { formatRelativeTime } from "@route-atlas/core/format"
import { Ellipsis, MapPin } from "lucide-react"
import { type CSSProperties, lazy, Suspense, useState } from "react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router"
import { IconButton } from "@/components/ui/icon-button"
import { useLang } from "@/lib/i18n"
import { dur } from "@/lib/motion"
import { queryClient } from "@/lib/query"
import { readTripPreview, type TripPreview } from "./tripPreview"

const TripCardMenu = lazy(() =>
  import("./HomeMenus").then((module) => ({ default: module.TripCardMenu })),
)

export type TripMenuAction = "rename" | "duplicate" | "delete" | "leave"

export function TripCard({
  trip,
  index,
  onAction,
  onInteract,
}: {
  trip: TripListItem
  index: number
  onAction: (action: TripMenuAction, trip: TripListItem) => void
  onInteract: () => void
}) {
  const { t } = useTranslation()
  const lang = useLang()
  const [snapshot] = useState<TripPreview | null>(
    () =>
      queryClient.getQueryData<TripSnapshot>(["local-trip", trip.id]) ?? readTripPreview(trip.id),
  )
  const [menuRequested, setMenuRequested] = useState(false)
  const openMenu = () => {
    onInteract()
    setMenuRequested(true)
  }
  const trigger = (
    <IconButton
      data-testid="trip-card-menu"
      label={t("a11y.moreActions")}
      aria-haspopup="menu"
      aria-expanded={false}
      aria-busy={menuRequested || undefined}
      onClick={openMenu}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault()
          openMenu()
        }
      }}
    >
      <Ellipsis aria-hidden="true" />
    </IconButton>
  )
  const colors = [...new Set(snapshot?.days.map((day) => day.color) ?? [0])].slice(0, 6)
  return (
    <article
      data-testid="trip-card"
      data-trip-id={trip.id}
      className="trip-card group relative overflow-hidden rounded-lg bg-surface"
      style={
        {
          "--home-card-duration": `${dur.base}s`,
          animationDelay: `${Math.min(index * 0.04, 0.3)}s`,
        } as CSSProperties
      }
    >
      <Link
        to={`/trip/${trip.id}`}
        data-testid="trip-card-open"
        className="block h-full rounded-lg"
      >
        <TripThumbnail snapshot={snapshot ?? null} />
        <div className="flex flex-col gap-2 p-4">
          <h3 className="ellipsis pe-8 text-heading text-ink">{trip.title}</h3>
          <p className="text-caption text-ink-2" data-testid="trip-card-info">
            {trip.regionName} · {t("home.cardDays", { count: trip.dayCount })} ·{" "}
            {t("home.cardPlaces", { count: trip.stopCount })}
          </p>
          <p className="text-caption text-ink-3">{formatRelativeTime(lang, trip.updatedAt)}</p>
          <div className="flex h-2 gap-1" aria-hidden="true">
            {colors.map((color) => (
              <span key={color} data-day={color} className="size-2 rounded-full bg-day" />
            ))}
          </div>
        </div>
      </Link>
      <div className="absolute top-36 right-3 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
        {menuRequested ? (
          <Suspense fallback={trigger}>
            <TripCardMenu trip={trip} onAction={onAction} />
          </Suspense>
        ) : (
          trigger
        )}
      </div>
    </article>
  )
}

function TripThumbnail({ snapshot }: { snapshot: TripPreview | null }) {
  const stops = snapshot?.days.flatMap((day) => day.stops) ?? []
  const firstColor = snapshot?.days[0]?.color ?? 0
  const minLat = Math.min(...stops.map((stop) => stop.lat)),
    maxLat = Math.max(...stops.map((stop) => stop.lat))
  const minLng = Math.min(...stops.map((stop) => stop.lng)),
    maxLng = Math.max(...stops.map((stop) => stop.lng))
  const width = maxLng - minLng,
    height = maxLat - minLat
  const scale =
    width || height ? Math.min(width ? 248 / width : Infinity, height ? 84 / height : Infinity) : 1
  const xy = (stop: { lat: number; lng: number }) => [
    160 + (stop.lng - (minLng + maxLng) / 2) * scale,
    66 - (stop.lat - (minLat + maxLat) / 2) * scale,
  ]
  return (
    <div
      data-day={firstColor}
      data-testid="trip-thumbnail"
      data-preview-ready={stops.length > 0}
      className="trip-thumbnail relative grid h-[132px] place-items-center"
      aria-hidden="true"
    >
      {stops.length ? (
        <svg viewBox="0 0 320 132" className="size-full" role="presentation">
          {snapshot?.days.map((day) => (
            <g key={day.id} data-day={day.color} className="text-day">
              <polyline
                points={day.stops.map((stop) => xy(stop).join(",")).join(" ")}
                stroke="currentColor"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
                fill="none"
              />
              {day.stops.map((stop) => {
                const [cx, cy] = xy(stop)
                return (
                  <circle
                    key={stop.id}
                    cx={cx}
                    cy={cy}
                    r="5"
                    fill="currentColor"
                    stroke="var(--on-brand)"
                    strokeWidth="2"
                  />
                )
              })}
            </g>
          ))}
        </svg>
      ) : (
        <>
          <div className="trip-thumbnail-dots absolute inset-0" />
          <MapPin className="size-8 text-day-text opacity-40" />
        </>
      )}
    </div>
  )
}
