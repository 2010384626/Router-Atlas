import { useTranslation } from "react-i18next"
import { BrandMark } from "@/components/brand/BrandMark"
import { QuantizedEmblem } from "@/components/brand/QuantizedEmblem"

export function BrandSection() {
  const { t } = useTranslation()
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <div className="h-96 min-w-0">
        <QuantizedEmblem variant="poster" />
      </div>
      <div className="grid gap-6 rounded-lg border border-float-line bg-surface p-4 shadow-(--shadow-card)">
        <div className="grid gap-3">
          <h3 className="text-heading text-ink">{t("brand.flat")}</h3>
          <div className="flex items-center gap-4 rounded-md bg-surface-sunken p-4">
            {([24, 28, 34] as const).map((size) => (
              <BrandMark key={size} size={size} />
            ))}
          </div>
        </div>
        <div className="grid gap-3">
          <h3 className="text-heading text-ink">{t("brand.badges")}</h3>
          <div className="flex flex-wrap items-center gap-4 pb-2">
            {([44, 64, 88] as const).map((size) => (
              <QuantizedEmblem key={size} variant="badge" size={size} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
