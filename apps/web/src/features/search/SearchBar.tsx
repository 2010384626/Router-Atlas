import { ChevronDown, MapPin, Plus, Search, SearchX, TriangleAlert, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import {
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  useId,
  useMemo,
  useRef,
  useState,
} from "react"
import { useTranslation } from "react-i18next"
import { BorderBeam } from "@/components/ui/border-beam"
import { IconButton } from "@/components/ui/icon-button"
import type { DemoStop } from "@/dev/fixtures/demoTrip"
import { dur, ease } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { AddTargetMenu, TargetDot, useTargetLabel } from "./AddTargetMenu"
import { demoDefaultTargetId, demoMissQuery, demoQuery, demoResults, demoTargets } from "./demoData"
import { useSlashShortcut } from "./useSlashShortcut"

export type SearchBarDemo = "idle" | "results" | "empty" | "quota"

export interface SearchBarProps {
  /** desktop：高 48px，宽 420px（平板 360px）；mobile：高 44px，宽度跟随父容器（手机顶栏里 flex-1） */
  variant?: "desktop" | "mobile"
  /** 一开始就展开结果面板（/dev/kit 的静态展示） */
  defaultOpen?: boolean
  /** 静态演示的初始状态：空闲 / 有结果 / 无结果 / 额度用尽 */
  demo?: SearchBarDemo
  /** 空行程：胶囊描边播放一次极光流光，提示从这里开始（DESIGN.md §4.9） */
  hint?: boolean
  className?: string
}

const DEMO_QUERY: Record<SearchBarDemo, string> = {
  idle: "",
  results: demoQuery,
  empty: demoMissQuery,
  quota: demoQuery,
}

/** M1：在静态结果里按名称做本地子串匹配。M3 换成 GeoClient 的联想接口（250ms 防抖）。 */
function matchResults(query: string): DemoStop[] {
  const needle = query.toLowerCase()
  return demoResults.filter((result) => result.name.toLowerCase().includes(needle))
}

/**
 * 搜索胶囊 + 结果面板（DESIGN.md §4.5）。M1 是静态数据：输入只在示例结果里匹配，"添加"只清空输入框。
 * 键盘：上下移动高亮、回车添加、Esc 关闭；全局 "/" 聚焦。
 */
export function SearchBar({
  variant = "desktop",
  defaultOpen = false,
  demo = "idle",
  hint = false,
  className,
}: SearchBarProps) {
  const { t } = useTranslation()
  const targetLabel = useTargetLabel()
  const mobile = variant === "mobile"
  const [query, setQuery] = useState(DEMO_QUERY[demo])
  const [open, setOpen] = useState(defaultOpen)
  const [focused, setFocused] = useState(false)
  const [highlight, setHighlight] = useState(0)
  const [targetId, setTargetId] = useState(demoDefaultTargetId)
  const rootRef = useRef<HTMLElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const id = useId()
  const listboxId = `${id}-results`
  const optionId = (index: number) => `${id}-result-${index}`
  useSlashShortcut(inputRef)

  const quota = demo === "quota"
  const trimmed = query.trim()
  const results = useMemo(() => (quota || !trimmed ? [] : matchResults(trimmed)), [quota, trimmed])
  const expanded = open && trimmed.length > 0
  const active = focused || expanded
  const activeIndex = results.length > 0 ? Math.min(highlight, results.length - 1) : -1
  const target = demoTargets.find((item) => item.id === targetId) ?? demoTargets[0]

  function changeQuery(value: string) {
    setQuery(value)
    setHighlight(0)
    setOpen(true)
  }

  /** 添加后：输入框清空但保持聚焦，结果面板关闭（DESIGN.md §4.5）。M3 起在这里写入行程。 */
  function add(_result: DemoStop) {
    setQuery("")
    setHighlight(0)
    setOpen(false)
    inputRef.current?.focus()
  }

  function moveHighlight(step: 1 | -1) {
    if (results.length === 0) return
    const next = (Math.max(activeIndex, 0) + step + results.length) % results.length
    setHighlight(next)
    listRef.current?.children[next]?.scrollIntoView({ block: "nearest" })
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    // 输入法选词时的方向键与回车归输入法
    if (event.nativeEvent.isComposing) return
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp":
        if (!trimmed) return
        event.preventDefault()
        if (expanded) moveHighlight(event.key === "ArrowDown" ? 1 : -1)
        else setOpen(true)
        return
      case "Enter":
        if (!expanded || activeIndex < 0) return
        event.preventDefault()
        add(results[activeIndex])
        return
      case "Escape":
        if (!expanded) return
        event.preventDefault()
        setOpen(false)
        return
    }
  }

  function onBlur(event: FocusEvent<HTMLElement>) {
    const next = event.relatedTarget
    // 焦点还在搜索框里，或者进了"添加到"下拉菜单（菜单渲染在 body 下）：保持展开
    if (
      next instanceof Element &&
      (rootRef.current?.contains(next) || next.closest('[role="menu"]'))
    ) {
      return
    }
    setFocused(false)
    setOpen(false)
  }

  /** 点胶囊或结果面板的非按钮区域：焦点留在（或回到）输入框，面板不因失焦而关闭 */
  function keepInputFocus(event: MouseEvent) {
    if (event.target instanceof Element && event.target.closest("button, input")) return
    event.preventDefault()
    inputRef.current?.focus()
  }

  return (
    <search
      ref={rootRef}
      data-testid="search-bar"
      data-variant={variant}
      className={cn(
        "relative block",
        mobile ? "w-full min-w-0" : "w-[360px] max-w-full lg:w-[420px]",
        className,
      )}
      onFocus={() => {
        setFocused(true)
        setOpen(true)
      }}
      onBlur={onBlur}
    >
      {/* biome-ignore lint/a11y/noStaticElementInteractions: 只是鼠标的便利（点胶囊空白处聚焦输入框），键盘直接聚焦输入框 */}
      <div
        data-testid="search-capsule"
        data-active={active || undefined}
        onMouseDown={keepInputFocus}
        className={cn(
          "relative flex cursor-text items-center rounded-full shadow-(--shadow-panel) transition-colors duration-200 ease-ra",
          mobile ? "h-11 gap-2 pr-1 pl-3" : "h-12 gap-3 pr-2 pl-4",
          // 聚焦：实色底 + 1.5px 品牌色描边（用内缩的 outline 画，避免描边变粗带来的跳动）
          active
            ? "border border-transparent bg-surface outline-[1.5px] outline-brand outline-solid outline-offset-[-1.5px]"
            : "glass",
        )}
      >
        <Search aria-hidden="true" className="size-[18px] shrink-0 text-ink-3" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          data-testid="search-input"
          aria-label={t("a11y.searchPlaces")}
          aria-autocomplete="list"
          aria-expanded={expanded}
          aria-controls={expanded && results.length > 0 ? listboxId : undefined}
          aria-activedescendant={expanded && activeIndex >= 0 ? optionId(activeIndex) : undefined}
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          placeholder={t("search.placeholder")}
          value={query}
          onChange={(event) => changeQuery(event.target.value)}
          onClick={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className="h-full min-w-0 flex-1 bg-transparent text-body text-ellipsis text-ink outline-hidden placeholder:text-ink-3"
        />
        {query && (
          <IconButton
            label={t("a11y.clearSearch")}
            data-testid="search-clear"
            onClick={() => {
              changeQuery("")
              inputRef.current?.focus()
            }}
            // 视觉始终 32px；手机上透明扩展区把点击范围补到 44px（DESIGN.md §2.7）
            className="max-md:size-8 max-md:after:-inset-1.5 [&_svg]:size-4"
          >
            <X />
          </IconButton>
        )}
        {hint && <BorderBeam iterations={1} />}
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="results"
            data-testid="search-results"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0, transition: { duration: dur.base, ease } }}
            exit={{ opacity: 0, transition: { duration: dur.fast, ease } }}
            onMouseDown={keepInputFocus}
            // 贴着胶囊下沿 8px（按胶囊高度定位，不依赖根元素被父级拉伸成多高）
            className={cn(
              "absolute inset-x-0 z-(--z-popover) overflow-hidden rounded-lg border border-float-line bg-surface shadow-(--shadow-pop)",
              mobile ? "top-13" : "top-14",
            )}
          >
            {quota ? (
              <SearchNotice tone="warning">{t("search.quota")}</SearchNotice>
            ) : results.length === 0 ? (
              <SearchNotice>{t("search.noResults", { q: trimmed })}</SearchNotice>
            ) : (
              <>
                {/* 最多显示 8 条，超出滚动：8 × 56 + 上下内边距 2 × 8 = 464 */}
                <div
                  ref={listRef}
                  id={listboxId}
                  role="listbox"
                  aria-label={t("a11y.searchResults")}
                  className="max-h-[464px] overflow-y-auto p-2"
                >
                  {results.map((result, index) => (
                    <ResultRow
                      key={result.id}
                      id={optionId(index)}
                      result={result}
                      query={trimmed}
                      highlighted={index === activeIndex}
                      onHighlight={() => setHighlight(index)}
                      onAdd={() => add(result)}
                    />
                  ))}
                </div>
                <div className="flex h-10 items-center gap-2 border-t border-line pr-2 pl-5">
                  <span id={`${id}-target-label`} className="text-caption text-ink-3">
                    {t("search.addToLabel")}
                  </span>
                  <AddTargetMenu
                    targets={demoTargets}
                    value={targetId}
                    onValueChange={setTargetId}
                    trigger={
                      <button
                        type="button"
                        data-testid="search-target"
                        aria-labelledby={`${id}-target-label ${id}-target-value`}
                        className="inline-flex h-8 items-center gap-1.5 rounded-full bg-surface-2 pr-2.5 pl-3 text-label font-semibold text-ink hover:bg-surface-sunken data-popup-open:bg-surface-sunken"
                      >
                        <TargetDot target={target} />
                        <span id={`${id}-target-value`}>{targetLabel(target)}</span>
                        <ChevronDown aria-hidden="true" className="size-3.5 text-ink-3" />
                      </button>
                    }
                  />
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </search>
  )
}

interface ResultRowProps {
  id: string
  result: DemoStop
  query: string
  highlighted: boolean
  onHighlight: () => void
  onAdd: () => void
}

/** 一条结果（56px）：圆形图块 + 名称（匹配的字用品牌色）+ 地址 + 圆形"+"。高亮行底色 --surface-2、"+"变实心。 */
function ResultRow({ id, result, query, highlighted, onHighlight, onAdd }: ResultRowProps) {
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: 键盘由输入框（combobox + aria-activedescendant）统一处理，选项本身不接收焦点
    <div
      id={id}
      role="option"
      tabIndex={-1}
      aria-selected={highlighted}
      data-testid="search-result"
      data-highlighted={highlighted || undefined}
      onPointerMove={onHighlight}
      onClick={onAdd}
      className="group/result flex h-14 cursor-pointer items-center gap-3 rounded-md px-3 data-highlighted:bg-surface-2"
    >
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-full bg-surface-sunken text-ink-2"
      >
        <MapPin className="size-[18px]" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="ellipsis text-heading text-ink">
          <Highlighted text={result.name} query={query} />
        </span>
        <span className="ellipsis text-caption text-ink-3">{result.address}</span>
      </span>
      <span
        aria-hidden="true"
        className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-tint text-brand-text transition-colors duration-200 ease-ra group-data-highlighted/result:bg-brand group-data-highlighted/result:text-on-brand"
      >
        <Plus className="size-4" />
      </span>
    </div>
  )
}

