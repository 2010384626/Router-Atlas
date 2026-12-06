import type { TripSnapshot } from "@route-atlas/core"
import { FlaskConical } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { samplePlaces } from "@/dev/fixtures/samplePlaces"
import { useActiveDayId } from "./activeDay"
import type { TripEditorActions } from "./useTripActions"

export interface DevSampleButtonProps {
  snapshot: TripSnapshot
  actions: Pick<TripEditorActions, "addPlaces">
}

/**
 * 开发用入口（PLAN.md §11 M2）：面板列表底部的"加入示例站点"，把夹具里的 6 个地方一次加到活动的天
 * （没有时为第一天），撤销栈里只占一步。调用方只在 import.meta.env.DEV 时渲染它，生产构建里连同夹具一起被摇掉。
 */
export function DevSampleButton({ snapshot, actions }: DevSampleButtonProps) {
  const { t } = useTranslation()
  const dayId = useActiveDayId(snapshot)
  return (
    <div className="flex justify-center px-2 pb-3">
      <Button
        data-testid="dev-add-samples"
        variant="text"
        size="sm"
        disabled={dayId === null}
        onClick={() => {
          if (dayId !== null) actions.addPlaces(samplePlaces, dayId)
        }}
      >
        <FlaskConical aria-hidden="true" />
        {t("trip.dev.addSamples")}
      </Button>
    </div>
  )
}
