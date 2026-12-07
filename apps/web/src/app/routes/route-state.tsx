import { Component, type ReactNode } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

/** Boundaries reset on pathname changes; rejected lazy chunks offer a safe full reload. */
export class RouteErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  override render() {
    return this.state.failed ? <RouteError /> : this.props.children
  }
}

/** Initial deep links have no previous page. Match the editor's three-row loading state. */
export function RouteLoading() {
  const { t } = useTranslation()
  return (
    <main
      role="status"
      aria-label={t("common.loading")}
      data-testid="route-loading"
      className="min-h-dvh bg-bg p-4"
    >
      <div className="flex max-w-[380px] flex-col gap-4 rounded-lg bg-surface p-4 shadow-(--shadow-panel)">
        <span className="text-label text-ink-2">{t("common.loading")}</span>
        {[0, 1, 2].map((row) => (
          <Skeleton key={row} className="h-14 rounded-md" />
        ))}
      </div>
    </main>
  )
}

/** A failed/stale chunk must offer recovery, not the router's English error/stack screen. */
export function RouteError() {
  const { t } = useTranslation()
  return (
    <main
      data-testid="route-error"
      className="wash flex min-h-dvh flex-col items-center justify-center gap-4 bg-bg px-6 text-center"
    >
      <h1 aria-live="assertive" aria-atomic="true" className="text-title text-ink">
        {t("errors.INTERNAL")}
      </h1>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="primary" onClick={() => window.location.reload()}>
          {t("common.retry")}
        </Button>
        <Button variant="secondary" onClick={() => window.location.assign("/")}>
          {t("common.backHome")}
        </Button>
      </div>
    </main>
  )
}
