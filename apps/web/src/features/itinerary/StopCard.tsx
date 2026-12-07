import type { DraggableAttributes, DraggableSyntheticListeners } from "@dnd-kit/core"
import { useDraggable } from "@dnd-kit/core"
import { LIMITS, type TravelMode } from "@route-atlas/core"
import {
  ArrowRightLeft,
  Copy,
  Ellipsis,
  GripVertical,
  Lock,
  PencilLine,
  StickyNote,
  Trash2,
} from "lucide-react"
import { memo, type Ref, useEffect, useId, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Avatar } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { IconButton } from "@/components/ui/icon-button"
import { SlidingNumber } from "@/components/ui/sliding-number"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { notify } from "@/components/ui/toaster"
import { NavButton } from "@/features/nav/NavButton"
import { cn } from "@/lib/utils"
import { Collapse } from "./Collapse"
import { DragPlaceholder } from "./DragVisuals"
import { InlineTextInput } from "./InlineEdit"
import { DotLine, leadClasses } from "./layout"
import { cssSpring } from "./springCss"
import type { ItineraryHandlers, MoveTarget, PeerInfo, StopCardData } from "./types"

/** 超过这个字数才显示"12 / 500"计数（DESIGN.md §4.4） */
const NOTE_COUNTER_FROM = 400
/** 停止输入多久后保存（ms） */
const NOTE_SAVE_DELAY = 600

export interface StopCardProps {
  stop: StopCardData
  mode?: TravelMode
  /** 序号（从 1 开始）；待安排里的地方不传 */
  index?: number
  /** 每日色号 0–7；不传时沿用外层 data-day 作用域（DaySection 已提供） */
  color?: number
  /** 在待安排里：序号换成 10px 空心圆，选中底色用 --brand-tint，没有固定起终点 */
  pool?: boolean
  /** 所在分组：某一天的 id 或 POOL（data-day-id） */
  groupId?: string
  selected?: boolean
  expanded?: boolean
  /** 被他人选中：1.5px 协作者色描边 + 右上角 16px 头像 */
  peer?: PeerInfo | null
  /** 被他人拖拽中：透明度 0.5 */
  draggingBy?: PeerInfo | null
  /** 只读角色：不显示手柄、更多菜单，备注不可编辑 */
  readOnly?: boolean
  /** Order preview freezes structural edits, but notes and navigation stay available. */
  structureLocked?: boolean
  /** 被拿起的样子（放大 1.02、--shadow-drag、--surface 底、旋转 1°）：拖拽浮层与 /dev/kit 用 */
  lifted?: boolean
  /** 正被拖动：原位只剩同高的虚线占位框（内容隐藏但留在原处，键盘焦点不丢） */
  placeholder?: boolean
  /** 这一天的第一张 / 最后一张：展开后显示"固定为起点 / 终点"开关 */
  first?: boolean
  last?: boolean
  lockStart?: boolean
  lockEnd?: boolean
  /** 下方还有路段连接：展开区里把点线继续画到卡片底部 */
  connectBelow?: boolean
  /** "移到…"子菜单的目标（各天 + 待安排）；所在分组那一项禁用 */
  moveTargets?: MoveTarget[]
  handlers?: ItineraryHandlers
  onGo?: () => void
  onChooseApp?: () => void
  /** 拖拽接线（DraggableStopCard 提供）：卡片根元素、手柄、手柄上的无障碍属性与事件 */
  nodeRef?: Ref<HTMLDivElement>
  handleRef?: Ref<HTMLButtonElement>
  handleAttributes?: DraggableAttributes
  handleListeners?: DraggableSyntheticListeners
  className?: string
}

/** 拿起 / 放下时卡片自身的旋转、缩放、阴影过渡（spring.snappy） */
const LIFT_TRANSITION = {
  transitionDuration: `${cssSpring.snappy.duration}ms`,
  transitionTimingFunction: cssSpring.snappy.easing,
}

/**
 * 站点卡片（DESIGN.md §4.4）。收起态高 56px；点主体切换展开态（地址、备注、固定起终点）。
 * 根元素带 group/stop：手柄、更多菜单、导航按钮的下拉箭头都靠卡片的悬停 / 焦点显示。
 * memo：快照里没变的地方对象保持同一个引用，拖拽和选中变化时只有相关的卡片重渲染。
 */
