import type { NavApp } from "@route-atlas/core"
import { X } from "lucide-react"
import QRCode from "qrcode"
import { type RefObject, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { IconButton } from "@/components/ui/icon-button"
import { Popover, PopoverClose, PopoverContent, PopoverTitle } from "@/components/ui/popover"
import { Skeleton } from "@/components/ui/skeleton"
import { NavChooser } from "./NavChooser"

export type NavPanel = { kind: "chooser" } | { kind: "qr" | "embedded"; url: string }

export function NavPopup({
  open,
  onOpenChange,
  panel,
  mobile,
  anchor,
  popupId,
  selected,
  onChoose,
  onContinue,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  panel: NavPanel
  mobile: boolean
  anchor: RefObject<HTMLButtonElement | null>
  popupId: string
  selected: NavApp | null
  onChoose: (app: NavApp, remember: boolean) => void
  onContinue: () => void
}) {
  const { t } = useTranslation()
  const title = t(
    panel.kind === "chooser"
      ? "nav.chooserTitle"
      : panel.kind === "embedded"
        ? "nav.browserTitle"
        : "nav.qrTitle",
  )
  const content =
    panel.kind === "chooser" ? (
      <NavChooser selected={selected} onChoose={onChoose} />
    ) : panel.kind === "embedded" ? (
      <div data-testid="nav-embedded" className="flex flex-col gap-4">
        <p className="text-body text-ink-2">{t("nav.inAppBrowser")}</p>
        <Button variant="primary" data-testid="nav-continue-web" onClick={onContinue}>
          {t("nav.openWeb")}
        </Button>
      </div>
    ) : (
      <NavQr url={panel.url} />
    )
  if (mobile) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent id={popupId} data-testid="nav-popup" finalFocus={anchor}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
          </DialogHeader>
          {content}
        </DialogContent>
      </Dialog>
    )
  }
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverContent
        id={popupId}
        data-testid="nav-popup"
        anchor={anchor}
        finalFocus={anchor}
        side="right"
        align="start"
        className={panel.kind === "chooser" ? "w-60 p-2" : "w-[232px] rounded-lg p-3"}
      >
        <div className="mb-2 flex items-start gap-2 pl-2">
          <PopoverTitle className="flex-1 pt-1">{title}</PopoverTitle>
          <PopoverClose render={<IconButton label={t("common.close")} data-testid="nav-close" />}>
            <X />
          </PopoverClose>
        </div>
        {content}
      </PopoverContent>
    </Popover>
  )
}

/** The navigation URL is encoded locally; coordinates never go to a QR service. */
function NavQr({ url }: { url: string }) {
  const { t } = useTranslation()
  const [image, setImage] = useState<{ url: string; src: string } | null>(null)
  const [failed, setFailed] = useState<string | null>(null)
  useEffect(() => {
    let active = true
    void QRCode.toDataURL(url, { width: 384, margin: 4, errorCorrectionLevel: "M" }).then(
      (src) => {
        if (active) setImage({ url, src })
      },
      () => {
        if (active) setFailed(url)
      },
    )
    return () => {
      active = false
    }
  }, [url])
  return (
    <div data-testid="nav-qr" className="flex flex-col items-center gap-3">
      <div className="grid min-h-48 w-full place-items-center rounded-md bg-(--qr-light) p-2">
        {image?.url === url ? (
          <img
            data-testid="nav-qr-image"
            src={image.src}
            alt={t("nav.qrTitle")}
            width={192}
            height={192}
            className="max-w-full"
          />
        ) : failed === url ? (
          <div className="flex flex-col gap-3 text-center text-caption text-(--qr-dark)">
            <p role="alert">{t("nav.qrFailed")}</p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-8 items-center justify-center rounded-full underline"
            >
              {t("nav.openWeb")}
            </a>
          </div>
        ) : (
          <Skeleton className="size-44 rounded-sm" />
        )}
      </div>
      <p className="text-center text-caption text-ink-2">{t("nav.qrHint")}</p>
    </div>
  )
}
