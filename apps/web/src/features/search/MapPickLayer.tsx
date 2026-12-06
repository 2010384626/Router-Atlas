import { Popover } from "@base-ui/react/popover"
import { useEffect, useMemo, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { popoverStyles } from "@/components/ui/popover"
import type { MapAdapter } from "@/features/map/adapters/types"
import { cn } from "@/lib/utils"
import { type MapClickBinding, MapClickPopover } from "./MapClickPopover"

/** Virtual anchoring follows the projection without moving the map or covering the itinerary. */
export function MapPickLayer({
  adapter,
  binding,
  onClose,
}: {
  adapter: MapAdapter
  binding: MapClickBinding
  onClose: () => void
}) {
  const { t } = useTranslation()
  const origin = useRef<HTMLDivElement>(null)
  const [boundary, setBoundary] = useState<HTMLDivElement | null>(null)
  const [view, setView] = useState(0)
  useEffect(() => adapter.on("viewChange", () => setView((value) => value + 1)), [adapter])
  const anchor = useMemo(() => {
    void view
    return {
      getBoundingClientRect: () => {
        const point = binding.place && adapter.project(binding.place)
        const rect = origin.current?.getBoundingClientRect()
        return new DOMRect((rect?.x ?? 0) + (point?.x ?? 0), (rect?.y ?? 0) + (point?.y ?? 0), 0, 0)
      },
    }
  }, [adapter, binding.place, view])

  return (
    <div ref={origin} className="pointer-events-none absolute inset-0">
      <div
        ref={setBoundary}
        className="absolute top-(--map-pad-top) right-0 bottom-(--map-pad-bottom) left-(--map-pad-left)"
      />
      <Popover.Root
        open
        onOpenChange={(open) => {
          if (!open) onClose()
        }}
      >
        <Popover.Portal>
          <Popover.Positioner
            anchor={anchor}
            side="top"
            sideOffset={24}
            positionMethod="fixed"
            collisionBoundary={boundary ?? undefined}
            collisionPadding={8}
            className="z-(--z-popover)"
          >
            <Popover.Popup
              initialFocus={false}
              finalFocus={false}
              className={cn(popoverStyles.popup, "p-0")}
            >
              <Popover.Title className="sr-only">
                {binding.place?.name || t("search.mapPoint")}
              </Popover.Title>
              <Popover.Arrow className={popoverStyles.arrow} />
              <MapClickPopover
                binding={binding}
                showArrow={false}
                className="border-0 shadow-none"
              />
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  )
}
