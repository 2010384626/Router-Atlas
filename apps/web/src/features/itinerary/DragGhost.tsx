import { useDraggable } from "@dnd-kit/core"
import type { Stop } from "@route-atlas/core"

/**
 * 放进折叠的天（或待安排）之后，地方的卡片不再渲染；dnd-kit 的放下动画却要量"被拖动节点"的位置。
 * 动画期间在标题行下面留一个看不见、零高度的节点顶替它，浮层就朝标题行缩进去；动画结束后由列表移除。
 */
export function DragGhost({ stop }: { stop: Pick<Stop, "id"> }) {
  const { setNodeRef } = useDraggable({ id: stop.id, data: { ghost: true } })
  return (
    <div
      ref={setNodeRef}
      aria-hidden="true"
      data-ghost="true"
      data-testid="stop-card-ghost"
      className="pointer-events-none h-0 overflow-hidden"
    />
  )
}
