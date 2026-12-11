import { Menu, X } from "lucide-react"
import { useId, useRef, useState, useSyncExternalStore } from "react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router"
import { BrandMark } from "@/components/brand/BrandMark"
import { LanguageToggle } from "@/components/ui/language-toggle"
import { ThemeToggle } from "@/components/ui/theme-toggle"

// The Portal navigation folds at 640px, independently of the editor's 768px drawer.
const compactQuery = "(width < 640px)"
function subscribe(callback: () => void) {
  const query = window.matchMedia(compactQuery)
  query.addEventListener("change", callback)
  return () => query.removeEventListener("change", callback)
}
function isCompact() {
  return window.matchMedia(compactQuery).matches
}

interface NavigationProps {
  recentTripId?: string
  pending: boolean
  onCreate: () => void
}

function Destinations({
  recentTripId,
  pending,
  onCreate,
  onFollow,
}: NavigationProps & {
  onFollow?: () => void
}) {
  const { t } = useTranslation()
  return (
    <>
      {recentTripId ? (
        <Link
          className="portal-link portal-workspace"
          data-testid="home-workspace"
          to={`/trip/${recentTripId}`}
          onClick={onFollow}
        >
          {t("home.workspace")}
        </Link>
      ) : (
        <button
          type="button"
          className="portal-link portal-workspace"
          data-testid="home-workspace"
          disabled={pending}
          onClick={() => {
            onFollow?.()
            onCreate()
          }}
        >
          {t("home.workspace")}
        </button>
      )}
      {/* Close the modal before the browser follows the fragment and focuses the trips section. */}
      <a
        className="portal-link"
        data-testid="home-my-trips"
        href="#my-trips"
        onClickCapture={onFollow}
      >
        {t("home.navMyTrips")}
      </a>
      <div className="portal-preferences">
        <LanguageToggle lightweight />
        <ThemeToggle className="portal-icon" />
      </div>
    </>
  )
}

function SignIn() {
  const { t } = useTranslation()
  // M12 owns /auth. Do not send guests to a missing route or imply a working account.
  return (
    <button
      type="button"
      className="portal-link portal-sign-in"
      data-testid="home-sign-in"
      disabled
      title={t("home.signInUnavailable")}
    >
      {t("home.signIn")}
    </button>
  )
}

function CompactNavigation(props: NavigationProps) {
  const { t } = useTranslation()
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const close = () => dialog.current?.close()
  return (
    <>
      <SignIn />
      <button
        type="button"
        className="portal-icon portal-menu-button"
        data-testid="home-menu-toggle"
        aria-label={t("home.openMenu")}
        aria-haspopup="dialog"
        aria-controls={id}
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal()
          setOpen(true)
        }}
      >
        <Menu aria-hidden="true" size={18} />
      </button>
      <dialog
        id={id}
        ref={dialog}
        className="portal-drawer"
        data-testid="home-menu-drawer"
        aria-label={t("home.navigation")}
        onClose={() => setOpen(false)}
        onPointerDown={(event) => {
          if (event.target !== event.currentTarget) return
          const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
          if (
            event.clientX < left ||
            event.clientX > right ||
            event.clientY < top ||
            event.clientY > bottom
          )
            close()
        }}
      >
        <div className="portal-drawer-head">
          <span>{t("home.navigation")}</span>
          <button
            type="button"
            className="portal-icon"
            data-testid="home-menu-close"
            onClick={close}
            aria-label={t("common.close")}
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>
        <Destinations {...props} onFollow={close} />
      </dialog>
    </>
  )
}

export function HomeHeader(props: NavigationProps) {
  const { t } = useTranslation()
  const compact = useSyncExternalStore(subscribe, isCompact)
  return (
    <header className="portal-header" data-testid="home-header">
      <div className="portal-brand">
        <BrandMark className="portal-mark" />
        <span data-testid="app-name">{t("common.appName")}</span>
      </div>
      <nav className="portal-nav" aria-label={t("home.navigation")}>
        {compact ? (
          <CompactNavigation {...props} />
        ) : (
          <>
            <Destinations {...props} />
            <SignIn />
          </>
        )}
      </nav>
    </header>
  )
}
