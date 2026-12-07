import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { motion } from "motion/react"
import { type ReactNode, useId } from "react"
import { cssSpring } from "@/features/itinerary/springCss"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * 分段控件（DESIGN.md §4.8）：轨道 --surface-sunken 胶囊、内边距 3px；选中项是浮起的胶囊
 * （白天 --surface、黑夜 --surface-2，即 --seg-on），--ink 文字 600，--shadow-seg；未选中 --ink-3。
 * 选中块在各段之间滑动（spring.snappy，motion 的 layoutId）。
 *
 * 语义是单选组（Base UI RadioGroup）：Tab 进入后用方向键移动选择。纯图标的选项必须给 ariaLabel。
 * 手机上每段至少 44 宽，并用透明扩展区把点击高度补到 44（§2.7），视觉高度不变。
 */
export interface SegmentedOption<T extends string> {
  value: T
  label?: ReactNode
  icon?: ReactNode
  /** 纯图标选项的无障碍名称（必须来自语言文件） */
  ariaLabel?: string
  testId?: string
  /** 选项文字的语言（例如语言切换里的"中" / "EN"） */
  lang?: string
  disabled?: boolean
}

export interface SegmentedControlProps<T extends string> {
  value: T
  onValueChange: (value: T) => void
  options: SegmentedOption<T>[]
  /** sm：高 28（出行方式、语言切换）；md：高 36（分享权限） */
  size?: "sm" | "md"
  "aria-label": string
  className?: string
  disabled?: boolean
  /** Equal-width CSS indicator using the same spring; avoids fetching Motion's layout engine. */
  lightweightIndicator?: boolean
  "data-testid"?: string
}

const sizeStyles = {
  sm: {
    track: "h-7",
    option: "px-3 text-label [&_svg]:size-3.5 max-md:after:-inset-y-[11px]",
    iconOnly: "px-2",
  },
  md: {
    track: "h-9",
    option: "px-4 text-label [&_svg]:size-4 max-md:after:-inset-y-[7px]",
    iconOnly: "px-2.5",
  },
} as const

export function SegmentedControl<T extends string>({
  value,
  onValueChange,
  options,
  size = "md",
  "aria-label": ariaLabel,
  className,
  disabled,
  lightweightIndicator = false,
  "data-testid": testId = "segmented-control",
}: SegmentedControlProps<T>) {
  const layoutId = `seg-thumb-${useId()}`
  const styles = sizeStyles[size]

  return (
    <RadioGroup
      value={value}
      onValueChange={(next) => onValueChange(next as T)}
      aria-label={ariaLabel}
      disabled={disabled}
      data-testid={testId}
      className={cn(
        "relative inline-flex shrink-0 items-stretch rounded-full bg-surface-sunken p-[3px]",
        lightweightIndicator && "isolate",
        "data-disabled:opacity-40",
        styles.track,
        className,
      )}
    >
      {lightweightIndicator && (
        <span className="pointer-events-none absolute inset-[3px] -z-10" aria-hidden="true">
          <span
            data-testid="segmented-lightweight-indicator"
            className="block h-full rounded-full bg-seg-on shadow-(--shadow-seg) motion-reduce:transition-none!"
            style={{
              width: `${100 / options.length}%`,
              transform: `translateX(${
                Math.max(
                  0,
                  options.findIndex((option) => option.value === value),
                ) * 100
              }%)`,
              transition: `transform ${cssSpring.snappy.duration}ms ${cssSpring.snappy.easing}`,
            }}
          />
        </span>
      )}
      {options.map((option) => {
        const selected = option.value === value
        const iconOnly = option.label == null
        return (
          <Radio.Root
            key={option.value}
            value={option.value}
            disabled={option.disabled}
            nativeButton
            render={<button type="button" />}
            aria-label={option.ariaLabel}
            data-testid={option.testId}
            lang={option.lang}
            className={cn(
              "relative inline-flex select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full",
              "font-semibold text-ink-3 transition-colors duration-200 ease-ra",
              "hover:text-ink-2 data-checked:text-ink data-disabled:pointer-events-none",
              "max-md:min-w-11 max-md:after:absolute max-md:after:inset-x-0 max-md:after:content-['']",
              styles.option,
              lightweightIndicator && "flex-1 basis-0",
              iconOnly && styles.iconOnly,
            )}
          >
            {selected && !lightweightIndicator && (
              <motion.span
                layoutId={layoutId}
                transition={spring.snappy}
                aria-hidden="true"
                className="absolute inset-0 bg-seg-on shadow-(--shadow-seg)"
                style={{ borderRadius: 999 }}
              />
            )}
            <span className="relative inline-flex items-center gap-1.5">
              {option.icon}
              {option.label}
            </span>
          </Radio.Root>
        )
      })}
    </RadioGroup>
  )
}
