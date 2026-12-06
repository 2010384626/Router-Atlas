import { X } from "lucide-react"
import { type FocusEvent, type KeyboardEvent, useLayoutEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { IconButton } from "@/components/ui/icon-button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

/** 输入法正在组字时的回车 / Esc 属于输入法，不当作确认或取消 */
function isComposing(event: KeyboardEvent) {
  return event.nativeEvent.isComposing || event.keyCode === 229
}

/**
 * 原地改名的输入框（天的名称、地方名称）：挂载即聚焦并全选；回车或失焦保存，Esc 取消。
 * 保存与取消只触发一次（回车之后的失焦不会再保存一遍）。
 * 从菜单里打开时，菜单关闭后不能把焦点还给触发按钮（DropdownMenuContent 的 finalFocus），否则会立刻失焦保存。
 */
export function InlineTextInput({
  initial,
  placeholder,
  maxLength,
  ariaLabel,
  testId,
  onCommit,
  onCancel,
  className,
}: {
  initial: string
  placeholder?: string
  maxLength?: number
  ariaLabel: string
  testId: string
  onCommit: (value: string) => void
  onCancel: () => void
  className?: string
}) {
  const [value, setValue] = useState(initial)
  const ref = useRef<HTMLInputElement>(null)
  const done = useRef(false)

  useLayoutEffect(() => {
    ref.current?.focus({ preventScroll: true })
    ref.current?.select()
  }, [])

  const finish = (commit: boolean) => {
    if (done.current) return
    done.current = true
    if (commit) onCommit(value)
    else onCancel()
  }

  return (
    <Input
      ref={ref}
      data-testid={testId}
      value={value}
      maxLength={maxLength}
      placeholder={placeholder}
      aria-label={ariaLabel}
      onChange={(event) => setValue(event.target.value)}
      onKeyDown={(event) => {
        if (isComposing(event)) return
        if (event.key === "Enter") {
          event.preventDefault()
          finish(true)
        } else if (event.key === "Escape") {
          event.preventDefault()
          event.stopPropagation()
          finish(false)
        }
      }}
      onBlur={() => finish(true)}
      className={cn("h-9 min-w-0 flex-1 px-2.5 text-heading", className)}
    />
  )
}

/**
 * 原地设置日期（天标题里，DESIGN.md §4.3 的"设置日期"）：原生日期输入框 + 清除按钮。
 * 回车、或焦点离开这一组时保存；清除按钮立即清掉日期；Esc 取消。
 */
export function InlineDateInput({
  initial,
  onCommit,
  onCancel,
  className,
}: {
  /** YYYY-MM-DD 或 null */
  initial: string | null
  onCommit: (date: string | null) => void
  onCancel: () => void
  className?: string
}) {
  const { t } = useTranslation()
  const [value, setValue] = useState(initial ?? "")
  const ref = useRef<HTMLInputElement>(null)
  const done = useRef(false)

  useLayoutEffect(() => {
    ref.current?.focus({ preventScroll: true })
  }, [])

  const finish = (result: { commit: string | null } | null) => {
    if (done.current) return
    done.current = true
    if (result) onCommit(result.commit)
    else onCancel()
  }

  const onBlur = (event: FocusEvent<HTMLFieldSetElement>) => {
    const next = event.relatedTarget
    if (next instanceof Node && event.currentTarget.contains(next)) return
    finish({ commit: value || null })
  }

  return (
    <fieldset
      aria-label={t("itinerary.dateLabel")}
      data-testid="day-date-editor"
      className={cn("flex min-w-0 items-center gap-1", className)}
      onBlur={onBlur}
    >
      <Input
        ref={ref}
        type="date"
        data-testid="day-date-input"
        value={value}
        aria-label={t("itinerary.dateLabel")}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (isComposing(event)) return
          if (event.key === "Enter") {
            event.preventDefault()
            finish({ commit: value || null })
          } else if (event.key === "Escape") {
            event.preventDefault()
            event.stopPropagation()
            finish(null)
          }
        }}
        className="h-9 w-auto min-w-0 px-2.5 text-label"
      />
      <IconButton
        size="sm"
        label={t("itinerary.clearDate")}
        data-testid="day-date-clear"
        onClick={() => finish({ commit: null })}
      >
        <X />
      </IconButton>
    </fieldset>
  )
}
