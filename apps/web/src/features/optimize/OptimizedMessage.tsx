import { formatDistance, formatDuration, type OptimizeResponse } from "@route-atlas/core"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { prefersReducedMotion } from "@/features/map/markerDom"
import { useLang } from "@/lib/i18n"
import { savingsMessage } from "./savings"

/** The 600 ms savings ticker is cosmetic; its final value always comes from one matrix. */
export function OptimizedMessage({ result }: { result: OptimizeResponse }) {
  const { t } = useTranslation()
  const locale = useLang()
  const [progress, setProgress] = useState(() => (prefersReducedMotion() ? 1 : 0))
  useEffect(() => {
    if (prefersReducedMotion()) return
    const start = performance.now()
    let frame = 0
    const tick = () => {
      const next = Math.min(1, (performance.now() - start) / 600)
      setProgress(next)
      if (next < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])
  const { key, distance, duration } = savingsMessage(result)
  const finalText = t(key, {
    distance: formatDistance(locale, distance),
    duration: formatDuration(locale, duration),
  })
  return (
    <span data-testid="optimize-result">
      <span className="sr-only">{finalText}</span>
      <span aria-hidden="true">
        {t(key, {
          distance: formatDistance(locale, distance * progress),
          duration: formatDuration(locale, duration * progress),
        })}
      </span>
    </span>
  )
}