export const StopCard = memo(function StopCard({
  stop,
  mode,
  index,
  color,
  pool = false,
  groupId,
  selected = false,
  expanded = false,
  peer,
  draggingBy,
  readOnly = false,
  structureLocked = false,
  lifted = false,
  placeholder = false,
  first = false,
  last = false,
  lockStart = false,
  lockEnd = false,
  connectBelow = false,
  moveTargets,
  handlers,
  onGo,
  onChooseApp,
  nodeRef,
  handleRef,
  handleAttributes,
  handleListeners,
  className,
}: StopCardProps) {
  const { t } = useTranslation()
  const [renaming, setRenaming] = useState(false)
  const bodyRef = useRef<HTMLButtonElement>(null)
  const hasHandle = !readOnly
  const lead = leadClasses(hasHandle)
  const lockable = !pool && !readOnly && groupId !== undefined
  const locked = pool ? null : first && lockStart ? "start" : last && lockEnd ? "end" : null
  const hasNote = Boolean(stop.note?.trim())
  const group = groupId ?? ""

  const finishRename = (name: string | null) => {
    setRenaming(false)
    const next = name?.trim()
    if (next && next !== stop.name) handlers?.renameStop?.(stop.id, next)
    // 回车 / Esc 结束时焦点无处可去：放回卡片主体（失焦保存时焦点已经去了别处，不抢）
    requestAnimationFrame(() => {
      if (!document.activeElement || document.activeElement === document.body) {
        bodyRef.current?.focus({ preventScroll: true })
      }
    })
  }

  return (
    <div
      ref={nodeRef}
      // 拿起的样子（拖拽浮层）不是列表里的卡片：不带列表的标识，避免同一个地方在页面上出现两次
      data-testid={lifted ? "stop-card-overlay" : "stop-card"}
      data-stop-id={lifted ? undefined : stop.id}
      data-day-id={lifted ? undefined : groupId}
      data-dnd-stop={lifted ? undefined : stop.id}
      data-flip={lifted ? undefined : `stop:${stop.id}`}
      data-day={pool ? undefined : color}
      data-peer={peer?.color}
      data-selected={selected || undefined}
      data-expanded={expanded || undefined}
      data-lifted={lifted || undefined}
      data-dragging={placeholder || undefined}
      data-peer-dragging={Boolean(draggingBy) || undefined}
      style={lifted ? LIFT_TRANSITION : undefined}
      className={cn(
        "group/stop relative rounded-md",
        lifted
          ? [
              "rotate-1 scale-[1.02] bg-surface shadow-(--shadow-drag) motion-reduce:rotate-0 motion-reduce:scale-100",
              "transition-[rotate,scale,box-shadow] motion-reduce:transition-none",
              "starting:rotate-0 starting:scale-100 starting:shadow-none",
              "group-data-[dropping]/drag-overlay:rotate-0 group-data-[dropping]/drag-overlay:scale-100 group-data-[dropping]/drag-overlay:shadow-none",
            ]
          : [
              "transition-colors duration-120 ease-ra",
              placeholder
                ? "pointer-events-none"
                : selected
                  ? pool
                    ? "bg-brand-tint"
                    : "bg-day-tint"
                  : "hover:bg-surface-2",
            ],
        peer && !placeholder && "inset-ring-[1.5px] inset-ring-peer",
        draggingBy && !placeholder && "opacity-50",
        className,
      )}
    >
      <div className={cn(placeholder && "opacity-0")}>
        <div className="relative flex h-14 items-center pr-2 pl-3">
          {hasHandle && (
            <button
              type="button"
              ref={handleRef}
              {...handleAttributes}
              {...handleListeners}
              aria-label={t("a11y.dragHandle", { name: stop.name })}
              data-testid="stop-card-handle"
              disabled={structureLocked}
              className={cn(
                "relative z-1 mr-2 grid h-8 w-4 shrink-0 cursor-grab touch-none place-items-center rounded-sm text-ink-3",
                "before:absolute before:inset-y-0 before:-inset-x-2",
                "opacity-0 transition-opacity duration-120 ease-ra group-hover/stop:opacity-100 group-focus-within/stop:opacity-100",
                "max-md:sr-only max-md:focus:not-sr-only max-md:focus:absolute max-md:focus:left-0 max-md:focus:top-1 max-md:focus:size-11 max-md:focus:bg-surface",
                (lifted || placeholder) && "cursor-grabbing opacity-100",
              )}
            >
              <GripVertical aria-hidden="true" className="size-4" />
            </button>
          )}
          <StopIndexBadge n={index} pool={pool} selected={selected && !lifted} locked={locked} />
          <div className="ml-3 flex min-w-0 flex-1 items-center gap-1.5">
            {renaming && !readOnly ? (
              <InlineTextInput
                initial={stop.name}
                maxLength={LIMITS.stopNameMax}
                ariaLabel={t("itinerary.placeNameLabel")}
                testId="stop-name-input"
                onCommit={finishRename}
                onCancel={() => finishRename(null)}
                className="relative z-1 -ml-2.5"
              />
            ) : (
              <>
                {/* 主体按钮的 ::after 铺满整行：点卡片空白处、序号、名称都等于点它 */}
                <button
                  ref={bodyRef}
                  type="button"
                  data-testid="stop-card-body"
                  aria-expanded={expanded}
                  onClick={() => handlers?.activateStop?.(stop.id, group)}
                  onTouchStart={(event) => {
                    if (!structureLocked && !readOnly) handleListeners?.onTouchStart?.(event)
                  }}
                  onContextMenu={(event) => {
                    if (
                      handleListeners &&
                      !readOnly &&
                      window.matchMedia("(pointer: coarse)").matches
                    )
                      event.preventDefault()
                  }}
                  className="ellipsis touch-manipulation select-none rounded-sm text-left text-heading text-ink after:absolute after:inset-0 after:rounded-md [-webkit-touch-callout:none]"
                >
                  {stop.name}
                </button>
                {hasNote && (
                  <>
                    <StickyNote aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
                    <span className="sr-only">{t("a11y.hasNote")}</span>
                  </>
                )}
              </>
            )}
          </div>
          <div className="relative z-1 ml-2 flex shrink-0 items-center gap-0.5">
            <NavButton
              placeName={stop.name}
              destination={
                !lifted && stop.lat !== undefined && stop.lng !== undefined
                  ? { lat: stop.lat, lng: stop.lng }
                  : undefined
              }
              mode={mode}
              active={selected}
              showChooserCaret
              onGo={onGo}
              onChooseApp={onChooseApp}
            />
            {!readOnly && (
              <StopMenu
                visible={selected || lifted}
                structureLocked={structureLocked}
                moveTargets={moveTargets}
                currentTargetId={groupId}
                onMoveTo={(targetId) => handlers?.moveStopTo?.(stop.id, targetId)}
                onRename={() => setRenaming(true)}
                onDelete={() => handlers?.removeStop?.(stop.id)}
              />
            )}
          </div>
        </div>

        <Collapse open={expanded && !placeholder && !lifted}>
          <div className={cn("relative pr-3 pb-3", lead.text)}>
            {connectBelow && <DotLine className={cn(lead.line, "-top-2 bottom-0")} />}
            <AddressButton address={stop.address} />
            {readOnly ? (
              hasNote && (
                <p className="mt-2 whitespace-pre-wrap break-words rounded-sm border border-line bg-surface px-2.5 py-2 text-body text-ink">
                  {stop.note}
                </p>
              )
            ) : (
              <NoteField
                stopId={stop.id}
                value={stop.note ?? ""}
                onCommit={handlers?.setStopNote}
              />
            )}
            {lockable && (first || last) && (
              <div className="mt-2 flex flex-col">
                {first && (
                  <LockRow
                    label={t("itinerary.keepStart")}
                    checked={lockStart}
                    disabled={structureLocked}
                    onCheckedChange={(value) => handlers?.setDayLock?.(group, "start", value)}
                    testId="stop-card-lock-start"
                  />
                )}
                {last && (
                  <LockRow
                    label={t("itinerary.keepEnd")}
                    checked={lockEnd}
                    disabled={structureLocked}
                    onCheckedChange={(value) => handlers?.setDayLock?.(group, "end", value)}
                    testId="stop-card-lock-end"
                  />
                )}
              </div>
            )}
          </div>
        </Collapse>
      </div>

      {placeholder && <DragPlaceholder className="absolute inset-0 h-auto" />}

      {peer && !placeholder && (
        <span data-testid="stop-card-peer" className="absolute -top-1.5 right-3.5 z-1 flex">
          <Avatar name={peer.name} color={peer.color} size="xs" title={peer.name} />
          <span className="sr-only">{t("a11y.selectedBy", { name: peer.name })}</span>
        </span>
      )}
      {draggingBy && (
        <span className="sr-only">{t("a11y.draggedBy", { name: draggingBy.name })}</span>
      )}
    </div>
  )
})

