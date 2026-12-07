import type { NavApp } from "@route-atlas/core"
import { Check } from "lucide-react"
import { useId, useState } from "react"
import { useTranslation } from "react-i18next"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

const APPS: NavApp[] = ["amap", "baidu", "tencent"]
const APP_COLORS: Record<NavApp, string> = {
  amap: "bg-(--nav-amap)",
  baidu: "bg-(--nav-baidu)",
  tencent: "bg-(--nav-tencent)",
}

/** The host supplies a desktop Popover or a mobile bottom Dialog. */
export function NavChooser({
  selected,
  onChoose,
}: {
  selected: NavApp | null
  onChoose: (app: NavApp, remember: boolean) => void
}) {
  const { t } = useTranslation()
  const [remember, setRemember] = useState(true)
  const rememberId = useId()
  return (
    <div data-testid="nav-chooser" className="flex flex-col gap-2">
      <div className="flex flex-col">
        {APPS.map((app) => (
          <button
            key={app}
            type="button"
            data-testid={`nav-app-${app}`}
            aria-pressed={selected === app}
            onClick={() => onChoose(app, remember)}
            className={cn(
              "flex h-14 w-full items-center gap-3 rounded-md px-2 text-left text-label transition-colors duration-120 ease-ra",
              selected === app ? "bg-brand-tint text-brand-text" : "text-ink hover:bg-surface-2",
            )}
          >
            <span
              className={cn(
                "grid size-9 shrink-0 place-items-center rounded-sm text-on-brand",
                APP_COLORS[app],
              )}
            >
              <AppGlyph app={app} />
            </span>
            <span className="flex-1">{t(`nav.apps.${app}`)}</span>
            {selected === app && <Check aria-hidden="true" className="size-4 shrink-0" />}
          </button>
        ))}
      </div>
      <p className="px-2 text-caption text-ink-2">{t("nav.baiduHint")}</p>
      <label
        htmlFor={rememberId}
        className="flex min-h-11 cursor-pointer items-center justify-between gap-3 border-t border-line px-2 pt-2 text-label text-ink-2"
      >
        <span>{t("nav.remember")}</span>
        <Switch
          id={rememberId}
          data-testid="nav-remember"
          checked={remember}
          onCheckedChange={setRemember}
        />
      </label>
    </div>
  )
}

/** Original, simplified map symbols, not the providers' official logos. */
function AppGlyph({ app }: { app: NavApp }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none">
      {app === "amap" ? (
        <path
          d="m5 19 6-15 8 15-7-4-7 4Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ) : app === "baidu" ? (
        <>
          <path
            d="M18 10c0 4-6 10-6 10S6 14 6 10a6 6 0 1 1 12 0Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="12" cy="10" r="2" fill="currentColor" />
        </>
      ) : (
        <>
          <path
            d="M7 18h7a4 4 0 0 0 0-8h-4a3 3 0 0 1 0-6h7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="6" cy="18" r="3" fill="currentColor" />
          <path d="m14 1 3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </>
      )}
    </svg>
  )
}
