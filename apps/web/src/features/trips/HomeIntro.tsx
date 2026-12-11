import type { ReactNode } from "react"
import { useTranslation } from "react-i18next"
import { useTheme } from "@/lib/theme"
import { portalArtwork, portalImageSizes } from "./portalArtwork"

export function HomeIntro({ header, onCreate }: { header: ReactNode; onCreate: () => void }) {
  const { t } = useTranslation()
  const theme = useTheme()
  const artwork = portalArtwork[theme]
  return (
    <section className="portal" data-testid="home-intro" aria-labelledby="portal-heading">
      <img
        className="portal-art"
        data-testid="home-art"
        width="1536"
        height="1024"
        alt=""
        fetchPriority="high"
        sizes={portalImageSizes}
        srcSet={artwork.srcSet}
        src={artwork.src}
      />
      {header}
      <div className="portal-copy">
        <h1 id="portal-heading" data-testid="home-title">
          <span data-testid="home-title-line">{t("home.titleLine1")}</span>{" "}
          <span data-testid="home-title-line">{t("home.titleLine2")}</span>
        </h1>
        <button
          type="button"
          className="portal-cta"
          data-testid="new-trip-empty"
          onClick={onCreate}
        >
          {t("home.startRoute")}
        </button>
      </div>
    </section>
  )
}
