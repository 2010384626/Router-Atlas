import type { TransferResponse } from "@route-atlas/core"
import { useMutation } from "@tanstack/react-query"
import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"
import { api, errorCode } from "@/lib/api"
import { LinkPreview } from "./LinkPreview"

export function TransferDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { t } = useTranslation()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent width={440} data-testid="transfer-dialog">
        <DialogHeader>
          <DialogTitle>{t("common.continueOnPhone")}</DialogTitle>
          <DialogDescription>{t("share.transferDescription")}</DialogDescription>
        </DialogHeader>
        {open && <TransferContent />}
      </DialogContent>
    </Dialog>
  )
}

function TransferContent() {
  const { t } = useTranslation()
  const requested = useRef(false)
  const [expired, setExpired] = useState(false)
  const { mutate, data, isPending, error } = useMutation({
    mutationFn: () => api<TransferResponse>("/me/transfer", { method: "POST" }),
    networkMode: "always",
    onSuccess: () => setExpired(false),
  })
  useEffect(() => {
    // StrictMode replays effects; never mint a second one-use token during that replay.
    if (requested.current) return
    requested.current = true
    mutate()
  }, [mutate])
  useEffect(() => {
    if (!data) return
    const timer = setTimeout(() => setExpired(true), Math.max(0, data.expiresAt - Date.now()))
    return () => clearTimeout(timer)
  }, [data])
  return (
    <>
      {isPending ? (
        <Skeleton className="h-[164px] rounded-md" />
      ) : error ? (
        <p role="alert">{t(`errors.${errorCode(error)}`)}</p>
      ) : data && !expired ? (
        <LinkPreview url={data.url} />
      ) : null}
      <p className="text-caption text-ink-2" role="status" data-testid="transfer-status">
        {t(expired ? "share.transferExpired" : "share.transferWarning")}
      </p>
      {(error || expired) && (
        <Button variant="secondary" data-testid="transfer-refresh" onClick={() => mutate()}>
          {t("common.retry")}
        </Button>
      )}
    </>
  )
}
