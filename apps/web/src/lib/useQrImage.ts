import QRCode from "qrcode"
import { useEffect, useState } from "react"

/** Shared local-only generation; URL/size identity and cancellation protect both QR surfaces. */
export function useQrImage(url: string, width: number) {
  const key = JSON.stringify([url, width])
  const [result, setResult] = useState<{ key: string; src: string | null } | null>(null)
  useEffect(() => {
    let active = true
    void QRCode.toDataURL(url, { width, margin: 4, errorCorrectionLevel: "M" }).then(
      (src) => {
        if (active) setResult({ key, src })
      },
      () => {
        if (active) setResult({ key, src: null })
      },
    )
    return () => {
      active = false
    }
  }, [url, width, key])
  const current = result?.key === key ? result : null
  return { src: current?.src ?? null, failed: current !== null && current.src === null }
}
