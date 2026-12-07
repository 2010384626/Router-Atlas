import { Check, Copy } from "lucide-react"
import QRCode from "qrcode"
import { useEffect, useId, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { notify } from "@/components/ui/toaster"

/** Local-only QR generation. The library defaults to opaque black on white in both themes. */
export function LinkPreview({ url }: { url: string }) {
  const { t } = useTranslation()
  const [image, setImage] = useState<{ url: string; src: string } | null>(null)
  const [failed, setFailed] = useState<string | null>(null)
  useEffect(() => {
    let active = true
    void QRCode.toDataURL(url, { width: 296, margin: 4, errorCorrectionLevel: "M" }).then(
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
    <div className="flex items-center gap-4 max-[380px]:flex-col">
      <div className="flex size-[164px] shrink-0 items-center justify-center rounded-md bg-(--qr-light) p-2">
        {image?.url === url ? (
          <img
            src={image.src}
            alt={t("share.qrCode")}
            width={148}
            height={148}
            data-testid="link-qr"
          />
        ) : failed === url ? (
          <p role="alert" className="text-center text-caption text-(--qr-dark)">
            {t("share.qrFailed")}
          </p>
        ) : (
          <Skeleton className="size-[148px] rounded-sm" />
        )}
      </div>
      <CopyLink key={url} url={url} />
    </div>
  )
}

function CopyLink({ url }: { url: string }) {
  const { t } = useTranslation()
  const id = useId()
  const [copied, setCopied] = useState(false)
  const copying = useRef(false)
  const mounted = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])
  const copy = async () => {
    if (copying.current) return
    copying.current = true
    try {
      await navigator.clipboard.writeText(url)
      if (!mounted.current) return
      setCopied(true)
      notify.message(t("share.linkCopied"))
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1500)
    } catch {
      if (!mounted.current) return
      input.current?.focus()
      input.current?.select()
      notify.message(t("share.copyFailed"))
    } finally {
      copying.current = false
    }
  }
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3 max-[380px]:w-full">
      <label htmlFor={id} className="text-label text-ink-2">
        {t("share.link")}
      </label>
      <Input
        ref={input}
        id={id}
        data-testid="share-link"
        readOnly
        value={url}
        onFocus={(event) => event.currentTarget.select()}
      />
      <Button
        data-testid="copy-link"
        variant={copied ? "secondary" : "primary"}
        className={copied ? "text-success" : undefined}
        onClick={() => void copy()}
      >
        {copied ? <Check /> : <Copy />}
        <span aria-live="polite">{t(copied ? "share.copied" : "share.copyLink")}</span>
      </Button>
    </div>
  )
}
