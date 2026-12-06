import type { Place } from "@route-atlas/core"
import { MapPin, Plus, SearchX, TriangleAlert } from "lucide-react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ResultRowProps {
  id: string
  result: Pick<Place, "name" | "address">
  query: string
  highlighted: boolean
  onHighlight: () => void
  onAdd: () => void
}

/** Combobox options keep focus in the input; the whole 56px row is the add target. */
export function ResultRow({ id, result, query, highlighted, onHighlight, onAdd }: ResultRowProps) {
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Keyboard is handled by the combobox input via aria-activedescendant.
    <div
      id={id}
      role="option"
      tabIndex={-1}
      aria-selected={highlighted}
      data-testid="search-result"
      data-highlighted={highlighted || undefined}
      onPointerMove={onHighlight}
      onClick={onAdd}
      className="group/result flex h-14 cursor-pointer items-center gap-3 rounded-md px-3 data-highlighted:bg-surface-2"
    >
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-full bg-surface-sunken text-ink-2"
      >
        <MapPin className="size-[18px]" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="ellipsis text-heading text-ink">
          <Highlighted text={result.name} query={query} />
        </span>
        <span className="ellipsis text-caption text-ink-3">{result.address}</span>
      </span>
      <span
        aria-hidden="true"
        className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-tint text-brand-text transition-colors duration-200 ease-ra group-data-highlighted/result:bg-brand group-data-highlighted/result:text-on-brand"
      >
        <Plus className="size-4" />
      </span>
    </div>
  )
}

function Highlighted({ text, query }: { text: string; query: string }) {
  const haystack = text.toLowerCase()
  const needle = query.toLowerCase()
  if (!needle) return text
  const parts: ReactNode[] = []
  let from = 0
  for (let at = haystack.indexOf(needle); at !== -1; at = haystack.indexOf(needle, from)) {
    if (at > from) parts.push(text.slice(from, at))
    parts.push(
      <mark key={at} className="bg-transparent text-brand-text">
        {text.slice(at, at + needle.length)}
      </mark>,
    )
    from = at + needle.length
  }
  if (from < text.length) parts.push(text.slice(from))
  return parts
}

export function SearchNotice({
  tone = "neutral",
  children,
}: {
  tone?: "neutral" | "warning"
  children: ReactNode
}) {
  const warning = tone === "warning"
  return (
    <div
      role="status"
      data-testid={warning ? "search-quota" : "search-empty"}
      className="flex items-center gap-3 px-5 py-4"
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-full",
          warning ? "bg-warning/12 text-warning" : "bg-surface-sunken text-ink-3",
        )}
      >
        {warning ? <TriangleAlert className="size-[18px]" /> : <SearchX className="size-[18px]" />}
      </span>
      <p className={cn("min-w-0 flex-1 text-body", warning ? "text-warning" : "text-ink-2")}>
        {children}
      </p>
    </div>
  )
}
