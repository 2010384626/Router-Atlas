import { LIMITS, POOL, type TripSnapshot } from "@route-atlas/core"

/**
 * 拖拽的几何与落点计算（不依赖 React）。
 *
 * 思路：拖拽期间列表的"基准布局"不变——被拖的卡片原位留着同高的虚线框，其他卡片让位只用 transform
 * （不改布局）。落点永远对着基准布局计算（offsetTop 不受 transform 影响），所以让位的动画不会反过来
 * 改变落点，不会来回跳；跨天移动时上面的分区也不会因为少了一张卡片而整体上移，指针下面的东西是稳定的。
 */

/** 收起态卡片高度（StopCard 的 h-14）与路段连接高度（LegConnector 的 h-6） */
export const CARD_H = 56
export const CONNECTOR_H = 24
/** 指针在列表可见区域上下多远之内仍算"在面板里"（面板顶栏、底栏的高度）；再远就是拖出了面板 */
const EDGE_SLOP = 56

/** 落点：某一天（或 POOL）里的位置，不计被拖动的地方本身（与 TripActions.moveStop 的 index 相同） */
export interface DragTarget {
  groupId: string
  index: number
}

/** 一次落点计算的结果 */
export interface Resolution {
  target: DragTarget | null
  /** 指针下是一天已经放满（40 个）的分组：不能放 */
  blocked: string | null
  /** 需要高亮的放置区：折叠的分组的标题行，或空分组的虚线框 */
  hover: { groupId: string; kind: "header" | "empty" } | null
}

export const NO_RESOLUTION: Resolution = { target: null, blocked: null, hover: null }

interface Span {
  top: number
  bottom: number
}

interface GroupGeom extends Span {
  id: string
  header: Span
  /** 渲染出来的卡片（按顺序，含原位的虚线框） */
  items: (Span & { id: string })[]
  /** 空分组的虚线框 */
  empty: Span | null
}

export interface Geometry {
  groups: GroupGeom[]
  /** 列表里所有参与让位 / 归位动画的元素（[data-flip]），按文档顺序 */
  flip: HTMLElement[]
  flipIndex: Map<string, number>
}

/** 元素相对列表根元素（position: relative）的布局位置；offsetTop 不受 transform 影响 */
function relTop(el: HTMLElement, root: HTMLElement): number {
  let y = 0
  let node: HTMLElement | null = el
  while (node && node !== root) {
    y += node.offsetTop
    const parent: Element | null = node.offsetParent
    if (parent === root || !(parent instanceof HTMLElement) || !root.contains(parent)) break
    node = parent
  }
  return y
}

function span(el: HTMLElement, root: HTMLElement): Span {
  const top = relTop(el, root)
  return { top, bottom: top + el.offsetHeight }
}

/** 量出基准布局：各分组的标题行与卡片，以及所有动画元素 */
export function measureGeometry(root: HTMLElement): Geometry {
  const groups: GroupGeom[] = []
  for (const section of root.querySelectorAll<HTMLElement>("[data-dnd-group]")) {
    const id = section.dataset.dndGroup
    if (!id) continue
    const box = span(section, root)
    const header = section.querySelector<HTMLElement>("[data-dnd-header]")
    const empty = section.querySelector<HTMLElement>("[data-dnd-empty]")
    const items: GroupGeom["items"] = []
    for (const card of section.querySelectorAll<HTMLElement>("[data-dnd-stop]")) {
      const stopId = card.dataset.dndStop
      if (stopId) items.push({ id: stopId, ...span(card, root) })
    }
    groups.push({
      id,
      ...box,
      header: header ? span(header, root) : { top: box.top, bottom: box.top },
      items,
      empty: empty ? span(empty, root) : null,
    })
  }
  const flip = [...root.querySelectorAll<HTMLElement>("[data-flip]")]
  const flipIndex = new Map<string, number>()
  flip.forEach((el, i) => {
    const key = el.dataset.flip
    if (key) flipIndex.set(key, i)
  })
  return { groups, flip, flipIndex }
}

/** 拖拽时用到的行程数据（拖拽开始时从快照取，折叠状态读最新的） */
export interface DragModel {
  stopId: string
  origin: DragTarget
  /** 分组顺序：各天，最后是 POOL */
  order: string[]
  /** 各分组里除了被拖动的地方之外的数量 */
  counts: Map<string, number>
  isCollapsed: (groupId: string) => boolean
}

