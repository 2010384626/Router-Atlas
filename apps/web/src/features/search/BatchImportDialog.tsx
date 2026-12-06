import { Check, ChevronDown, CircleAlert, Minus } from "lucide-react"
import { useId, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { type BatchImportBinding, BoundBatchImportDialog } from "./BoundBatchImportDialog"

import { type DemoBatchRow, demoBatchRows } from "./demoData"

export type { BatchImportBinding } from "./BoundBatchImportDialog"

/** 候选下拉里"跳过"这一项的值 */
const SKIP = "skip"

export interface BatchImportDialogProps {
  binding?: BatchImportBinding
  onCancel?: () => void
  onConfirm?: () => void
  className?: string
}

/**
 * 批量导入（DESIGN.md §4.5）。M1 只有静态外观：一张 560px 的卡片，样式与对话框相同。
 * 每行：匹配状态 + 原始文字 + 匹配到的地方（可换成其他候选，或选"跳过"）；底部主按钮"加入待安排（N）"。
 * M3 起 SearchBar 检测到粘贴内容含换行时，放进 Dialog 里打开。
 */
export function BatchImportDialog({ binding, ...props }: BatchImportDialogProps) {
  return binding ? (
    <BoundBatchImportDialog binding={binding} className={props.className} />
  ) : (
    <DemoBatchImportDialog {...props} />
  )
}

function DemoBatchImportDialog({ onCancel, onConfirm, className }: BatchImportDialogProps) {
  const { t } = useTranslation()
  const titleId = useId()
  const [choices, setChoices] = useState<Record<string, string>>(() =>
    Object.fromEntries(demoBatchRows.map((row) => [row.id, row.candidates[0]?.id ?? SKIP])),
  )
  const count = demoBatchRows.filter((row) => (choices[row.id] ?? SKIP) !== SKIP).length

  return (
    <section
      data-testid="batch-import"
      aria-labelledby={titleId}
      className={cn(
        "flex w-[560px] max-w-full flex-col gap-4 rounded-lg border border-float-line bg-surface p-6 shadow-(--shadow-pop)",
        className,
      )}
    >
      <header className="flex flex-col gap-1">
        <h2 id={titleId} className="text-title text-ink">
          {t("search.batchTitle")}
        </h2>
        <p className="text-caption text-ink-2">{t("search.batchHint")}</p>
      </header>

      <ul className="-mx-1 flex max-h-[min(60vh,440px)] flex-col gap-2 overflow-y-auto px-1">
        {demoBatchRows.map((row) => (
          <BatchRow
            key={row.id}
            row={row}
            choice={choices[row.id] ?? SKIP}
            onChoose={(value) => setChoices((prev) => ({ ...prev, [row.id]: value }))}
          />
        ))}
      </ul>

      <footer className="flex flex-wrap items-center justify-end gap-2">
        <Button variant="secondary" data-testid="batch-cancel" onClick={onCancel}>
          {t("common.cancel")}
        </Button>
        <Button
          variant="primary"
          data-testid="batch-confirm"
          disabled={count === 0}
          onClick={onConfirm}
        >
          {t("search.batchAdd", { count })}
        </Button>
      </footer>
    </section>
  )
}

function BatchRow({
  row,
  choice,
  onChoose,
}: {
  row: DemoBatchRow
  choice: string
  onChoose: (value: string) => void
}) {
  const { t } = useTranslation()
  const found = row.candidates.length > 0
  const selected = row.candidates.find((candidate) => candidate.id === choice)
  const status = !found ? "missing" : selected ? "matched" : "skipped"

  return (
    <li
      data-testid="batch-row"
      data-status={status}
      className="flex min-h-12 items-center gap-3 rounded-md bg-surface-2 py-2 pr-2 pl-3"
    >
      <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center">
        {status === "matched" && <Check className="size-4 text-success" />}
        {status === "missing" && <CircleAlert className="size-4 text-warning" />}
        {status === "skipped" && <Minus className="size-4 text-ink-3" />}
      </span>
      <span className="ellipsis flex-2 text-caption text-ink-3">{row.raw}</span>
      <div className="flex min-w-0 flex-3">
        {found ? (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <button
                  type="button"
                  data-testid="batch-candidate"
                  className="flex h-8 w-full min-w-0 items-center gap-1.5 rounded-full border border-line bg-surface pr-2.5 pl-3 text-left text-label text-ink hover:border-line-strong data-popup-open:border-line-strong"
                >
                  <span className={cn("ellipsis flex-1", !selected && "text-ink-3")}>
                    {selected ? selected.name : t("search.batchSkip")}
                  </span>
                  <ChevronDown aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
                </button>
              }
            />
            <DropdownMenuContent align="end" className="min-w-60">
              <DropdownMenuRadioGroup
                value={choice}
                onValueChange={(next: unknown) => {
                  if (typeof next === "string") onChoose(next)
                }}
              >
                {row.candidates.map((candidate) => (
                  <DropdownMenuRadioItem key={candidate.id} value={candidate.id}>
                    <span className="flex min-w-0 flex-col">
                      <span className="ellipsis">{candidate.name}</span>
                      <span className="ellipsis text-caption text-ink-3">{candidate.address}</span>
                    </span>
                  </DropdownMenuRadioItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuRadioItem value={SKIP}>{t("search.batchSkip")}</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <span className="px-3 text-label text-warning">{t("search.batchNotFound")}</span>
        )}
      </div>
    </li>
  )
}
