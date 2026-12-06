import { MapPinOff } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { Button } from "@/components/ui/button"

/** 通用 404（未匹配的路径）。版式与"行程不存在"一致（DESIGN.md §4.9）。 */
export function NotFoundRoute() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  return (
    <main
      data-testid="not-found"
      className="wash flex min-h-dvh flex-col items-center justify-center gap-4 bg-bg px-6 text-center"
    >
      <div className="grid size-[72px] place-items-center rounded-full bg-brand-tint text-brand-text">
        <MapPinOff className="size-8" aria-hidden="true" />
      </div>
      <h1 className="text-title text-ink">{t("common.notFound.title")}</h1>
      <p className="max-w-[420px] text-body text-ink-2">{t("common.notFound.body")}</p>
      <Button variant="primary" onClick={() => navigate("/")}>
        {t("common.backHome")}
      </Button>
    </main>
  )
}