export function createDragModel(
  snapshot: TripSnapshot,
  stopId: string,
  isCollapsed: (groupId: string) => boolean,
): DragModel | null {
  let origin: DragTarget | null = null
  const counts = new Map<string, number>()
  const order: string[] = []
  const visit = (groupId: string, ids: readonly { id: string }[]) => {
    order.push(groupId)
    const index = ids.findIndex((s) => s.id === stopId)
    if (index >= 0) origin = { groupId, index }
    counts.set(groupId, ids.length - (index >= 0 ? 1 : 0))
  }
  for (const day of snapshot.days) visit(day.id, day.stops)
  visit(POOL, snapshot.pool)
  return origin ? { stopId, origin, order, counts, isCollapsed } : null
}

export function sameTarget(a: DragTarget | null, b: DragTarget | null) {
  return a === b || (a !== null && b !== null && a.groupId === b.groupId && a.index === b.index)
}

export function sameResolution(a: Resolution, b: Resolution) {
  return (
    sameTarget(a.target, b.target) &&
    a.blocked === b.blocked &&
    a.hover?.groupId === b.hover?.groupId &&
    a.hover?.kind === b.hover?.kind
  )
}

/** 一天已经放满，不能再放进来（来源的那一天除外） */
function isFull(model: DragModel, groupId: string) {
  return (
    groupId !== POOL &&
    groupId !== model.origin.groupId &&
    (model.counts.get(groupId) ?? 0) >= LIMITS.stopsPerDayMax
  )
}

/** 给定分组与落点，补上高亮信息（折叠的标题行 / 空分组的虚线框） */
export function resolutionFor(model: DragModel, target: DragTarget): Resolution {
  const { groupId } = target
  if (isFull(model, groupId)) return { target: null, blocked: groupId, hover: null }
  if (model.isCollapsed(groupId)) {
    return { target, blocked: null, hover: { groupId, kind: "header" } }
  }
  const empty = (model.counts.get(groupId) ?? 0) === 0 && !sameTarget(target, model.origin)
  return { target, blocked: null, hover: empty ? { groupId, kind: "empty" } : null }
}

/** 拖到某个分组上时，它接受的落点（折叠时只能放到末尾） */
function entryTarget(model: DragModel, groupId: string, at: "start" | "end"): DragTarget {
  const count = model.counts.get(groupId) ?? 0
  if (model.isCollapsed(groupId)) return { groupId, index: count }
  return { groupId, index: at === "start" ? 0 : count }
}

/**
 * 指针落点（视口坐标）。规则：
 * - 指针在列表左右之外、或在可见区域上下超出面板顶栏 / 底栏的高度：拖出了面板，没有落点（放开即取消）；
 * - 在面板顶栏 / 底栏上：按列表可见区域的边缘算（同时会触发自动滚动）；
 * - 折叠的分组：放到末尾，标题行高亮；空分组：放到第一个，虚线框高亮；
 * - 展开的分组：标题行对应第一个位置；否则找最近的卡片，指针在它中线以上放到它前面，以下放到它后面。
 */
export function resolvePointer(
  model: DragModel,
  geometry: Geometry,
  pointer: { x: number; y: number },
  rootRect: DOMRect,
  visible: Span,
): Resolution {
  if (pointer.x < rootRect.left || pointer.x > rootRect.right) return NO_RESOLUTION
  if (pointer.y < visible.top - EDGE_SLOP || pointer.y > visible.bottom + EDGE_SLOP) {
    return NO_RESOLUTION
  }
  const y = Math.min(Math.max(pointer.y, visible.top), visible.bottom) - rootRect.top

  let group: GroupGeom | undefined
  let best = Number.POSITIVE_INFINITY
  for (const g of geometry.groups) {
    const distance = y < g.top ? g.top - y : y > g.bottom ? y - g.bottom : 0
    if (distance < best) {
      best = distance
      group = g
    }
    if (distance === 0) break
  }
  if (!group || !model.order.includes(group.id)) return NO_RESOLUTION

  const groupId = group.id
  const count = model.counts.get(groupId) ?? 0
  if (model.isCollapsed(groupId) || count === 0 || y <= group.header.bottom) {
    return resolutionFor(model, entryTarget(model, groupId, "start"))
  }

  // 最近的卡片（在卡片上距离为 0；在路段连接、底栏上取更近的那张）
  let nearest: GroupGeom["items"][number] | undefined
  let nearestDistance = Number.POSITIVE_INFINITY
  for (const item of group.items) {
    const distance = y < item.top ? item.top - y : y > item.bottom ? y - item.bottom : 0
    if (distance < nearestDistance) {
      nearestDistance = distance
      nearest = item
    }
    if (distance === 0) break
  }
  if (!nearest) return resolutionFor(model, entryTarget(model, groupId, "end"))
  if (nearest.id === model.stopId) return resolutionFor(model, model.origin)

  const position = group.items.filter((item) => item.id !== model.stopId).indexOf(nearest)
  const below = y >= (nearest.top + nearest.bottom) / 2
  return resolutionFor(model, { groupId, index: position + (below ? 1 : 0) })
}

