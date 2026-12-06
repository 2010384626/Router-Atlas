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
import { useEffect, useId, useRef, useState } from "react"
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
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { notify } from "@/components/ui/toaster"
import { NavButton } from "@/features/nav/NavButton"
import { cn } from "@/lib/utils"
import { Collapse } from "./Collapse"
import { DotLine, leadClasses } from "./layout"
import type { MoveTarget, PeerInfo, StopView } from "./types"

/** 备注上限（PLAN.md §5.4）。M2 起改用 packages/core/schema.ts 的常量 */
const NOTE_MAX_LENGTH = 500
/** 超过这个字数才显示"12 / 500"计数 */
const NOTE_COUNTER_FROM = 400
/** 停止输入多久后保存（ms） */
const NOTE_SAVE_DELAY = 600

export interface StopCardProps {
  stop: StopView
  /** 序号（从 1 开始）；待安排里的地方不传 */
  index?: number
  /** 每日色号 0–7；不传时沿用外层 data-day 作用域（DaySection 已提供） */
  color?: number
  /** 在待安排里：序号换成 10px 空心圆，选中底色用 --brand-tint，没有固定起终点 */
  pool?: boolean
  selected?: boolean
  expanded?: boolean
  /** 被他人选中：1.5px 协作者色描边 + 右上角 16px 头像 */
  peer?: PeerInfo | null
  /** 被他人拖拽中：透明度 0.5 */
  draggingBy?: PeerInfo | null
  /** 只读角色：不显示手柄、更多菜单，备注不可编辑 */
  readOnly?: boolean
  /** 拖拽中被拿起的样子（放大 1.02、--shadow-drag、--surface 底、旋转 1°）。M1 只在 /dev/kit 展示 */
  lifted?: boolean
  /** 这一天的第一张 / 最后一张：展开后显示"固定为起点 / 终点"开关 */
  first?: boolean
  last?: boolean
  lockStart?: boolean
  lockEnd?: boolean
  onLockStartChange?: (value: boolean) => void
  onLockEndChange?: (value: boolean) => void
  /** 下方还有路段连接：展开区里把点线继续画到卡片底部 */
  connectBelow?: boolean
  /** "移到…"子菜单的目标（各天 + 待安排）；currentTargetId 那一项禁用 */
  moveTargets?: MoveTarget[]
  currentTargetId?: string
  /** 点卡片主体：选中并展开 / 收起 */
  onActivate?: () => void
  /** 备注失焦或停止输入 600ms 后调用 */
  onNoteCommit?: (note: string) => void
  onMoveTo?: (targetId: string) => void
  onRename?: () => void
  onDelete?: () => void
  onGo?: () => void
  onChooseApp?: () => void
  className?: string
}

/**
 * 站点卡片（DESIGN.md §4.4）。收起态高 56px；点主体切换展开态（地址、备注、固定起终点）。
 * 根元素带 group/stop：手柄、更多菜单、导航按钮的下拉箭头都靠卡片的悬停 / 焦点显示。
 */
