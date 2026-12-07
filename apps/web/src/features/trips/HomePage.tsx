import { LIMITS, type TripListItem } from "@route-atlas/core"
import { useMutation } from "@tanstack/react-query"
import { Ellipsis, Plus, Smartphone } from "lucide-react"
import { useEffect, useId, useState } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { IconButton } from "@/components/ui/icon-button"
import { Input } from "@/components/ui/input"
import { LanguageToggle } from "@/components/ui/language-toggle"
import { Skeleton } from "@/components/ui/skeleton"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { notify } from "@/components/ui/toaster"
import { TransferDialog } from "@/features/collab/TransferDialog"
import { api, errorCode } from "@/lib/api"
import { useLang } from "@/lib/i18n"
import { queryClient } from "@/lib/query"
import { cn } from "@/lib/utils"
import { BrandMark } from "./BrandMark"
import { NewTripDialog } from "./NewTripDialog"
import { duplicateTrip, renameTrip, useTrips } from "./queries"
import { TripCard, type TripMenuAction } from "./TripCard"
import "./trips.css"

export function HomePage() {
  const { t } = useTranslation()
  const lang = useLang()
  const navigate = useNavigate()
  const trips = useTrips()
  const [creating, setCreating] = useState(false)
  const [transferring, setTransferring] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])
  const [action, setAction] = useState<{ kind: TripMenuAction; trip: TripListItem } | null>(null)
  const duplicate = useMutation({
    mutationFn: duplicateTrip,
    onSuccess: (id) => navigate(`/trip/${id}`),
    onError: (error) => notify.message(t(`errors.${errorCode(error)}`)),
  })
  const onAction = (kind: TripMenuAction, trip: TripListItem) => {
    if (kind === "duplicate") duplicate.mutate(trip.id)
    else setAction({ kind, trip })
  }
  const hasTrips = !!trips.data?.length
  return (
    <div className="wash min-h-dvh bg-bg">
      <header data-scrolled={scrolled} className="home-header sticky top-0 z-(--z-panel)">
        <div className="mx-auto flex min-h-16 max-w-[1040px] items-center gap-4 px-4 md:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <BrandMark />
            <span data-testid="app-name" className="ellipsis text-title text-ink">
              {t("common.appName")}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {hasTrips && (
              <>
                <Button
                  variant="text"
                  className="max-md:hidden"
                  data-testid="home-continue-on-phone"
                  onClick={() => setTransferring(true)}
                >
                  <Smartphone />
                  {t("common.continueOnPhone")}
                </Button>
                <div className="md:hidden">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={<IconButton label={t("a11y.moreActions")} data-testid="home-more" />}
                    >
                      <Ellipsis />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        icon={<Smartphone />}
                        data-testid="home-menu-continue-on-phone"
                        onClick={() => setTransferring(true)}
                      >
                        {t("common.continueOnPhone")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </>
            )}
            <LanguageToggle />
            <ThemeToggle />
            {hasTrips && (
              <Button
                data-testid="new-trip-header"
                variant="primary"
                onClick={() => setCreating(true)}
                className="max-md:hidden"
              >
                <Plus />
                {t("home.newTrip")}
              </Button>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1040px] px-4 pb-8 md:px-6">
        {trips.isPending ? (
          <div
            data-testid="trips-loading"
            className="grid gap-5 pt-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {[0, 1, 2].map((id) => (
              <Skeleton key={id} className="h-60 rounded-lg" />
            ))}
          </div>
        ) : trips.isError ? (
          <div role="alert" className="flex flex-col items-center gap-4 pt-24">
            <p>{t(`errors.${errorCode(trips.error)}`)}</p>
            <Button variant="secondary" onClick={() => trips.refetch()}>
              {t("common.retry")}
            </Button>
          </div>
        ) : hasTrips ? (
          <section className="pt-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h1 className="text-title">{t("home.myTrips")}</h1>
              <span className="text-caption text-ink-3">
                {t("home.tripCount", { count: trips.data.length })}
              </span>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-testid="trip-grid">
              <button
                type="button"
                data-testid="new-trip-card"
                onClick={() => setCreating(true)}
                className="flex min-h-60 flex-col items-center justify-center gap-4 rounded-lg border-[1.5px] border-line-strong border-dashed bg-surface-2 text-label text-ink hover:border-brand"
              >
                <span className="grid size-11 place-items-center rounded-full bg-brand-tint text-brand-text">
                  <Plus className="size-5" />
                </span>
                {t("home.newTrip")}
              </button>
              {trips.data.map((trip, index) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  index={index}
                  busy={duplicate.isPending}
                  onAction={onAction}
                />
              ))}
            </div>
          </section>
        ) : (
          <section className="flex flex-col items-center gap-4 pt-24 text-center">
            <h1
              data-testid="home-title"
              className="max-w-[680px] text-balance text-display-sm text-ink md:text-display"
            >
              {t("home.title")}
            </h1>
            <p
              data-testid="home-subtitle"
              className={cn(
                "text-lead text-ink-2",
                lang === "en" ? "max-w-[540px]" : "max-w-[460px]",
              )}
            >
              {t("home.subtitle")}
            </p>
            <Button
              data-testid="new-trip-empty"
              variant="primary"
              onClick={() => setCreating(true)}
              className="mt-4 h-12 px-6"
            >
              <Plus />
              {t("home.newTrip")}
            </Button>
          </section>
        )}
      </main>
      <NewTripDialog open={creating} onOpenChange={setCreating} />
      <TransferDialog open={transferring} onOpenChange={setTransferring} />
      <Dialog
        open={!!action}
        onOpenChange={(open) => {
          if (!open) setAction(null)
        }}
      >
        <DialogContent>
          {action && (
            <TripAction
              key={`${action.kind}:${action.trip.id}`}
              action={action}
              onClose={() => setAction(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function TripAction({
  action,
  onClose,
}: {
  action: { kind: TripMenuAction; trip: TripListItem }
  onClose: () => void
}) {
  const { t } = useTranslation()
  const id = useId()
  const [title, setTitle] = useState(action.trip.title)
  const mutation = useMutation({
    mutationFn: async () => {
      if (action.kind === "rename") await renameTrip(action.trip.id, title.trim())
      else
        await api(`/trips/${action.trip.id}${action.kind === "leave" ? "/leave" : ""}`, {
          method: action.kind === "leave" ? "POST" : "DELETE",
        })
      await queryClient.invalidateQueries({ queryKey: ["trips"] })
    },
    onSuccess: onClose,
    onError: (error) => notify.message(t(`errors.${errorCode(error)}`)),
  })
  const rename = action.kind === "rename"
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (!mutation.isPending) mutation.mutate()
      }}
    >
      <DialogHeader>
        <DialogTitle>{t(`home.tripMenu.${action.kind}`)}</DialogTitle>
        {!rename && (
          <DialogDescription>
            {t(action.kind === "leave" ? "home.leaveConfirm" : "home.deleteConfirm", {
              title: action.trip.title,
            })}
          </DialogDescription>
        )}
      </DialogHeader>
      {rename && (
        <label htmlFor={id} className="flex flex-col gap-2 text-label">
          {t("home.newTripDialog.name")}
          <Input
            id={id}
            data-testid="rename-trip-title"
            value={title}
            maxLength={LIMITS.titleMax}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>
      )}
      <DialogFooter>
        <Button variant="secondary" onClick={onClose}>
          {t("common.cancel")}
        </Button>
        <Button
          type="submit"
          data-testid="trip-action-confirm"
          loading={mutation.isPending}
          variant={rename ? "primary" : "danger"}
          disabled={mutation.isPending || (rename && !title.trim())}
        >
          {t(
            rename
              ? "common.save"
              : action.kind === "leave"
                ? "home.tripMenu.leave"
                : "common.delete",
          )}
        </Button>
      </DialogFooter>
    </form>
  )
}
