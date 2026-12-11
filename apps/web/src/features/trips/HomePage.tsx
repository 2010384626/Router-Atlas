import { Smartphone } from "lucide-react"
import { lazy, Suspense, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { useLocation } from "react-router"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { errorCode } from "@/lib/api"
import type { HomeTripAction } from "./HomeDialogs"
import { HomeHeader } from "./HomeHeader"
import { HomeIdentity } from "./HomeIdentity"
import { HomeIntro } from "./HomeIntro"
import { HomeTripList } from "./HomeTripList"
import { useTrips } from "./queries"
import "./trips.css"

const HomeToaster = lazy(() =>
  import("@/components/ui/toaster").then((module) => ({ default: module.Toaster })),
)
const HomeDialogs = lazy(() =>
  import("./HomeDialogs").then((module) => ({ default: module.HomeDialogs })),
)

export function HomePage() {
  const { t } = useTranslation()
  const trips = useTrips()
  const location = useLocation()
  useEffect(() => {
    if (location.hash !== "#my-trips") return
    const list = document.getElementById("my-trips")
    list?.scrollIntoView()
    list?.focus({ preventScroll: true })
  }, [location])
  const [creating, setCreating] = useState(false)
  const [transferring, setTransferring] = useState(false)
  const [interactiveRequested, setInteractiveRequested] = useState(false)
  // Once loaded, keep closed dialogs mounted so their existing exit/focus behavior is retained.
  const [dialogsRequested, setDialogsRequested] = useState(false)
  const create = () => {
    setDialogsRequested(true)
    setCreating(true)
  }
  const transfer = () => {
    setDialogsRequested(true)
    setTransferring(true)
  }
  const [action, setAction] = useState<HomeTripAction | null>(null)
  const onAction = (next: HomeTripAction) => {
    setDialogsRequested(true)
    setAction(next)
  }
  return (
    <main className="home-page min-h-dvh bg-bg">
      <HomeIntro
        onCreate={create}
        header={
          <HomeHeader
            onCreate={create}
            identity={
              <HomeIdentity
                onTransfer={transfer}
                onInteract={() => setInteractiveRequested(true)}
              />
            }
            recentTripId={trips.data?.[0]?.id}
            pending={trips.isPending}
          />
        }
      />
      <section
        id="my-trips"
        data-testid="my-trips"
        aria-labelledby="my-trips-heading"
        tabIndex={-1}
        className="home-trips mx-auto w-full max-w-[1040px] py-8"
      >
        <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <h2 className="me-auto text-title" id="my-trips-heading">
            {t("home.myTrips")}
          </h2>
          {trips.isSuccess && (
            <span className="text-caption text-ink-3">
              {t("home.tripCount", { count: trips.data.length })}
            </span>
          )}
          {!!trips.data?.length && (
            <Button variant="text" onClick={transfer} data-testid="home-continue-on-phone">
              <Smartphone aria-hidden="true" />
              {t("common.continueOnPhone")}
            </Button>
          )}
        </div>
        {trips.isPending ? (
          <TripsLoading />
        ) : trips.isError ? (
          <div
            data-testid="trips-error"
            role="alert"
            className="flex flex-col items-center gap-4 py-8"
          >
            <p>{t(`errors.${errorCode(trips.error)}`)}</p>
            <Button data-testid="trips-retry" variant="secondary" onClick={() => trips.refetch()}>
              {t("common.retry")}
            </Button>
          </div>
        ) : (
          <HomeTripList
            trips={trips.data}
            onCreate={create}
            onAction={onAction}
            onInteract={() => setInteractiveRequested(true)}
          />
        )}
      </section>
      {(interactiveRequested || dialogsRequested) && (
        <Suspense fallback={null}>
          <HomeToaster />
        </Suspense>
      )}
      {dialogsRequested && (
        <Suspense
          fallback={
            <div role="status" data-testid="home-action-loading" className="home-action-loading">
              {t("common.loading")}
            </div>
          }
        >
          <HomeDialogs
            creating={creating}
            onCreatingChange={setCreating}
            transferring={transferring}
            onTransferringChange={setTransferring}
            action={action}
            onActionClose={() => setAction(null)}
          />
        </Suspense>
      )}
    </main>
  )
}

function TripsLoading() {
  const { t } = useTranslation()
  return (
    <div
      data-testid="trips-loading"
      role="status"
      aria-label={t("common.loading")}
      className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
    >
      {[0, 1, 2].map((id) => (
        <Skeleton key={id} className="h-60 rounded-lg" />
      ))}
    </div>
  )
}
