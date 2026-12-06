import { ArrowLeft, PanelLeftClose } from "lucide-react"
import { type KeyboardEvent, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { IconButton } from "@/components/ui/icon-button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { ScrollFade } from "./PanelScrollArea"
import { usePanelContext } from "./panelContext"
import { type SyncState, SyncStatus } from "./SyncStatus"

/** 行程标题的上限（PLAN.md §5.4）。M2 起改用 @route-atlas/core 的 schema 常量。 */
const TITLE_MAX = 60

export interface PanelHeaderProps {
  title: string
  syncState: SyncState
  /** owner：点击标题原地变为输入框，回车或失焦保存（DESIGN.md §4.3） */
  canEditTitle?: boolean
  /** 标题改动后的新值（已去掉首尾空白；没变或为空时不回调） */
  onTitleChange?: (title: string) => void
  /** 列表已滚动：底部显示渐隐阴影。不传时取 EditorShell 提供的状态 */
  scrolled?: boolean
  /** 返回按钮；默认回到首页 */
  onBack?: () => void
  /** 收起按钮；默认收起所在 EditorShell 的面板 */
  onCollapse?: () => void
  /** 是否显示收起按钮（桌面与平板有；手机上没有这个顶栏） */
  showCollapse?: boolean
  className?: string
}

/**
 * 行程面板顶栏（DESIGN.md §4.3），高 56px：返回 · 标题 + 连接状态 · 收起。
 * 与列表之间不画分隔线；列表滚动后底部出现 8px 的渐隐阴影。
 */
export function PanelHeader({
  title,
  syncState,
  canEditTitle = false,
  onTitleChange,
  scrolled,
  onBack,
  onCollapse,
  showCollapse = true,
  className,
}: PanelHeaderProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const panel = usePanelContext()
  const [editing, setEditing] = useState(false)
  const titleButtonRef = useRef<HTMLButtonElement>(null)
  const refocusTitle = useRef(false)

  // 用键盘结束编辑（回车 / Esc）后，焦点回到标题按钮；点别处失焦时不抢焦点。
  useEffect(() => {
    if (editing || !refocusTitle.current) return
    refocusTitle.current = false
    titleButtonRef.current?.focus()
  }, [editing])

  function finishEditing(next: string | null, viaKeyboard: boolean) {
    refocusTitle.current = viaKeyboard
    setEditing(false)
    if (next !== null) onTitleChange?.(next)
  }

  const collapse = onCollapse ?? panel.collapse

  return (
    <header
      data-testid="panel-header"
      className={cn("relative z-1 flex h-14 shrink-0 items-center px-3", className)}
    >
      <IconButton
        data-testid="panel-back"
        label={t("a11y.backHome")}
        onClick={onBack ?? (() => navigate("/"))}
      >
        <ArrowLeft />
      </IconButton>

      <h1 className={cn("ml-1 flex min-w-0 text-title text-ink", editing && "flex-1")}>
        {editing ? (
          <TitleInput initial={title} onDone={finishEditing} />
        ) : canEditTitle ? (
          <button
            ref={titleButtonRef}
            type="button"
            data-testid="panel-title"
            aria-label={t("a11y.editTripTitle", { title })}
            onClick={() => setEditing(true)}
            className="-my-1 min-w-0 cursor-text rounded-sm px-1 py-1 text-left hover:bg-surface-2"
          >
            <span className="ellipsis block">{title}</span>
          </button>
        ) : (
          <span data-testid="panel-title" className="ellipsis px-1">
            {title}
          </span>
        )}
      </h1>

      <SyncStatus state={syncState} className={syncState === "offline" ? "mx-2" : "mx-0.5"} />

      {!editing && <span className="min-w-0 flex-1" />}

      {showCollapse && (
        <IconButton
          data-testid="panel-collapse"
          // EditorShell 展开面板后把焦点放回这个按钮
          data-panel-collapse=""
          label={t("a11y.collapsePanel")}
          onClick={collapse}
        >
          <PanelLeftClose />
        </IconButton>
      )}

      <ScrollFade visible={scrolled ?? panel.scrolled} />
    </header>
  )
}

/** 标题的原地编辑框：回车或失焦保存，Esc 放弃。输入法组字期间的回车不算提交。 */
function TitleInput({
  initial,
  onDone,
}: {
  initial: string
  onDone: (next: string | null, viaKeyboard: boolean) => void
}) {
  const { t } = useTranslation()
  const [value, setValue] = useState(initial)
  const inputRef = useRef<HTMLInputElement>(null)
  const finished = useRef(false)

  useEffect(() => {
    inputRef.current?.focus()
    inputRef.current?.select()
  }, [])

  function finish(save: boolean, viaKeyboard: boolean) {
    if (finished.current) return
    finished.current = true
    const next = value.trim()
    onDone(save && next && next !== initial ? next : null, viaKeyboard)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault()
      finish(true, true)
    } else if (event.key === "Escape") {
      event.preventDefault()
      finish(false, true)
    }
  }

  return (
    <Input
      ref={inputRef}
      data-testid="panel-title-input"
      aria-label={t("a11y.tripTitle")}
      value={value}
      maxLength={TITLE_MAX}
      enterKeyHint="done"
      onChange={(event) => setValue(event.target.value)}
      onKeyDown={handleKeyDown}
      onBlur={() => finish(true, false)}
      // 与静态标题对齐：同样的字号与 4px 内边距
      className="h-9 px-1 text-title"
    />
  )
}
