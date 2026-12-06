import { MapPinOff } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface TripNotFoundProps {
  /** "回到首页"；默认跳转到 / */
  onBack?: () => void
  /** viewport：整页（真实页面）；contained：占满父元素（/dev/kit 预览框） */
  frame?: "viewport" | "contained"
  className?: string
}

/**
 * 行程不存在或没有权限（DESIGN.md §4.9、PLAN.md §10.3 第 1 步）：整页 --bg + --wash，居中
 * 72px 的圆形图块（--brand-tint 底、--brand-text 的地图图钉）、标题、说明、主按钮"回到首页"。
 * 版式与通用 404（app/routes/not-found.tsx）一致。
 */
export function TripNotFound({ onBack, frame = "viewport", className }: TripNotFoundProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  // 整页时它就是页面的 main；放在别的页面里（/dev/kit）时不能再嵌一个 main
  const Root = frame === "viewport" ? "main" : "div"
  return (
    <Root
      data-testid="trip-not-found"
      className={cn(
        "wash flex flex-col items-center justify-center gap-4 bg-bg px-6 text-center",
        frame === "viewport" ? "min-h-dvh" : "size-full",
        className,
      )}
    >
      <div className="grid size-[72px] place-items-center rounded-full bg-brand-tint text-brand-text">
        <MapPinOff className="size-8" aria-hidden="true" />
      </div>
      <h1 className="text-title text-ink">{t("trip.notFound.title")}</h1>
      <p className="max-w-[420px] text-body text-ink-2">{t("trip.notFound.body")}</p>
      <Button
        data-testid="trip-not-found-back"
        variant="primary"
        onClick={onBack ?? (() => navigate("/"))}
      >
        {t("common.backHome")}
      </Button>
    </Root>
  )
}
