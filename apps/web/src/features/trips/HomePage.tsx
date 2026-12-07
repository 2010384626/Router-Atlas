import { Plus } from "lucide-react"
import { lazy, Suspense, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { LanguageToggle } from "@/components/ui/language-toggle"
import { Skeleton } from "@/components/ui/skeleton"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { errorCode } from "@/lib/api"
import { BrandMark } from "./BrandMark"
import type { HomeTripAction } from "./HomeDialogs"
import { HomeIntro } from "./HomeIntro"
import { HomeMemberActions, HomeTripList } from "./HomeTripList"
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
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])
  const [action, setAction] = useState<HomeTripAction | null>(null)
  const onAction = (next: HomeTripAction) => {
    setDialogsRequested(true)
    setAction(next)
  }
  const hasTrips = !!trips.data?.length
  return (
    <div className="home-page wash min-h-dvh bg-bg">
      <header
        data-testid="home-header"
        data-scrolled={scrolled}
        className="home-header sticky top-0 z-(--z-panel)"
      >
        <div className="home-header-inner mx-auto flex min-h-16 max-w-[1040px] items-center gap-4 px-4 md:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <BrandMark />
            <span data-testid="app-name" className="text-title text-ink">
              {t("common.appName")}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {hasTrips && <HomeMemberActions onTransfer={transfer} />}
            <LanguageToggle lightweight />
            <ThemeToggle />
            {hasTrips && (
              <Button
                data-testid="new-trip-header"
                variant="primary"
                onClick={create}
                className="max-md:hidden"
              >
                <Plus aria-hidden="true" />
                {t("home.newTrip")}
              </Button>
            )}
          </div>
        </div>
      </header>
      <main className="home-main mx-auto w-full max-w-[1040px] px-4 pb-8 md:px-6">
        {trips.isPending ? (
          <TripsLoading />
        ) : trips.isError ? (
          <div
            data-testid="trips-error"
            role="alert"
            className="flex flex-col items-center gap-4 pt-24"
          >
            <p>{t(`errors.${errorCode(trips.error)}`)}</p>
            <Button data-testid="trips-retry" variant="secondary" onClick={() => trips.refetch()}>
              {t("common.retry")}
            </Button>
          </div>
        ) : hasTrips ? (
          <HomeTripList
            trips={trips.data}
            onCreate={create}
            onAction={onAction}
            onInteract={() => setInteractiveRequested(true)}
          />
        ) : (
          <HomeIntro onCreate={create} />
        )}
      </main>
      {trips.isSuccess && !hasTrips && (
        <footer
          data-testid="home-footer"
          className="home-footer text-center text-caption text-ink-3"
        >
          {t("home.footer")}
        </footer>
      )}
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
    </div>
  )
}

function TripsLoading() {
  const { t } = useTranslation()
  return (
    <div
      data-testid="trips-loading"
      role="status"
      aria-label={t("common.loading")}
      className="grid gap-5 pt-8 md:grid-cols-2 lg:grid-cols-3"
    >
      {[0, 1, 2].map((id) => (
        <Skeleton key={id} className="h-60 rounded-lg" />
      ))}
    </div>
  )
}