/**
 * 可拖动的卡片（行程列表里用）：用 dnd-kit 的 useDraggable 接上手柄（指针拖动 + 键盘），
 * 被拖动时卡片原位变成虚线占位框，拿起的样子由列表的 DragOverlay 显示。
 * 必须放在 DndContext 里（ItineraryList 提供）。
 */
export const DraggableStopCard = memo(function DraggableStopCard(props: StopCardProps) {
  const { t } = useTranslation()
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, isDragging } = useDraggable({
    id: props.stop.id,
    data: { groupId: props.groupId },
    disabled: props.readOnly || props.structureLocked,
    attributes: { roleDescription: t("a11y.dragRole") },
  })
  return (
    <StopCard
      {...props}
      placeholder={isDragging}
      nodeRef={setNodeRef}
      handleRef={setActivatorNodeRef}
      handleAttributes={attributes}
      handleListeners={listeners}
    />
  )
})

/**
 * 序号徽标：26×26 圆形，该天填充色底，数字 --day-N-on，13px / 700；选中时外圈 3px 填充色 30% 光环。
 * 数字变化时上下滚动（SlidingNumber）。待安排：10px 空心圆（2px --ink-3 描边）。
 * 固定起点 / 终点时右下角叠 12px 锁形角标。
 */
export function StopIndexBadge({
  n,
  pool = false,
  selected = false,
  locked = null,
  className,
}: {
  n?: number
  pool?: boolean
  selected?: boolean
  locked?: "start" | "end" | null
  className?: string
}) {
  const { t } = useTranslation()
  if (pool) {
    return (
      <span
        aria-hidden="true"
        data-testid="stop-index-badge"
        className={cn("grid size-6.5 shrink-0 place-items-center", className)}
      >
        <span className="size-2.5 rounded-full border-2 border-ink-3" />
      </span>
    )
  }
  return (
    <span
      data-testid="stop-index-badge"
      className={cn(
        "relative grid size-6.5 shrink-0 place-items-center rounded-full bg-day font-bold text-day-on text-label",
        "transition-shadow duration-200 ease-ra",
        selected && "ring-3 ring-day/30",
        className,
      )}
    >
      {n !== undefined && <SlidingNumber value={n} />}
      {locked && (
        <span
          data-testid="stop-lock-badge"
          className="absolute -right-1 -bottom-1 grid size-3 place-items-center rounded-full bg-surface text-ink"
        >
          <Lock aria-hidden="true" className="size-2" strokeWidth={3} />
          <span className="sr-only">
            {locked === "start" ? t("a11y.lockedStart") : t("a11y.lockedEnd")}
          </span>
        </span>
      )}
    </span>
  )
}

