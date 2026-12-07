import type { Day, TripDetail } from "@route-atlas/core"
import { ArrowLeft } from "lucide-react"
import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate, useParams, useSearchParams } from "react-router"
import type * as Y from "yjs"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { Skeleton } from "@/components/ui/skeleton"
import { useCollaboration } from "@/features/collab/useCollaboration"
import type { DayRoutesState } from "@/features/route/types"
import type { SyncState } from "@/features/trip/SyncStatus"
import { TripNotFound } from "@/features/trip/TripNotFound"
import { useTripDoc } from "@/features/trip/useTripDoc"
import { useTripSnapshot } from "@/features/trip/useTripSnapshot"
import { useTripDetail } from "@/features/trips/queries"
import { ApiError, errorCode } from "@/lib/api"
import { useMe } from "@/lib/query"
import { GoDayView, GoFrame, GoUnavailable } from "./GoDayView"
import { selectGoDay } from "./selection"
import { useGoProgress } from "./useGoProgress"
import { useGoRoutes } from "./useGoRoutes"

/** Identical membership boundary to TripPage: never open cached documents before authorization. */
export function GoPage() {
  const { tripId = "" } = useParams()
  const detail = useTripDetail(tripId)
  const me = useMe()
  const { t } = useTranslation()
  const navigate = useNavigate()
  const back = () => navigate(`/trip/${tripId}`)
  const error = detail.error ?? me.error
  if (error instanceof ApiError && error.code === "NOT_FOUND") return <TripNotFound />
  if (
    error &&
    (!detail.data || !me.data || !(error instanceof ApiError) || error.code !== "NETWORK")
  )
    return (
      <GoFrame>
        <div className="flex flex-col items-center gap-4 rounded-lg bg-surface p-5">
          <p role="alert">{t(`errors.${errorCode(error)}`)}</p>
          <Button
            onClick={() => {
              void detail.refetch()
              void me.refetch()
            }}
          >
            {t("common.retry")}
          </Button>
          <Button data-testid="go-back" variant="text" onClick={back}>
            {t("go.backToTrip")}
          </Button>
        </div>
      </GoFrame>
    )
  if (!detail.data || !me.data) return <GoLoading onBack={back} />
  return <LocalGo key={`${tripId}:${me.data.id}`} detail={detail.data} />
}

function LocalGo({ detail }: { detail: TripDetail }) {
  const trip = useTripDoc(detail.id, {
    initialState: detail.initialState,
    readOnly: detail.role === "viewer",
  })
  const navigate = useNavigate()
  if (trip.status === "loading") return <GoLoading onBack={() => navigate(`/trip/${detail.id}`)} />
  return <ConnectedGo doc={trip.doc} detail={detail} />
}

function ConnectedGo({ doc, detail }: { doc: Y.Doc; detail: TripDetail }) {
  const snapshot = useTripSnapshot(doc)
  const collaboration = useCollaboration(detail.id, doc, detail.role === "viewer")
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedDay = searchParams.get("day")
  const { day, number } = selectGoDay(snapshot, requestedDay)
  const routes = useGoRoutes(detail.id, snapshot, day?.id ?? null)
  const navigate = useNavigate()
  const back = () => navigate(`/trip/${detail.id}`)
  const dayId = day?.id
  useEffect(() => {
    if (requestedDay !== null || !dayId) return
    // Preserve unrelated query params and replace, so Back never returns to an ambiguous day.
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        next.set("day", dayId)
        return next
      },
      { replace: true },
    )
  }, [dayId, requestedDay, setSearchParams])
  if (!day)
    return (
      <GoFrame>
        <GoUnavailable kind="dayMissing" onBack={back} />
      </GoFrame>
    )
  return (
    <LocalDay
      key={`${detail.id}:${day.id}`}
      tripId={detail.id}
      day={day}
      dayNumber={number}
      routes={routes}
      syncState={collaboration.syncState}
      onBack={back}
    />
  )
}

function LocalDay({
  tripId,
  day,
  dayNumber,
  routes,
  syncState,
  onBack,
}: {
  tripId: string
  day: Day
  dayNumber: number
  routes: DayRoutesState
  syncState: SyncState
  onBack: () => void
}) {
  const local = useGoProgress(tripId, day.id, day.stops)
  return (
    <GoDayView
      day={day}
      dayNumber={dayNumber}
      progress={local.progress}
      persistent={local.persistent}
      route={routes.current}
      syncState={syncState}
      onStep={local.step}
      onRetry={routes.retry}
      onBack={onBack}
    />
  )
}

function GoLoading({ onBack }: { onBack: () => void }) {
  const { t } = useTranslation()
  return (
    <GoFrame>
      <IconButton data-testid="go-back" label={t("go.backToTrip")} size="float" onClick={onBack}>
        <ArrowLeft />
      </IconButton>
      <div data-testid="go-loading" role="status" className="flex flex-col gap-4">
        <span className="sr-only">{t("common.loading")}</span>
        <Skeleton className="h-1 rounded-full" />
        <Skeleton className="h-56 rounded-lg" />
        <Skeleton className="h-14 rounded-full" />
      </div>
    </GoFrame>
  )
}
