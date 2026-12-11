import { Layers } from "lucide-react"
import { useId } from "react"
import { useTranslation } from "react-i18next"
import { IconButton } from "@/components/ui/icon-button"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { Switch } from "@/components/ui/switch"
import { webEnv } from "@/lib/env"
import { type LayerPreferences, setLayerPreference, useLayerPreferences } from "./layerPreferences"

const LAYERS = [
  ["walkRing", "map-layer-walk-ring"],
  ["traffic", "map-layer-traffic"],
  ["crossDayArcs", "map-layer-cross-day-arcs"],
] as const

interface LayerControlProps {
  preferences: LayerPreferences
  onChange: (layer: keyof LayerPreferences, enabled: boolean) => void
  liveMap: boolean
}

export function LayerSwitches({ preferences, onChange, liveMap }: LayerControlProps) {
  const { t } = useTranslation()
  const prefix = useId()
  return LAYERS.map(([layer, testId]) => {
    const id = `${prefix}-${layer}`
    const hintId = layer === "traffic" && !liveMap ? `${id}-hint` : undefined
    return (
      <div
        key={layer}
        className="relative flex min-h-9 items-center gap-3 rounded-sm px-2 py-1 hover:bg-surface-2 focus-within:bg-surface-2 max-md:min-h-11"
      >
        <div className="min-w-0 flex-1">
          <label
            htmlFor={id}
            className="block cursor-pointer text-label text-ink after:absolute after:inset-0"
          >
            {t(`map.layers.${layer}`)}
          </label>
          {hintId && (
            <p id={hintId} data-testid="map-layer-traffic-hint" className="text-caption text-ink-2">
              {t("map.layers.trafficHint")}
            </p>
          )}
        </div>
        <Switch
          id={id}
          data-testid={testId}
          checked={preferences[layer]}
          onCheckedChange={(enabled) => onChange(layer, enabled)}
          aria-describedby={hintId}
        />
      </div>
    )
  })
}

export function MapLayerMenu(props: LayerControlProps) {
  const { t } = useTranslation()
  const title = t("map.layers.title")
  return (
    <Popover>
      <PopoverTrigger
        render={
          <IconButton
            size="float"
            variant="glass"
            label={title}
            title={title}
            data-testid="map-layers-trigger"
          />
        }
      >
        <Layers aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent
        side="left"
        align="end"
        data-testid="map-layers-menu"
        // On short phones scroll within the uncovered map: 56px top bar, 12px drawer gap.
        className="w-60 max-h-(--available-height) overflow-y-auto overscroll-contain p-2 max-md:max-h-[min(var(--available-height),calc(100dvh_-_var(--ra-drawer-height,0px)_-_env(safe-area-inset-top)_-_68px))]"
      >
        <PopoverTitle className="px-2 py-1">{title}</PopoverTitle>
        <LayerSwitches {...props} />
      </PopoverContent>
    </Popover>
  )
}

/** Available to viewers too: these switches change the browser's map, not the shared trip. */
export function WorkspaceMapLayerMenu() {
  const preferences = useLayerPreferences()
  return (
    <MapLayerMenu
      preferences={preferences}
      onChange={setLayerPreference}
      liveMap={webEnv.mapProvider === "tencent"}
    />
  )
}