/** 名称里与搜索词匹配的部分用 --brand-text（不区分大小写，标出所有出现位置）。 */
function Highlighted({ text, query }: { text: string; query: string }) {
  const haystack = text.toLowerCase()
  const needle = query.toLowerCase()
  if (!needle) return text
  const parts: ReactNode[] = []
  let from = 0
  for (let at = haystack.indexOf(needle); at !== -1; at = haystack.indexOf(needle, from)) {
    if (at > from) parts.push(text.slice(from, at))
    parts.push(
      <mark key={at} className="bg-transparent text-brand-text">
        {text.slice(at, at + needle.length)}
      </mark>,
    )
    from = at + needle.length
  }
  if (from < text.length) parts.push(text.slice(from))
  return parts
}

/** 面板里的提示：无结果（中性）或额度用尽（警告色，DESIGN.md §2.3）。 */
function SearchNotice({
  tone = "neutral",
  children,
}: {
  tone?: "neutral" | "warning"
  children: ReactNode
}) {
  const warning = tone === "warning"
  return (
    <div
      role="status"
      data-testid={warning ? "search-quota" : "search-empty"}
      className="flex items-center gap-3 px-5 py-4"
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-full",
          warning ? "bg-warning/12 text-warning" : "bg-surface-sunken text-ink-3",
        )}
      >
        {warning ? <TriangleAlert className="size-[18px]" /> : <SearchX className="size-[18px]" />}
      </span>
      <p className={cn("min-w-0 flex-1 text-body", warning ? "text-warning" : "text-ink-2")}>
        {children}
      </p>
    </div>
  )
}
