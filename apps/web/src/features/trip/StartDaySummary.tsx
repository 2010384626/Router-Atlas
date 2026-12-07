import { useEffect, useRef } from "react"
import { useTranslation } from "react-i18next"

/** The collapsed total remains a drawer drag/swipe target; only a still hold starts a day. */
export function StartDaySummary({
  dayId,
  enabled,
  children,
  onStart,
}: {
  dayId: string
  enabled: boolean
  children: string
  onStart: (dayId: string) => void
}) {
  const { t } = useTranslation()
  const press = useRef<{ timer?: number; x: number; y: number }>({ x: 0, y: 0 })
  const clear = () => {
    window.clearTimeout(press.current.timer)
    press.current.timer = undefined
  }
  useEffect(() => {
    void dayId
    void enabled
    const cancel = () => window.clearTimeout(press.current.timer)
    window.addEventListener("blur", cancel)
    document.addEventListener("visibilitychange", cancel)
    return () => {
      cancel()
      window.removeEventListener("blur", cancel)
      document.removeEventListener("visibilitychange", cancel)
    }
  }, [dayId, enabled])

  if (!enabled)
    return (
      <p data-testid="drawer-route-total" className="mt-1 text-caption text-ink-2">
        {children}
      </p>
    )
  return (
    <button
      type="button"
      data-testid="drawer-route-total"
      data-drawer-gesture="true"
      aria-label={t("go.start")}
      aria-description={t("go.startHint")}
      onPointerDown={(event) => {
        clear()
        if (!event.isPrimary || event.pointerType === "mouse" || event.button !== 0) return
        press.current = {
          x: event.clientX,
          y: event.clientY,
          timer: window.setTimeout(() => onStart(dayId), 500),
        }
      }}
      onPointerMove={(event) => {
        if (Math.hypot(event.clientX - press.current.x, event.clientY - press.current.y) > 10)
          clear()
      }}
      onPointerUp={clear}
      onPointerCancel={clear}
      onPointerLeave={clear}
      onContextMenu={(event) => event.preventDefault()}
      onClick={(event) => {
        // A quick tap belongs to the drawer. Enter/Space and assistive activation have detail 0.
        if (event.detail === 0) onStart(dayId)
      }}
      className="relative mt-1 block rounded-full text-left text-caption text-ink-2 before:absolute before:inset-x-0 before:top-1/2 before:h-11 before:-translate-y-1/2 [-webkit-touch-callout:none]"
    >
      {children}
    </button>
  )
}
