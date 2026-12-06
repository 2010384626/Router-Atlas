import {
  CreateTripBodySchema,
  type CreateTripResponse,
  LIMITS,
  type Region,
} from "@route-atlas/core"
import { useMutation, useQuery } from "@tanstack/react-query"
import { MapPin } from "lucide-react"
import { useEffect, useId, useState } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { notify } from "@/components/ui/toaster"
import { httpGeoClient } from "@/features/search/httpGeoClient"
import { api, errorCode } from "@/lib/api"
import { queryClient } from "@/lib/query"

export function NewTripDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { t } = useTranslation()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("home.newTripDialog.title")}</DialogTitle>
        </DialogHeader>
        <NewTripForm onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function NewTripForm({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const id = useId()
  const [title, setTitle] = useState("")
  const [edited, setEdited] = useState(false)
  const [city, setCity] = useState("")
  const [region, setRegion] = useState<Region | null>(null)
  const [debounced, setDebounced] = useState("")
  const [highlighted, setHighlighted] = useState(0)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(city.trim()), 250)
    return () => clearTimeout(timer)
  }, [city])
  const results = useQuery({
    queryKey: ["region-picker", debounced],
    queryFn: ({ signal }) => httpGeoClient.regions(debounced, { signal }),
    enabled: !!debounced && !region,
  })
  const candidates = region || city.trim() !== debounced ? [] : (results.data ?? [])
  const select = (item: Region) => {
    setRegion(item)
    setCity(item.name)
    setHighlighted(0)
    if (!edited) setTitle(t("home.defaultTripTitle", { city: item.name }))
  }
  const create = useMutation({
    mutationFn: () =>
      api<CreateTripResponse>("/trips", {
        method: "POST",
        body: JSON.stringify(CreateTripBodySchema.parse({ title, region })),
      }),
    onSuccess: async ({ id: tripId }) => {
      await queryClient.invalidateQueries({ queryKey: ["trips"] })
      onClose()
      navigate(`/trip/${tripId}?new=1`)
    },
    onError: (error) => notify.message(t(`errors.${errorCode(error)}`)),
  })
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (region && title.trim() && !create.isPending) create.mutate()
      }}
    >
      <label htmlFor={`${id}-title`} className="flex flex-col gap-2 text-label">
        {t("home.newTripDialog.name")}
        <Input
          id={`${id}-title`}
          data-testid="new-trip-title"
          value={title}
          maxLength={LIMITS.titleMax}
          onChange={(event) => {
            setEdited(true)
            setTitle(event.target.value)
          }}
        />
      </label>
      <div className="flex flex-col gap-2">
        <label htmlFor={id} className="text-label">
          {t("home.newTripDialog.city")}
        </label>
        <Input
          id={id}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={candidates.length > 0}
          aria-controls={`${id}-results`}
          aria-activedescendant={candidates.length ? `${id}-${highlighted}` : undefined}
          data-testid="new-trip-city"
          value={city}
          placeholder={t("home.newTripDialog.cityPlaceholder")}
          onChange={(event) => {
            setCity(event.target.value)
            setRegion(null)
            setHighlighted(0)
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault()
              setHighlighted((value) =>
                Math.max(
                  0,
                  Math.min(candidates.length - 1, value + (event.key === "ArrowDown" ? 1 : -1)),
                ),
              )
            }
            if (event.key === "Enter" && candidates[highlighted]) {
              event.preventDefault()
              select(candidates[highlighted])
            }
            if (event.key === "Escape" && candidates.length) {
              event.preventDefault()
              event.stopPropagation()
              setCity("")
            }
          }}
        />
        {!!candidates.length && (
          <div
            role="listbox"
            id={`${id}-results`}
            className="flex max-h-60 flex-col overflow-y-auto rounded-md bg-surface-2 p-1"
          >
            {candidates.map((item, index) => (
              <button
                type="button"
                role="option"
                id={`${id}-${index}`}
                aria-selected={index === highlighted}
                data-testid="city-result"
                key={`${item.name}:${item.lat}:${item.lng}`}
                onClick={() => select(item)}
                onMouseEnter={() => setHighlighted(index)}
                className="flex min-h-11 items-center gap-2 rounded-sm px-3 text-left text-body aria-selected:bg-brand-tint aria-selected:text-brand-text"
              >
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                {item.name}
              </button>
            ))}
          </div>
        )}
        {!region && debounced && city.trim() === debounced && (
          <p role="status" className="text-caption text-ink-2">
            {results.isError
              ? t(`errors.${errorCode(results.error)}`)
              : results.isFetching
                ? t("common.loading")
                : candidates.length
                  ? null
                  : t("home.newTripDialog.noCities")}
          </p>
        )}
      </div>
      <DialogFooter>
        <Button variant="secondary" onClick={onClose}>
          {t("common.cancel")}
        </Button>
        <Button
          type="submit"
          variant="primary"
          loading={create.isPending}
          data-testid="new-trip-submit"
          disabled={!region || !title.trim() || create.isPending}
        >
          {t("home.newTripDialog.create")}
        </Button>
      </DialogFooter>
    </form>
  )
}
