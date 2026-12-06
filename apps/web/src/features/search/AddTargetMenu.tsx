import { Fragment, type ReactElement } from "react"
import { useTranslation } from "react-i18next"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

/** 新地方的去处：某一天，或"待安排"。默认是"活动的天"（PLAN.md §10.2）。 */
export type AddTarget =
  | {
      kind: "day"
      id: string
      /** 第几天（1 起） */
      n: number
      /** 每日色号 0–7 */
      color: number
      title?: string
    }
  | { kind: "pool"; id: string }

/** 目标的显示名："Day 2" / "待安排"。 */
export function useTargetLabel() {
  const { t } = useTranslation()
  return (target: AddTarget) =>
    target.kind === "pool" ? t("itinerary.pool") : t("common.dayN", { n: target.n })
}

/** 添加按钮的文字："添加到 Day 2" / "放入待安排"。 */
export function useAddLabel() {
  const { t } = useTranslation()
  const label = useTargetLabel()
  return (target: AddTarget) =>
    target.kind === "pool" ? t("search.addToPool") : t("search.addTo", { day: label(target) })
}

/** 目标前的色点：天是该天填充色的实心点；待安排是空心圆（与 StopCard 里待安排的地方一致）。 */
export function TargetDot({ target, className }: { target: AddTarget; className?: string }) {
  if (target.kind === "pool") {
    return (
      <span
        aria-hidden="true"
        className={cn("size-2.5 shrink-0 rounded-full border-2 border-ink-3", className)}
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      data-day={target.color}
      className={cn("size-2 shrink-0 rounded-full bg-day", className)}
    />
  )
}

export interface AddTargetMenuProps {
  targets: AddTarget[]
  value: string
  onValueChange: (id: string) => void
  /** 触发按钮（Base UI 的 render 写法：元素会被注入打开菜单所需的属性） */
  trigger: ReactElement
  align?: "start" | "center" | "end"
}

/** 选择添加目标的下拉菜单：各天（带色点）+ 待安排。搜索面板底部与地图点选弹层共用。 */
export function AddTargetMenu({
  targets,
  value,
  onValueChange,
  trigger,
  align = "start",
}: AddTargetMenuProps) {
  const label = useTargetLabel()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={trigger} />
      <DropdownMenuContent align={align} className="min-w-48">
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(next: unknown) => {
            if (typeof next === "string") onValueChange(next)
          }}
        >
          {targets.map((target, index) => (
            <Fragment key={target.id}>
              {target.kind === "pool" && index > 0 && <DropdownMenuSeparator />}
              <DropdownMenuRadioItem
                data-testid={`add-target-${target.id}`}
                value={target.id}
                closeOnClick
                icon={<TargetDot target={target} />}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="shrink-0">{label(target)}</span>
                  {target.kind === "day" && target.title && (
                    <span className="ellipsis text-ink-3">{target.title}</span>
                  )}
                </span>
              </DropdownMenuRadioItem>
            </Fragment>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