function StopMenu({
  visible,
  structureLocked,
  moveTargets,
  currentTargetId,
  onMoveTo,
  onRename,
  onDelete,
}: {
  visible: boolean
  structureLocked: boolean
  moveTargets?: MoveTarget[]
  currentTargetId?: string
  onMoveTo: (targetId: string) => void
  onRename: () => void
  onDelete: () => void
}) {
  const { t } = useTranslation()
  // 选了"重命名"：菜单关闭后焦点留给原地出现的输入框，不还给触发按钮
  const keepFocus = useRef(false)
  return (
    <DropdownMenu
      onOpenChange={(open) => {
        if (open) keepFocus.current = false
      }}
    >
      <DropdownMenuTrigger
        render={
          <IconButton
            label={t("a11y.moreActions")}
            size="sm"
            data-testid="stop-card-more"
            className={cn(
              // 桌面：只在悬停、键盘焦点在卡片内、选中或菜单打开时显示；手机常驻（点击区由 IconButton 补到 44px）
              "transition-[background-color,color,opacity] data-popup-open:opacity-100",
              !visible &&
                "md:opacity-0 md:group-hover/stop:opacity-100 md:group-focus-within/stop:opacity-100",
            )}
          >
            <Ellipsis />
          </IconButton>
        }
      />
      <DropdownMenuContent align="end" finalFocus={() => !keepFocus.current}>
        {moveTargets && moveTargets.length > 0 && (
          <DropdownMenuSub>
            <DropdownMenuSubTrigger data-testid="stop-menu-move" icon={<ArrowRightLeft />}>
              {t("itinerary.stopMenu.moveTo")}
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {moveTargets.map((target) => (
                <DropdownMenuItem
                  key={target.id}
                  data-testid={`stop-menu-move-${target.id}`}
                  icon={<TargetDot color={target.color} />}
                  disabled={structureLocked || target.id === currentTargetId || target.disabled}
                  onClick={() => onMoveTo(target.id)}
                >
                  {target.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        )}
        <DropdownMenuItem
          data-testid="stop-menu-rename"
          icon={<PencilLine />}
          onClick={() => {
            keepFocus.current = true
            onRename()
          }}
        >
          {t("itinerary.stopMenu.rename")}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          data-testid="stop-menu-delete"
          disabled={structureLocked}
          icon={<Trash2 />}
          variant="danger"
          onClick={onDelete}
        >
          {t("itinerary.stopMenu.delete")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** "移到…"子菜单每一项前的色点：某一天用它的填充色；待安排用空心圆 */
function TargetDot({ color }: { color: number | null }) {
  if (color === null) {
    return <span aria-hidden="true" className="size-2.5 rounded-full border-2 border-ink-3" />
  }
  return <span aria-hidden="true" data-day={color} className="size-2.5 rounded-full bg-day" />
}

/** 地址一行（caption、--ink-2），点击复制 */
function AddressButton({ address }: { address: string }) {
  const { t } = useTranslation()
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address)
      notify.success(t("itinerary.addressCopied"))
    } catch {
      notify.message(t("errors.INTERNAL"))
    }
  }
  return (
    <button
      type="button"
      data-testid="stop-card-address"
      aria-label={t("itinerary.copyAddress", { address })}
      onClick={copy}
      className="group/address flex max-w-full items-center gap-1 rounded-sm text-left text-caption text-ink-2 transition-colors duration-120 ease-ra hover:text-ink max-md:min-h-11"
    >
      <span className="ellipsis">{address}</span>
      <Copy
        aria-hidden="true"
        className="size-3 shrink-0 opacity-0 transition-opacity duration-120 ease-ra group-hover/address:opacity-100 group-focus-visible/address:opacity-100"
      />
    </button>
  )
}

/**
 * 备注输入框（DESIGN.md §4.4）：--surface 底、1px --line、圆角 --r-sm、内边距 8 10、body 字号，
 * 自动增高到 6 行后滚动，聚焦时描边 --brand。停止输入 600ms 后、以及失焦时保存；超过 400 字时右下角显示字数。
 * 文档里的备注被别处改了（撤销 / 重做，M5 起还有协作者）而这里没有未保存的输入时，跟着更新。
 */
function NoteField({
  stopId,
  value,
  onCommit,
}: {
  stopId: string
  value: string
  onCommit?: (stopId: string, note: string) => void
}) {
  const { t } = useTranslation()
  const [note, setNote] = useState(value)
  /** 最近一次与文档一致的值（保存过的，或从文档同步来的） */
  const synced = useRef(value)

  // 文档里的值变了：本地没有未保存的修改时采用它
  useEffect(() => {
    const previous = synced.current
    if (value === previous) return
    synced.current = value
    setNote((current) => (current === previous ? value : current))
  }, [value])

  useEffect(() => {
    if (note === synced.current) return
    const timer = window.setTimeout(() => {
      synced.current = note
      onCommit?.(stopId, note)
    }, NOTE_SAVE_DELAY)
    return () => window.clearTimeout(timer)
  }, [note, onCommit, stopId])

  const commitNow = () => {
    if (note === synced.current) return
    synced.current = note
    onCommit?.(stopId, note)
  }

  return (
    <div className="mt-2">
      <Textarea
        data-testid="stop-card-note"
        value={note}
        onChange={(event) => setNote(event.target.value)}
        onBlur={commitNow}
        maxLength={LIMITS.noteMax}
        maxRows={6}
        placeholder={t("itinerary.notePlaceholder")}
        aria-label={t("itinerary.noteLabel")}
      />
      {note.length > NOTE_COUNTER_FROM && (
        <p data-testid="stop-card-note-count" className="mt-1 text-right text-caption text-ink-3">
          {t("itinerary.noteCount", { count: note.length, max: LIMITS.noteMax })}
        </p>
      )}
    </div>
  )
}

/** "固定为起点 / 终点"：label 字号 + 锁形图标 + 开关（打开时 --brand） */
function LockRow({
  label,
  checked,
  disabled,
  onCheckedChange,
  testId,
}: {
  label: string
  checked: boolean
  disabled?: boolean
  onCheckedChange?: (value: boolean) => void
  testId: string
}) {
  const labelId = useId()
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: Base UI 的 Switch 渲染 span[role=switch] + 隐藏的 input，包在 label 里点文字即可切换
    <label
      data-testid={testId}
      className="flex h-8 cursor-pointer items-center gap-2 text-ink-2 text-label max-md:h-11"
    >
      <Lock aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
      <span id={labelId} className="flex-1">
        {label}
      </span>
      <Switch
        disabled={disabled}
        checked={checked}
        onCheckedChange={onCheckedChange}
        aria-labelledby={labelId}
      />
    </label>
  )
}
