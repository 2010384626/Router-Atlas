import type { Place } from "@route-atlas/core"
import { Check, CircleAlert, LoaderCircle, Minus } from "lucide-react"
import { useEffect, useId, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { type BatchState, confirmOnce, resolveBatch, selectedBatchPlaces } from "./batchImport"
import type { GeoClient } from "./GeoClient"
import { normalizeBatchLines } from "./searchUtils"

export interface BatchImportBinding {
  lines: string[]
  client: GeoClient
  region: string
  // biome-ignore lint/suspicious/noConfusingVoidType: false keeps the dialog usable when the trip is full.
  onConfirm: (places: Place[]) => boolean | void
  onCancel: () => void
}

/** Dialog body only: the caller owns its accessible Dialog title and the modal shell. */
export function BoundBatchImportDialog({
  binding,
  className,
}: {
  binding: BatchImportBinding
  className?: string
}) {
  const { t } = useTranslation()
  const titleId = useId()
  const normalized = normalizeBatchLines(binding.lines)
  const linesKey = JSON.stringify(normalized)
  const key = JSON.stringify([binding.region, linesKey])
  const { client, region } = binding
  const [state, setState] = useState<BatchState>({ status: "loading", rows: [] })
  const [resolvedKey, setResolvedKey] = useState("")
  const [choices, setChoices] = useState<number[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [retry, setRetry] = useState(0)
  const onConfirmRef = useRef(binding.onConfirm)
  onConfirmRef.current = binding.onConfirm
  const confirmationRef = useRef(confirmOnce((places) => onConfirmRef.current(places)))
  const loading = key !== resolvedKey || state.status === "loading"
  const ready = !loading && state.status === "ready"
  const rows = loading ? normalized.map((line) => ({ line, candidates: [] })) : state.rows
  const selected = ready ? selectedBatchPlaces(rows, choices) : []

  useEffect(() => {
    void retry
    setSubmitted(false)
    confirmationRef.current = confirmOnce((places) => onConfirmRef.current(places))
    return resolveBatch(client, JSON.parse(linesKey) as string[], region, (next) => {
      setState(next)
      setResolvedKey(key)
      setChoices(next.rows.map((row) => (row.candidates.length ? 0 : -1)))
    })
  }, [client, linesKey, region, key, retry])

  return (
    <section
      data-testid="batch-import"
      aria-labelledby={titleId}
      aria-busy={loading || undefined}
      className={cn("flex min-h-0 min-w-0 flex-col gap-4", className)}
    >
      <header className="flex flex-col gap-1">
        <h2 id={titleId} className="text-title text-ink">
          {t("search.batchTitle")}
        </h2>
        <p className="text-caption text-ink-2">{t("search.batchHint")}</p>
        <p className="text-caption text-ink-3">{t("search.batchLimit")}</p>
      </header>
      {loading && (
        <p
          role="status"
          data-testid="batch-loading"
          className="flex items-center gap-2 text-body text-ink-2"
        >
          <LoaderCircle
            aria-hidden="true"
            className="size-4 animate-spin motion-reduce:animate-none"
          />
          {t("search.batchResolving")}
        </p>
      )}
      {!loading && (state.status === "error" || state.status === "quota") && (
        <div
          role="alert"
          data-testid="batch-error"
          className="flex flex-col items-start gap-2 text-body text-warning"
        >
          {t(state.status === "quota" ? "search.quota" : "search.batchError")}
          <Button onClick={() => setRetry((value) => value + 1)}>{t("common.retry")}</Button>
        </div>
      )}
      <ul className="-mx-1 flex max-h-[min(60dvh,440px)] min-h-0 flex-col gap-2 overflow-y-auto overscroll-contain px-1">
        {rows.map((row, index) => {
          const choice = choices[index] ?? -1
          const candidate = row.candidates[choice]
          const status = loading
            ? "loading"
            : !ready
              ? "error"
              : !row.candidates.length
                ? "missing"
                : candidate
                  ? "matched"
                  : "skipped"
          const labelId = `${titleId}-line-${index}`
          return (
            <li
              // biome-ignore lint/suspicious/noArrayIndexKey: Input order is fixed for the lifetime of this batch and repeated lines are allowed.
              key={index}
              data-testid="batch-row"
              data-status={status}
              className="flex min-h-12 items-center gap-3 rounded-md bg-surface-2 py-2 pr-2 pl-3 max-md:flex-wrap"
            >
              <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center">
                {status === "matched" && <Check className="size-4 text-success" />}
                {(status === "missing" || status === "error") && (
                  <CircleAlert className="size-4 text-warning" />
                )}
                {status === "skipped" && <Minus className="size-4 text-ink-3" />}
                {loading && (
                  <LoaderCircle className="size-4 animate-spin text-ink-3 motion-reduce:animate-none" />
                )}
              </span>
              <span id={labelId} className="min-w-0 flex-2 break-words text-caption text-ink-3">
                {row.line}
              </span>
              <div className="min-w-0 flex-3 max-md:basis-full">
                {ready && row.candidates.length ? (
                  <select
                    data-testid={`batch-candidate-${index}`}
                    aria-label={t("search.batchCandidate", { line: row.line })}
                    value={choice}
                    disabled={submitted}
                    onChange={(event) => {
                      const next = Number(event.target.value)
                      setChoices((previous) =>
                        previous.map((value, i) => (i === index ? next : value)),
                      )
                    }}
                    className="h-8 w-full min-w-0 rounded-full border border-line bg-surface px-3 text-label text-ink hover:border-line-strong disabled:opacity-40 max-md:h-11"
                  >
                    {row.candidates.map((place, candidateIndex) => (
                      <option key={place.id} value={candidateIndex}>
                        {place.name || t("search.mapPoint")}
                        {place.address ? ` · ${place.address}` : ""}
                      </option>
                    ))}
                    <option value={-1}>{t("search.batchSkip")}</option>
                  </select>
                ) : (
                  <span className={cn("px-3 text-label", loading ? "text-ink-3" : "text-warning")}>
                    {loading
                      ? t("search.batchResolving")
                      : ready
                        ? t("search.batchNotFound")
                        : t("search.batchError")}
                  </span>
                )}
              </div>
            </li>
          )
        })}
      </ul>
      <footer className="flex flex-wrap items-center justify-end gap-2">
        <Button variant="secondary" data-testid="batch-cancel" onClick={binding.onCancel}>
          {t("common.cancel")}
        </Button>
        <Button
          variant="primary"
          data-testid="batch-confirm"
          disabled={!ready || !selected.length || submitted}
          onClick={() => {
            if (!ready) return
            const places = selected.map((place) =>
              place.name.trim() ? place : { ...place, name: t("search.mapPoint") },
            )
            if (confirmationRef.current(places)) setSubmitted(true)
          }}
        >
          {t("search.batchAdd", { count: selected.length })}
        </Button>
      </footer>
    </section>
  )
}
