import { LIMITS, type TripListItem } from "@route-atlas/core"
import { useMutation } from "@tanstack/react-query"
import { useId, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { notify } from "@/components/ui/toaster"
import { TransferDialog } from "@/features/collab/TransferDialog"
import { api, errorCode } from "@/lib/api"
import { queryClient } from "@/lib/query"
import { NewTripDialog } from "./NewTripDialog"
import { renameTrip } from "./queries"
import type { TripMenuAction } from "./TripCard"

export type HomeTripAction = { kind: TripMenuAction; trip: TripListItem }

/** Loaded on the first explicit home action, never merely to show the empty landing page. */
export function HomeDialogs({
  creating,
  onCreatingChange,
  transferring,
  onTransferringChange,
  action,
  onActionClose,
}: {
  creating: boolean
  onCreatingChange: (open: boolean) => void
  transferring: boolean
  onTransferringChange: (open: boolean) => void
  action: HomeTripAction | null
  onActionClose: () => void
}) {
  return (
    <>
      <NewTripDialog open={creating} onOpenChange={onCreatingChange} />
      <TransferDialog open={transferring} onOpenChange={onTransferringChange} />
      <Dialog
        open={!!action}
        onOpenChange={(open) => {
          if (!open) onActionClose()
        }}
      >
        <DialogContent>
          {action && (
            <TripAction
              key={`${action.kind}:${action.trip.id}`}
              action={action}
              onClose={onActionClose}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

function TripAction({ action, onClose }: { action: HomeTripAction; onClose: () => void }) {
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
