import { Dialog } from "@base-ui/react/dialog"
import type { Place } from "@route-atlas/core"
import { ArrowLeft, ChevronDown, LoaderCircle, Search, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import {
  type ClipboardEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type RefObject,
  useEffect,
  useId,
  useRef,
  useState,
} from "react"
import { useTranslation } from "react-i18next"
import { BorderBeam } from "@/components/ui/border-beam"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { PopupLayerContext } from "@/components/ui/popup-layer"
import { dur, ease } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { AddTargetMenu, TargetDot, useTargetLabel } from "./AddTargetMenu"
import type { SearchBinding } from "./GeoClient"
import type { SearchBarProps } from "./SearchBar"
import { ResultRow, SearchNotice } from "./SearchResults"
import { addTargets, batchLinesFromPaste } from "./searchUtils"
import { type SuggestionState, scheduleSuggestions } from "./suggestions"
import { useSlashShortcut } from "./useSlashShortcut"

type BoundProps = Omit<SearchBarProps, "binding"> & { binding: SearchBinding }

/** Mobile gets a modal, full-screen search page; kit examples never enter this branch. */
export function BoundSearchBar({
  binding,
  variant = "desktop",
  hint = false,
  defaultOpen = false,
  className,
}: BoundProps) {
  const { t } = useTranslation()
  const [mobileOpen, setMobileOpen] = useState(defaultOpen)
  const launcherRef = useRef<HTMLButtonElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  useSlashShortcut(launcherRef)

  if (variant === "desktop") {
    return <SearchSession binding={binding} inputRef={inputRef} hint={hint} className={className} />
  }

  return (
    <Dialog.Root
      open={mobileOpen}
      onOpenChange={(next) => {
        setMobileOpen(next)
        if (!next) binding.onPreview(null)
      }}
    >
      <Dialog.Trigger
        ref={launcherRef}
        data-testid="search-mobile-open"
        className={cn(
          "glass relative flex h-11 w-full min-w-0 items-center gap-2 rounded-full px-3 text-left shadow-(--shadow-panel)",
          className,
        )}
        aria-label={t("a11y.searchPlaces")}
      >
        <Search aria-hidden="true" className="size-[18px] shrink-0 text-ink-3" />
        <span className="ellipsis text-body text-ink-3">{t("search.mobilePlaceholder")}</span>
        {hint && <BorderBeam iterations={1} />}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-(--z-dialog) bg-surface" />
        <Dialog.Popup
          data-testid="search-mobile-page"
          initialFocus={inputRef}
          finalFocus={launcherRef}
          className="fixed inset-0 z-(--z-dialog) flex h-dvh min-h-0 flex-col overflow-hidden bg-surface pt-[calc(12px+env(safe-area-inset-top,0px))] pr-[calc(12px+env(safe-area-inset-right,0px))] pb-[calc(12px+env(safe-area-inset-bottom,0px))] pl-[calc(12px+env(safe-area-inset-left,0px))] text-ink outline-none transition-opacity duration-200 ease-ra data-ending-style:duration-120 data-ending-style:opacity-0 data-starting-style:opacity-0"
        >
          <Dialog.Title className="sr-only">{t("a11y.searchPlaces")}</Dialog.Title>
          <PopupLayerContext.Provider value="dialog">
            <SearchSession
              binding={binding}
              inputRef={inputRef}
              mobile
              onClose={() => setMobileOpen(false)}
            />
          </PopupLayerContext.Provider>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function SearchSession({
  binding,
  inputRef,
  mobile = false,
  hint = false,
  onClose,
  className,
}: {
  binding: SearchBinding
  inputRef: RefObject<HTMLInputElement | null>
  mobile?: boolean
  hint?: boolean
  onClose?: () => void
  className?: string
}) {
  const { t } = useTranslation()
  const targetLabel = useTargetLabel()
  const { client, region } = binding
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [focused, setFocused] = useState(false)
  const [highlight, setHighlight] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [composing, setComposing] = useState(false)
  const [retry, setRetry] = useState(0)
  const [state, setState] = useState<SuggestionState>({
    query: "",
    region,
    status: "idle",
    results: [],
  })
  const rootRef = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef(binding.onPreview)
  previewRef.current = binding.onPreview
  const id = useId()
  const listboxId = `${id}-results`
  const trimmed = query.trim()
  const expanded = open && trimmed.length > 0 && !composing
  const current = state.query === trimmed && state.region === region
  const status = current ? state.status : "loading"
  const results = current && state.status === "ready" ? state.results : []
  const activeIndex = results.length ? Math.min(highlight, results.length - 1) : -1
  const previewIndex = hoveredIndex ?? activeIndex
  const preview =
    expanded && previewIndex >= 0 && (focused || hoveredIndex !== null)
      ? results[previewIndex]
      : null
  const targets = addTargets(binding.targets)
  const target = targets.find((item) => item.id === binding.targetId) ?? targets[0]
  const optionId = (index: number) => `${id}-result-${index}`
  useSlashShortcut(inputRef)

  useEffect(() => {
    // Retry deliberately starts a new request even when the query has not changed.
    void retry
    if (!open || composing) return
    return scheduleSuggestions(client, trimmed, region, setState)
  }, [client, trimmed, region, open, composing, retry])

  useEffect(() => {
    previewRef.current(preview ?? null)
  }, [preview])

  useEffect(() => () => previewRef.current(null), [])

  function close() {
    setOpen(false)
    binding.onPreview(null)
    onClose?.()
  }

  function changeQuery(value: string) {
    setQuery(value)
    setHighlight(0)
    setHoveredIndex(null)
    setOpen(true)
    binding.onPreview(null)
  }

  function add(place: Place) {
    const named = place.name.trim() ? place : { ...place, name: t("search.mapPoint") }
    if (binding.onAdd(named, target.id) === false) return
    setQuery("")
    setHighlight(0)
    setOpen(false)
    binding.onPreview(null)
    inputRef.current?.focus()
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (composing || event.nativeEvent.isComposing || event.keyCode === 229) return
    if (event.key === "Escape") {
      event.preventDefault()
      event.stopPropagation()
      close()
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!trimmed) return
      event.preventDefault()
      setOpen(true)
      setHoveredIndex(null)
      if (expanded && results.length) {
        const step = event.key === "ArrowDown" ? 1 : -1
        const next = (Math.max(activeIndex, 0) + step + results.length) % results.length
        setHighlight(next)
        listRef.current?.children[next]?.scrollIntoView({ block: "nearest" })
      }
    } else if (event.key === "Enter" && expanded && activeIndex >= 0) {
      event.preventDefault()
      add(results[activeIndex])
    }
  }

  function onPaste(event: ClipboardEvent<HTMLInputElement>) {
    const lines = batchLinesFromPaste(event.clipboardData.getData("text/plain"))
    if (lines === null) return
    event.preventDefault()
    if (!lines.length) return
    setQuery("")
    close()
    binding.onBatchPaste(lines)
  }

  function onBlur(event: FocusEvent<HTMLElement>) {
    // Any input blur removes the preview, including entering the target menu.
    binding.onPreview(null)
    setFocused(false)
    setHoveredIndex(null)
    const next = event.relatedTarget
    if (
      next instanceof Element &&
      (rootRef.current?.contains(next) || next.closest('[role="menu"]'))
    )
      return
    setOpen(false)
  }

  function keepInputFocus(event: MouseEvent) {
    if (event.target instanceof Element && event.target.closest("button, input")) return
    event.preventDefault()
    inputRef.current?.focus()
  }

  return (
    <search
      ref={rootRef}
      data-testid="search-bar"
      data-variant={mobile ? "mobile" : "desktop"}
      className={cn(
        mobile
          ? "flex min-h-0 flex-1 flex-col"
          : "relative block w-[360px] max-w-full lg:w-[420px]",
        className,
      )}
      onBlur={onBlur}
    >
      <div className="flex shrink-0 items-center gap-2">
        {mobile && (
          <IconButton
            size="float"
            label={t("search.close")}
            data-testid="search-close"
            onClick={close}
          >
            <ArrowLeft />
          </IconButton>
        )}
        {/* biome-ignore lint/a11y/noStaticElementInteractions: Clicking capsule padding only focuses the keyboard-accessible input. */}
        <div
          data-testid="search-capsule"
          data-active={focused || expanded || undefined}
          onMouseDown={keepInputFocus}
          className={cn(
            "relative flex min-w-0 flex-1 cursor-text items-center rounded-full shadow-(--shadow-panel) transition-colors duration-200 ease-ra",
            mobile ? "h-11 gap-2 pr-1 pl-3" : "h-12 gap-3 pr-2 pl-4",
            focused || expanded
              ? "border border-transparent bg-surface outline-[1.5px] outline-brand outline-solid outline-offset-[-1.5px]"
              : "glass",
          )}
        >
          <Search aria-hidden="true" className="size-[18px] shrink-0 text-ink-3" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            data-testid="search-input"
            aria-label={t("a11y.searchPlaces")}
            aria-autocomplete="list"
            aria-expanded={expanded}
            aria-controls={expanded && results.length ? listboxId : undefined}
            aria-activedescendant={expanded && activeIndex >= 0 ? optionId(activeIndex) : undefined}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            placeholder={t(mobile ? "search.mobilePlaceholder" : "search.placeholder")}
            value={query}
            onChange={(event) => changeQuery(event.target.value)}
            onFocus={() => {
              setFocused(true)
              setOpen(true)
            }}
            onClick={() => setOpen(true)}
            onKeyDown={onKeyDown}
            onPaste={onPaste}
            onCompositionStart={() => {
              setComposing(true)
              binding.onPreview(null)
            }}
            onCompositionEnd={(event) => {
              setComposing(false)
              changeQuery(event.currentTarget.value)
            }}
            className="h-full min-w-0 flex-1 bg-transparent text-body text-ellipsis text-ink outline-hidden placeholder:text-ink-3"
          />
          {query && (
            <IconButton
              label={t("a11y.clearSearch")}
              data-testid="search-clear"
              onClick={() => {
                changeQuery("")
                inputRef.current?.focus()
              }}
              className="max-md:size-8 max-md:after:-inset-1.5 [&_svg]:size-4"
            >
              <X />
            </IconButton>
          )}
          {hint && <BorderBeam iterations={1} />}
        </div>
      </div>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="results"
            data-testid="search-results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: dur.base, ease } }}
            exit={{ opacity: 0, transition: { duration: dur.fast, ease } }}
            onMouseDown={keepInputFocus}
            className={cn(
              "overflow-hidden bg-surface",
              mobile
                ? "mt-2 flex min-h-0 flex-1 flex-col"
                : "absolute inset-x-0 top-14 z-(--z-popover) rounded-lg border border-float-line shadow-(--shadow-pop)",
            )}
          >
            {status === "loading" ? (
              <div
                role="status"
                data-testid="search-loading"
                className="flex items-center gap-3 px-5 py-4 text-body text-ink-2"
              >
                <LoaderCircle
                  aria-hidden="true"
                  className="size-[18px] animate-spin motion-reduce:animate-none"
                />
                {t("search.loading")}
              </div>
            ) : status === "quota" ? (
              <SearchNotice tone="warning">{t("search.quota")}</SearchNotice>
            ) : status === "error" ? (
              <div
                role="alert"
                data-testid="search-error"
                className="flex flex-col items-start gap-2 p-4 text-body text-danger"
              >
                {t("search.error")}
                <Button onClick={() => setRetry((value) => value + 1)}>{t("common.retry")}</Button>
              </div>
            ) : results.length === 0 ? (
              <SearchNotice>{t("search.noResults", { q: trimmed })}</SearchNotice>
            ) : (
              <>
                <div
                  ref={listRef}
                  id={listboxId}
                  role="listbox"
                  aria-label={t("a11y.searchResults")}
                  className={cn(
                    "overflow-y-auto overscroll-contain p-2",
                    mobile ? "min-h-0 flex-1" : "max-h-[464px]",
                  )}
                  onPointerLeave={() => setHoveredIndex(null)}
                >
                  {results.map((place, index) => (
                    <ResultRow
                      key={place.id}
                      id={optionId(index)}
                      result={{ ...place, name: place.name || t("search.mapPoint") }}
                      query={trimmed}
                      highlighted={index === activeIndex}
                      onHighlight={() => {
                        setHighlight(index)
                        setHoveredIndex(index)
                      }}
                      onAdd={() => add(place)}
                    />
                  ))}
                </div>
                <div
                  className={cn(
                    "flex shrink-0 items-center gap-2 border-t border-line pr-2 pl-5",
                    mobile ? "min-h-14" : "h-10",
                  )}
                >
                  <span id={`${id}-target-label`} className="text-caption text-ink-3">
                    {t("search.addToLabel")}
                  </span>
                  <AddTargetMenu
                    targets={targets}
                    value={target.id}
                    onValueChange={binding.onTargetChange}
                    trigger={
                      <button
                        type="button"
                        data-testid="search-target"
                        aria-labelledby={`${id}-target-label ${id}-target-value`}
                        className={cn(
                          "inline-flex min-w-0 items-center gap-2 rounded-full bg-surface-2 px-3 text-label font-semibold text-ink hover:bg-surface-sunken data-popup-open:bg-surface-sunken",
                          mobile ? "h-11" : "h-8",
                        )}
                      >
                        <TargetDot target={target} />
                        <span id={`${id}-target-value`}>{targetLabel(target)}</span>
                        <ChevronDown aria-hidden="true" className="size-3.5 text-ink-3" />
                      </button>
                    }
                  />
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </search>
  )
}