/**
 * 键盘的下一个落点：上下方向键在各分组的位置之间一格一格走，走到分组边界就进入相邻的分组；
 * 折叠的分组只有一个位置（末尾），放满的天跳过。到头了返回 null。
 */
export function keyboardTarget(
  model: DragModel,
  from: DragTarget,
  step: 1 | -1,
): Resolution | null {
  const { groupId, index } = from
  if (!model.isCollapsed(groupId)) {
    const next = index + step
    if (next >= 0 && next <= (model.counts.get(groupId) ?? 0)) {
      return resolutionFor(model, { groupId, index: next })
    }
  }
  let i = model.order.indexOf(groupId) + step
  while (i >= 0 && i < model.order.length) {
    const candidate = model.order[i] as string
    if (!isFull(model, candidate)) {
      return resolutionFor(model, entryTarget(model, candidate, step === 1 ? "start" : "end"))
    }
    i += step
  }
  return null
}

/** 让位：从文档顺序里第 anchor 个动画元素起整体下移 shift，空出的位置里，卡片顶边在 slotTop */
export interface Gap {
  anchor: number
  shift: number
  slotTop: number
}

/**
 * 某个落点需要的让位。落点就是原位、在折叠或空的分组里时不让位（分别由虚线框、标题行、空分组的虚线框表示）。
 * 天里卡片之间有 24px 的路段连接：让出"卡片 + 连接"的高度，新卡片紧贴在原有连接的下方；
 * 放到一天末尾时连接在新卡片上方，空位从底栏开始。待安排没有连接，只让出卡片高度。
 */
export function gapFor(
  model: DragModel,
  geometry: Geometry,
  target: DragTarget | null,
): Gap | null {
  if (!target || sameTarget(target, model.origin) || model.isCollapsed(target.groupId)) return null
  if ((model.counts.get(target.groupId) ?? 0) === 0) return null
  const group = geometry.groups.find((g) => g.id === target.groupId)
  if (!group || group.items.length === 0) return null
  const connectors = target.groupId !== POOL
  const shift = CARD_H + (connectors ? CONNECTOR_H : 0)
  // 来源分组里，原位的虚线框也占一个位置
  const fromOrigin = target.groupId === model.origin.groupId
  const visualIndex =
    fromOrigin && target.index >= model.origin.index ? target.index + 1 : target.index
  const item = group.items[visualIndex]
  if (item) {
    const anchor = geometry.flipIndex.get(`stop:${item.id}`)
    return anchor === undefined ? null : { anchor, shift, slotTop: item.top }
  }
  const last = group.items[group.items.length - 1]
  if (!last) return null
  const lastIndex = geometry.flipIndex.get(`stop:${last.id}`)
  if (lastIndex === undefined) return null
  return {
    anchor: lastIndex + 1,
    shift,
    slotTop: last.bottom + (connectors ? CONNECTOR_H : 0),
  }
}

/**
 * 键盘拖动时浮层应该停的位置（相对列表的 top）：空位、原位的虚线框、折叠分组的标题行，或空分组的虚线框。
 */
export function restingTop(
  model: DragModel,
  geometry: Geometry,
  target: DragTarget | null,
  gap: Gap | null,
): number | null {
  if (gap) return gap.slotTop
  if (!target) return null
  const group = geometry.groups.find((g) => g.id === target.groupId)
  if (!group) return null
  if (sameTarget(target, model.origin)) {
    return group.items.find((item) => item.id === model.stopId)?.top ?? null
  }
  if (model.isCollapsed(target.groupId)) return group.header.top
  return group.empty?.top ?? group.header.bottom
}

/** "假如现在放下"的各分组顺序（useTripUi.dragPreview.groups） */
export function previewGroups(
  base: Record<string, string[]>,
  stopId: string,
  target: DragTarget,
): Record<string, string[]> {
  const ids = base[target.groupId]
  if (!ids) return base
  const next = ids.slice()
  next.splice(Math.min(Math.max(target.index, 0), next.length), 0, stopId)
  return { ...base, [target.groupId]: next }
}

/** 各分组里除被拖动的地方之外的顺序 */
export function baseGroups(snapshot: TripSnapshot, stopId: string): Record<string, string[]> {
  const groups: Record<string, string[]> = {}
  for (const day of snapshot.days) {
    groups[day.id] = day.stops.flatMap((s) => (s.id === stopId ? [] : [s.id]))
  }
  groups[POOL] = snapshot.pool.flatMap((s) => (s.id === stopId ? [] : [s.id]))
  return groups
}