export function StopCard({
  stop,
  index,
  color,
  pool = false,
  selected = false,
  expanded = false,
  peer,
  draggingBy,
  readOnly = false,
  lifted = false,
  first = false,
  last = false,
  lockStart = false,
  lockEnd = false,
  onLockStartChange,
  onLockEndChange,
  connectBelow = false,
  moveTargets,
  currentTargetId,
  onActivate,
  onNoteCommit,
  onMoveTo,
  onRename,
  onDelete,
  onGo,
  onChooseApp,
  className,
}: StopCardProps) {
  const { t } = useTranslation()
  const hasHandle = !readOnly
  const lead = leadClasses(hasHandle)
  const lockable = !pool && !readOnly
  const locked = pool ? null : first && lockStart ? "start" : last && lockEnd ? "end" : null
  const hasNote = Boolean(stop.note?.trim())

  return (
    <div
      data-testid="stop-card"
      data-stop-id={stop.id}
      data-day={pool ? undefined : color}
      data-peer={peer?.color}
      data-selected={selected || undefined}
      data-expanded={expanded || undefined}
      data-lifted={lifted || undefined}
      className={cn(
        "group/stop relative rounded-md transition-colors duration-120 ease-ra",
        lifted
          ? "rotate-1 scale-[1.02] bg-surface shadow-(--shadow-drag)"
          : selected
            ? pool
              ? "bg-brand-tint"
              : "bg-day-tint"
            : "hover:bg-surface-2",
        peer && "inset-ring-[1.5px] inset-ring-peer",
        draggingBy && "opacity-50",
        className,
      )}
    >
      <div className="relative flex h-14 items-center pr-2 pl-3">
        {hasHandle && (
          <button
            type="button"
            aria-label={t("a11y.dragHandle")}
            data-testid="stop-card-handle"
            className={cn(
              "relative z-1 mr-2 grid h-8 w-4 shrink-0 cursor-grab place-items-center rounded-sm text-ink-3",
              "before:absolute before:inset-y-0 before:-inset-x-2",
              "opacity-0 transition-opacity duration-120 ease-ra group-hover/stop:opacity-100 group-focus-within/stop:opacity-100",
              "max-md:hidden",
              lifted && "cursor-grabbing opacity-100",
            )}
          >
            <GripVertical aria-hidden="true" className="size-4" />
          </button>
        )}
        <StopIndexBadge n={index} pool={pool} selected={selected && !lifted} locked={locked} />
        <div className="ml-3 flex min-w-0 flex-1 items-center gap-1.5">
          {/* 主体按钮的 ::after 铺满整行：点卡片空白处、序号、名称都等于点它 */}
          <button
            type="button"
            data-testid="stop-card-body"
            aria-expanded={expanded}
            onClick={onActivate}
            className="ellipsis rounded-sm text-left text-heading text-ink after:absolute after:inset-0 after:rounded-md"
          >
            {stop.name}
          </button>
          {hasNote && (
            <>
              <StickyNote aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
              <span className="sr-only">{t("a11y.hasNote")}</span>
            </>
          )}
        </div>
        <div className="relative z-1 ml-2 flex shrink-0 items-center gap-0.5">
          <NavButton
            placeName={stop.name}
            active={selected}
            showChooserCaret
            onGo={onGo}
            onChooseApp={onChooseApp}
          />
          {!readOnly && (
            <StopMenu
              visible={selected || lifted}
              moveTargets={moveTargets}
              currentTargetId={currentTargetId}
              onMoveTo={onMoveTo}
              onRename={onRename}
              onDelete={onDelete}
            />
          )}
        </div>
      </div>

      <Collapse open={expanded}>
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
            <NoteField initial={stop.note ?? ""} onCommit={onNoteCommit} />
          )}
          {lockable && (first || last) && (
            <div className="mt-2 flex flex-col">
              {first && (
                <LockRow
                  label={t("itinerary.keepStart")}
                  checked={lockStart}
                  onCheckedChange={onLockStartChange}
                  testId="stop-card-lock-start"
                />
              )}
              {last && (
                <LockRow
                  label={t("itinerary.keepEnd")}
                  checked={lockEnd}
                  onCheckedChange={onLockEndChange}
                  testId="stop-card-lock-end"
                />
              )}
            </div>
          )}
        </div>
      </Collapse>

      {peer && (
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
}

/**
 * 序号徽标：26×26 圆形，该天填充色底，数字 --day-N-on，13px / 700；选中时外圈 3px 填充色 30% 光环。
 * 待安排：10px 空心圆（2px --ink-3 描边）。固定起点 / 终点时右下角叠 12px 锁形角标。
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
      {n}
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
  moveTargets,
  currentTargetId,
  onMoveTo,
  onRename,
  onDelete,
}: {
  visible: boolean
  moveTargets?: MoveTarget[]
  currentTargetId?: string
  onMoveTo?: (targetId: string) => void
  onRename?: () => void
  onDelete?: () => void
}) {
  const { t } = useTranslation()
  return (
    <DropdownMenu>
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
      <DropdownMenuContent align="end">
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
                  disabled={target.id === currentTargetId}
                  onClick={() => onMoveTo?.(target.id)}
                >
                  {target.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        )}
        <DropdownMenuItem data-testid="stop-menu-rename" icon={<PencilLine />} onClick={onRename}>
          {t("itinerary.stopMenu.rename")}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          data-testid="stop-menu-delete"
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
      className="group/address flex max-w-full items-center gap-1 rounded-sm text-left text-caption text-ink-2 transition-colors duration-120 ease-ra hover:text-ink"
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
 * 自动增高到 6 行后滚动，聚焦时描边 --brand。失焦或停止输入 600ms 后保存；超过 400 字时右下角显示字数。
 */
function NoteField({ initial, onCommit }: { initial: string; onCommit?: (note: string) => void }) {
  const { t } = useTranslation()
  const [note, setNote] = useState(initial)
  const committed = useRef(initial)

  useEffect(() => {
    if (note === committed.current) return
    const timer = window.setTimeout(() => {
      committed.current = note
      onCommit?.(note)
    }, NOTE_SAVE_DELAY)
    return () => window.clearTimeout(timer)
  }, [note, onCommit])

  const commitNow = () => {
    if (note === committed.current) return
    committed.current = note
    onCommit?.(note)
  }

  return (
    <div className="mt-2">
      <Textarea
        data-testid="stop-card-note"
        value={note}
        onChange={(event) => setNote(event.target.value)}
        onBlur={commitNow}
        maxLength={NOTE_MAX_LENGTH}
        maxRows={6}
        placeholder={t("itinerary.notePlaceholder")}
        aria-label={t("itinerary.noteLabel")}
      />
      {note.length > NOTE_COUNTER_FROM && (
        <p data-testid="stop-card-note-count" className="mt-1 text-right text-caption text-ink-3">
          {t("itinerary.noteCount", { count: note.length, max: NOTE_MAX_LENGTH })}
        </p>
      )}
    </div>
  )
}

/** "固定为起点 / 终点"：label 字号 + 锁形图标 + 开关（打开时 --brand） */
function LockRow({
  label,
  checked,
  onCheckedChange,
  testId,
}: {
  label: string
  checked: boolean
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
      <Switch checked={checked} onCheckedChange={onCheckedChange} aria-labelledby={labelId} />
    </label>
  )
}
