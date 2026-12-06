import { ChevronDown, Plus } from "lucide-react"
import { motion } from "motion/react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Skeleton } from "@/components/ui/skeleton"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { AddTargetMenu, useAddLabel } from "./AddTargetMenu"
import { demoClickedPlace, demoDefaultTargetId, demoTargets } from "./demoData"

export interface MapClickPopoverProps {
  /** 点选位置解析出的地点（地图数据，原样显示）。不传时用示例地点 */
  place?: { name: string; address: string }
  /** 解析地址期间：名称与地址处显示骨架，添加按钮不可用 */
  resolving?: boolean
  className?: string
}

/**
 * 地图点选弹层（DESIGN.md §4.5），M1 只有静态外观：宽 280px，在点选位置上方，底部小三角指向该点。
 * 拆分式主按钮：左段添加到当前目标，右段下拉改目标（中间 1px 半透明白分隔）。
 * M3 起由 MapCanvas 定位到点击处，点别处或按 Esc 关闭并移除预览标记。
 */
export function MapClickPopover({
  place = demoClickedPlace,
  resolving = false,
  className,
}: MapClickPopoverProps) {
  const { t } = useTranslation()
  const addLabel = useAddLabel()
  const [targetId, setTargetId] = useState(demoDefaultTargetId)
  const target = demoTargets.find((item) => item.id === targetId) ?? demoTargets[0]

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
        // 骨架与文字行高一致（heading 22 / caption 16），解析完成时弹层高度不跳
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
          <p className="line-clamp-2 text-heading text-ink">{place.name}</p>
          <p className="line-clamp-2 text-caption text-ink-3">{place.address}</p>
        </div>
      )}

      <motion.div
        whileTap={resolving ? undefined : { scale: 0.97 }}
        transition={spring.snappy}
        className={cn(
          // 整体是品牌底：中间的分隔线（30% 白）叠在品牌色上，显出一道浅色细缝
          "mt-3 flex h-10 rounded-full bg-brand shadow-(--shadow-brand)",
          resolving && "pointer-events-none opacity-40 shadow-none",
        )}
      >
        <button
          type="button"
          data-testid="map-click-add"
          disabled={resolving}
          className="flex min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-l-full pr-3 pl-4 text-label font-semibold text-on-brand hover:bg-brand-hover"
        >
          <Plus aria-hidden="true" className="size-3.5 shrink-0" />
          {addLabel(target)}
        </button>
        <span aria-hidden="true" className="w-px shrink-0 bg-on-brand/30" />
        <AddTargetMenu
          targets={demoTargets}
          value={targetId}
          onValueChange={setTargetId}
          align="end"
          trigger={
            <button
              type="button"
              data-testid="map-click-target"
              aria-label={t("a11y.chooseTarget")}
              disabled={resolving}
              className="grid w-10 shrink-0 place-items-center rounded-r-full text-on-brand hover:bg-brand-hover data-popup-open:bg-brand-hover"
            >
              <ChevronDown aria-hidden="true" className="size-4" />
            </button>
          }
        />
      </motion.div>

      {/* 指向点选位置的小三角：旋转的方块，只露出下半部分；黑夜主题带 1px --line 描边 */}
      <span
        aria-hidden="true"
        className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 border-r border-b border-float-line bg-surface"
      />
    </div>
  )
}
