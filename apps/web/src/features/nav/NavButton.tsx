import { buildNavLinks, type LatLng, type NavApp, type TravelMode } from "@route-atlas/core"
import { ChevronDown, Navigation } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { useEffect, useId, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Tooltip } from "@/components/ui/tooltip"
import { useEditorLayout } from "@/features/trip/editorLayout"
import { webEnv } from "@/lib/env"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { cancelPendingNavigation, launchNavigation } from "./launch"
import { type NavPanel, NavPopup } from "./NavPopup"
import { useNavPreferences } from "./preferences"

export interface NavButtonProps {
  placeName: string
  /** Omitted by static design-kit cards. Live cards always pass GCJ-02 coordinates. */
  destination?: LatLng
  /** Unscheduled places have no day mode and use driving. */
  mode?: TravelMode
  active?: boolean
  /** Execution mode shares the same launch logic, with a full-width 56px action. */
  variant?: "icon" | "primary"
  showChooserCaret?: boolean
  onGo?: () => void
  onChooseApp?: () => void
  className?: string
}

// A deliberate hold, separate from M8's 250ms drag gesture. Movement cancels it.
const LONG_PRESS_MS = 500
const MOVE_TOLERANCE = 10

/** Navigation never selects a card, changes the drawer or edits the shared document. */
export function NavButton({
  placeName,
  destination,
  mode = "driving",
  active = false,
  variant = "icon",
  showChooserCaret = false,
  onGo,
  onChooseApp,
  className,
}: NavButtonProps) {
  const { t } = useTranslation()
  const app = useNavPreferences((state) => state.app)
  const mobile = useEditorLayout() === "mobile"
  const reducedMotion = useReducedMotion()
  const anchor = useRef<HTMLButtonElement>(null)
  const popupId = useId()
  const hintId = useId()
  const [open, setOpen] = useState(false)
  const [panel, setPanel] = useState<NavPanel>({ kind: "chooser" })
  const cancelLaunch = useRef<(() => void) | null>(null)
  const press = useRef<{ timer?: number; x: number; y: number; consumed: boolean }>({
    x: 0,
    y: 0,
    consumed: false,
  })
  const lat = destination?.lat
  const lng = destination?.lng

  const clearHold = () => {
    window.clearTimeout(press.current.timer)
    press.current.timer = undefined
  }
  useEffect(() => {
    return () => {
      window.clearTimeout(press.current.timer)
      cancelLaunch.current?.()
    }
  }, [])
  // A pending native-app fallback must not outlive the destination or travel mode it used.
  useEffect(() => {
    void lat
    void lng
    void placeName
    void mode
    return () => cancelLaunch.current?.()
  }, [lat, lng, placeName, mode])

  const chooseApp = () => {
    cancelPendingNavigation()
    onChooseApp?.()
    if (!destination) return
    setPanel({ kind: "chooser" })
    setOpen(true)
  }
  const launch = (chosen: NavApp) => {
    if (!destination) return
    cancelLaunch.current?.()
    const links = buildNavLinks(chosen, { ...destination, name: placeName }, mode, {
      tencentReferer: webEnv.tencentMapKey,
    })
    setOpen(false)
    // Keep this synchronous with the click, before QR generation, to retain user activation.
    cancelLaunch.current = launchNavigation(links, {
      onDesktop: (url) => {
        setPanel({ kind: "qr", url })
        setOpen(true)
      },
      onEmbeddedBrowser: () => {
        setPanel({ kind: "embedded", url: links.web })
        setOpen(true)
        return false
      },
    })
  }

  return (
    <span data-testid="nav-button" className={cn("inline-flex shrink-0 items-center", className)}>
      <Tooltip
        disabled={open}
        content={app ? t("nav.goWith", { app: t(`nav.apps.${app}`) }) : t("nav.chooserTitle")}
      >
        <motion.button
          ref={anchor}
          type="button"
          data-testid="nav-button-go"
          data-active={active || undefined}
          aria-label={t("a11y.goTo", { name: placeName })}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? popupId : undefined}
          aria-describedby={mobile ? hintId : undefined}
          whileTap={reducedMotion ? undefined : { scale: 0.97 }}
          transition={spring.snappy}
          onPointerDown={(event) => {
            event.stopPropagation()
            cancelPendingNavigation()
            clearHold()
            press.current = { x: event.clientX, y: event.clientY, consumed: false }
            if (event.pointerType === "mouse" || event.button !== 0) return
            press.current.timer = window.setTimeout(() => {
              press.current.consumed = true
              chooseApp()
            }, LONG_PRESS_MS)
          }}
          onPointerMove={(event) => {
            if (
              Math.hypot(event.clientX - press.current.x, event.clientY - press.current.y) >
              MOVE_TOLERANCE
            )
              clearHold()
          }}
          onPointerUp={clearHold}
          onPointerCancel={clearHold}
          onPointerLeave={clearHold}
          onContextMenu={(event) => {
            if (!mobile) return
            event.preventDefault()
            event.stopPropagation()
            clearHold()
            press.current.consumed = true
            chooseApp()
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              clearHold()
              press.current.consumed = false
            }
            if (event.key !== "ContextMenu" && !(event.shiftKey && event.key === "F10")) return
            event.preventDefault()
            event.stopPropagation()
            chooseApp()
          }}
          onClick={(event) => {
            event.stopPropagation()
            if (press.current.consumed) {
              press.current.consumed = false
              event.preventDefault()
              return
            }
            onGo?.()
            if (app) launch(app)
            else chooseApp()
          }}
          className={cn(
            "relative flex select-none items-center justify-center rounded-full [-webkit-touch-callout:none]",
            "transition-[background-color,color,box-shadow] duration-200 ease-ra",
            variant === "primary"
              ? "h-14 w-full gap-2 bg-brand px-4 text-label font-semibold text-on-brand shadow-(--shadow-brand) hover:bg-brand-hover"
              : "size-8 shrink-0 bg-brand-tint text-brand-text max-md:size-10 max-md:before:absolute max-md:before:-inset-0.5 max-md:before:rounded-full hover:bg-brand hover:text-on-brand hover:shadow-(--shadow-brand) data-active:bg-brand data-active:text-on-brand data-active:shadow-(--shadow-brand)",
          )}
        >
          <Navigation
            aria-hidden="true"
            className="size-4 -translate-x-px translate-y-px fill-current"
          />
          {variant === "primary" && t("nav.go")}
        </motion.button>
      </Tooltip>
      {mobile && (
        <span id={hintId} className="sr-only">
          {t("nav.changeAppHint")}
        </span>
      )}
      {(showChooserCaret || variant === "primary") && (
        <button
          type="button"
          data-testid="nav-button-caret"
          aria-label={t("a11y.chooseNavApp")}
          aria-haspopup="dialog"
          aria-expanded={open && panel.kind === "chooser"}
          aria-controls={open ? popupId : undefined}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation()
            chooseApp()
          }}
          className={cn(
            "relative grid h-8 w-6 shrink-0 place-items-center rounded-full text-ink-3 hover:text-ink before:absolute before:inset-y-0 before:-inset-x-1",
            variant === "primary" ? "ms-2 opacity-100" : "opacity-0",
            "transition-opacity duration-200 ease-ra group-hover/stop:opacity-100 group-focus-within/stop:opacity-100 focus-visible:opacity-100",
            open && "opacity-100",
            "max-md:hidden",
          )}
        >
          <ChevronDown aria-hidden="true" className="size-4" />
        </button>
      )}
      <NavPopup
        open={open}
        onOpenChange={setOpen}
        panel={panel}
        mobile={mobile}
        anchor={anchor}
        popupId={popupId}
        selected={app}
        onContinue={() => {
          if (panel.kind !== "embedded") return
          setOpen(false)
          cancelLaunch.current = launchNavigation({ web: panel.url })
        }}
        onChoose={(chosen, remember) => {
          useNavPreferences.getState().setApp(remember ? chosen : null)
          launch(chosen)
        }}
      />
    </span>
  )
}
