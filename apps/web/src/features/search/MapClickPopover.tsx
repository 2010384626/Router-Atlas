import type { Place } from "@route-atlas/core"
import { ChevronDown, Plus } from "lucide-react"
import { motion } from "motion/react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Skeleton } from "@/components/ui/skeleton"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { AddTargetMenu, useAddLabel } from "./AddTargetMenu"
import { demoClickedPlace, demoDefaultTargetId, demoTargets } from "./demoData"
import type { SearchTarget } from "./GeoClient"
import { addTargets } from "./searchUtils"

export interface MapClickBinding {
  place: Place | null
  resolving: boolean
  targets: SearchTarget[]
  targetId: string
  onTargetChange: (id: string) => void
  onAdd: (place: Place, dayId: string) => void
}

export interface MapClickPopoverProps {
  /** Omit binding to retain the kit's original demo props. */
  binding?: MapClickBinding
  place?: { name: string; address: string }
  resolving?: boolean
  showArrow?: boolean
  className?: string
}

/** Positioning, outside clicks and Escape belong to the map integration. */
export function MapClickPopover({
  binding,
  place: demoPlace = demoClickedPlace,
  resolving: demoResolving = false,
  showArrow = true,
  className,
}: MapClickPopoverProps) {
  const { t } = useTranslation()
  const addLabel = useAddLabel()
  const [demoTargetId, setDemoTargetId] = useState(demoDefaultTargetId)
  const targets = binding ? addTargets(binding.targets) : demoTargets
  const targetId = binding?.targetId ?? demoTargetId
  const target = targets.find((item) => item.id === targetId) ?? targets[0]
  const place = binding ? binding.place : demoPlace
  const resolving = binding?.resolving ?? demoResolving
  const disabled = resolving || (binding !== undefined && !binding.place)

  return (
    <div
      data-testid="map-click-popover"
      aria-busy={resolving || undefined}
      className={cn(
        "relative w-[280px] rounded-md border border-float-line bg-surface p-3 shadow-(--shadow-pop)",
        className,
      )}
    >
      {resolving ? (
        <div aria-hidden="true" className="flex flex-col">
          <span className="flex h-[22px] items-center">
            <Skeleton className="h-4 w-3/5 rounded-full bg-surface-sunken" />
          </span>
          <span className="flex h-4 items-center">
            <Skeleton className="h-3 w-4/5 rounded-full bg-surface-sunken" />
          </span>
        </div>
      ) : (
        <div className="flex flex-col">
          <p className="line-clamp-2 text-heading text-ink">
            {place?.name || t("search.mapPoint")}
          </p>
          <p className="line-clamp-2 text-caption text-ink-3">{place?.address}</p>
        </div>
      )}

      <motion.div
        whileTap={disabled ? undefined : { scale: 0.97 }}
        transition={spring.snappy}
        className={cn(
          "mt-3 flex h-10 rounded-full bg-brand shadow-(--shadow-brand)",
          binding && "max-md:h-11",
          disabled && "pointer-events-none opacity-40 shadow-none",
        )}
      >
        <button
          type="button"
          data-testid="map-click-add"
          disabled={disabled}
          onClick={() => {
            if (!binding?.place || disabled) return
            const place = binding.place
            binding.onAdd(
              place.name.trim() ? place : { ...place, name: t("search.mapPoint") },
              target.id,
            )
          }}
          className="flex min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-l-full pr-3 pl-4 text-label font-semibold text-on-brand hover:bg-brand-hover"
        >
          <Plus aria-hidden="true" className="size-3.5 shrink-0" />
          {addLabel(target)}
        </button>
        <span aria-hidden="true" className="w-px shrink-0 bg-on-brand/30" />
        <AddTargetMenu
          targets={targets}
          value={target.id}
          onValueChange={binding?.onTargetChange ?? setDemoTargetId}
          align="end"
          trigger={
            <button
              type="button"
              data-testid="map-click-target"
              aria-label={t("a11y.chooseTarget")}
              disabled={disabled}
              className={cn(
                "grid w-10 shrink-0 place-items-center rounded-r-full text-on-brand hover:bg-brand-hover data-popup-open:bg-brand-hover",
                binding && "max-md:w-11",
              )}
            >
              <ChevronDown aria-hidden="true" className="size-4" />
            </button>
          }
        />
      </motion.div>
      {showArrow && (
        <span
          aria-hidden="true"
          className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 border-r border-b border-float-line bg-surface"
        />
      )}
    </div>
  )
}
