import type { Me, TripDetail } from "@route-atlas/core"
import { useMutation } from "@tanstack/react-query"
import { useState } from "react"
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
import { SegmentedControl } from "@/components/ui/segmented-control"
import { notify } from "@/components/ui/toaster"
import { NicknameForm } from "@/features/auth/NicknameForm"
import { api, errorCode } from "@/lib/api"
import { queryClient } from "@/lib/query"
import { LinkPreview } from "./LinkPreview"

export function ShareDialog({
  detail,
  me,
  open,
  onOpenChange,
}: {
  detail: TripDetail
  me: Me
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { t } = useTranslation()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent width={440} data-testid="share-dialog">
        <DialogHeader>
          <DialogTitle>{t("share.button")}</DialogTitle>
        </DialogHeader>
        {open && <ShareContent detail={detail} me={me} />}
      </DialogContent>
    </Dialog>
  )
}

function ShareContent({ detail, me }: { detail: TripDetail; me: Me }) {
  const { t } = useTranslation()
  const [permission, setPermission] = useState<"edit" | "view">("edit")
  const [confirmReset, setConfirmReset] = useState(false)
  const reset = useMutation({
    mutationFn: () =>
      api<{ editUrl: string; viewUrl: string }>(`/trips/${detail.id}/share/rotate`, {
        method: "POST",
      }),
    onSuccess: (links) => {
      queryClient.setQueryData<TripDetail>(["trip", detail.id], (old) =>
        old ? { ...old, ...links } : old,
      )
      setConfirmReset(false)
    },
    onError: (error) => notify.message(t(`errors.${errorCode(error)}`)),
  })
  const url = permission === "edit" ? detail.editUrl : detail.viewUrl
  return (
    <>
      <SegmentedControl
        value={permission}
        onValueChange={setPermission}
        aria-label={t("share.permission")}
        options={[
          { value: "edit", label: t("share.canEdit"), testId: "share-edit" },
          { value: "view", label: t("share.viewOnly"), testId: "share-view" },
        ]}
      />
      {url && <LinkPreview url={url} />}
      <NicknameForm key={me.id} me={me} />
      {detail.role === "owner" && (
        <Button
          variant="text"
          className="self-start text-danger"
          data-testid="reset-links"
          onClick={() => setConfirmReset(true)}
        >
          {t("share.resetLinks")}
        </Button>
      )}
      <Dialog open={confirmReset} onOpenChange={setConfirmReset}>
        <DialogContent data-testid="reset-links-dialog">
          <DialogHeader>
            <DialogTitle>{t("share.resetLinks")}</DialogTitle>
            <DialogDescription>{t("share.resetWarning")}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setConfirmReset(false)}>
              {t("common.cancel")}
            </Button>
            <Button
              variant="danger"
              data-testid="reset-links-confirm"
              disabled={reset.isPending}
              loading={reset.isPending}
              onClick={() => reset.mutate()}
            >
              {t("share.resetLinks")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
