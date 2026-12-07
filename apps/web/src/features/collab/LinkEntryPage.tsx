import type { JoinResponse, Me } from "@route-atlas/core"
import { Link2 } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate, useParams } from "react-router"
import { Button } from "@/components/ui/button"
import { api, ensureGuest, errorCode } from "@/lib/api"
import { queryClient } from "@/lib/query"

/** One promise per entry, including StrictMode's effect replay: transfer tokens are single-use. */
export function LinkEntryPage({ kind }: { kind: "join" | "transfer" }) {
  const { token = "" } = useParams()
  return <LinkEntry key={`${kind}:${token}`} kind={kind} token={token} />
}

function LinkEntry({ kind, token }: { kind: "join" | "transfer"; token: string }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const request = useRef<Promise<string> | null>(null)
  const [error, setError] = useState<unknown>(null)
  const [attempt, setAttempt] = useState(0)
  // biome-ignore lint/correctness/useExhaustiveDependencies: attempt is an explicit user-requested retry trigger.
  useEffect(() => {
    let active = true
    if (!request.current) {
      request.current = (async () => {
        if (kind === "join") {
          const joined = await api<JoinResponse>(`/join/${encodeURIComponent(token)}`, {
            method: "POST",
          })
          // The same browser may have a cached viewer role before following an edit link.
          await queryClient.invalidateQueries({ queryKey: ["trip", joined.tripId] })
          await queryClient.invalidateQueries({ queryKey: ["trips"] })
          return `/trip/${joined.tripId}`
        }
        // Finish any initial guest-cookie creation before replacing that cookie. Abort old
        // identity queries so a late response cannot restore the previous user's cache.
        await ensureGuest()
        await queryClient.cancelQueries()
        const me = await api<Me>(`/auth/transfer/${encodeURIComponent(token)}`, { method: "POST" })
        queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== "me" })
        queryClient.setQueryData(["me"], me)
        return "/"
      })()
    }
    void request.current.then(
      (path) => {
        if (active) void navigate(path, { replace: true })
      },
      (failure: unknown) => {
        if (active) setError(failure)
      },
    )
    return () => {
      active = false
    }
    // attempt explicitly permits retry after a failed request; never automatic on remount.
  }, [kind, token, navigate, attempt])
  return (
    <main className="wash flex min-h-dvh flex-col items-center justify-center gap-4 bg-bg px-4 text-center">
      <div className="grid size-[72px] place-items-center rounded-full bg-brand-tint text-brand-text">
        <Link2 className="size-8" />
      </div>
      {error ? (
        <>
          <h1 className="text-title" data-testid="link-entry-error">
            {t(kind === "join" ? "share.joinFailed" : "share.transferFailed")}
          </h1>
          <p role="alert" className="max-w-[440px] text-body text-ink-2">
            {t(`errors.${errorCode(error)}`)}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {errorCode(error) === "NETWORK" && (
              <Button
                variant="secondary"
                onClick={() => {
                  request.current = null
                  setError(null)
                  setAttempt((value) => value + 1)
                }}
              >
                {t("common.retry")}
              </Button>
            )}
            <Button variant="primary" onClick={() => navigate("/", { replace: true })}>
              {t("common.backHome")}
            </Button>
          </div>
        </>
      ) : (
        <h1 className="text-title" role="status" data-testid="link-entry-loading">
          {t(kind === "join" ? "share.joining" : "share.transferring")}
        </h1>
      )}
    </main>
  )
}
