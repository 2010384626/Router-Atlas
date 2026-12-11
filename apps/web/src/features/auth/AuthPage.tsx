import { ArrowLeft } from "lucide-react"
import { useId, useState, useSyncExternalStore } from "react"
import { useTranslation } from "react-i18next"
import { Navigate, useNavigate, useSearchParams } from "react-router"
import { QuantizedEmblem } from "@/components/brand/QuantizedEmblem"
import { Button } from "@/components/ui/button"
import { LanguageToggle } from "@/components/ui/language-toggle"
import { SegmentedControl } from "@/components/ui/segmented-control"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { useMe } from "@/lib/query"
import { AuthForm, type AuthMode } from "./AuthForm"
import { safeAuthNext } from "./navigation"
import "./auth-page.css"

const splitQuery = "(min-width: 860px)"
function subscribeLayout(onChange: () => void) {
  const media = window.matchMedia(splitQuery)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}
function isSplit() {
  return window.matchMedia(splitQuery).matches
}

function AuthPoster() {
  const { t } = useTranslation()
  return (
    <aside className="auth-poster-column" data-testid="auth-poster">
      <div className="auth-poster-layout">
        <QuantizedEmblem variant="poster" />
        <p className="auth-poster-headline">
          <span>{t("home.titleLine1")}</span> <span>{t("home.titleLine2")}</span>
        </p>
      </div>
    </aside>
  )
}

export default function AuthPage() {
  const { t } = useTranslation()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const next = safeAuthNext(params.get("next"))
  const mode: AuthMode = params.get("mode") === "register" ? "register" : "login"
  const split = useSyncExternalStore(subscribeLayout, isSplit)
  const [submitting, setSubmitting] = useState(false)
  const me = useMe()
  const headingId = useId()

  // authenticate publishes the new /me before it resolves. Observing it here also handles a
  // signed-in visitor or a session change in another tab, without a late navigation on unmount.
  if (me.data?.isGuest === false) return <Navigate to={next} replace />
  const leave = () => void navigate(next, { replace: true })

  return (
    <main className="auth-page" data-testid="auth-page">
      {split && <AuthPoster />}
      <div className="auth-panel">
        <header className="auth-toolbar">
          <Button
            variant="text"
            size="sm"
            disabled={submitting}
            data-testid="auth-back"
            onClick={leave}
          >
            <ArrowLeft aria-hidden="true" />
            {t("auth.back")}
          </Button>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageToggle lightweight />
          </div>
        </header>
        <div className="auth-body">
          <div className="auth-content">
            {!split && (
              <div className="auth-brand">
                <div data-testid="auth-badge">
                  <QuantizedEmblem variant="badge" size={64} />
                </div>
                <span className="text-title">{t("common.appName")}</span>
              </div>
            )}
            <div className="auth-intro">
              <h1 className="text-title" id={headingId}>
                {t(mode === "register" ? "auth.registerTitle" : "auth.loginTitle")}
              </h1>
              <p className="mt-2 text-body text-ink-2">
                {t(mode === "register" ? "auth.registerDescription" : "auth.loginDescription")}
              </p>
            </div>
            <SegmentedControl<AuthMode>
              value={mode}
              onValueChange={(value) => {
                const updated = new URLSearchParams(params)
                updated.set("mode", value)
                setParams(updated, { replace: true })
              }}
              aria-label={t("auth.mode")}
              options={[
                { value: "login", label: t("auth.signIn"), testId: "auth-mode-login" },
                { value: "register", label: t("auth.register"), testId: "auth-mode-register" },
              ]}
              lightweightIndicator
              disabled={submitting}
              className="my-6 w-full"
            />
            <AuthForm
              key={mode}
              mode={mode}
              headingId={headingId}
              isGuest={me.data?.isGuest === true}
              submitting={submitting}
              onSubmittingChange={setSubmitting}
            />
            <div className="mt-2 text-center">
              <Button variant="text" data-testid="auth-guest" disabled={submitting} onClick={leave}>
                {t("auth.guest")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
