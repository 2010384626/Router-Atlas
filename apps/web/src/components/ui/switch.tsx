import { Switch as BaseSwitch } from "@base-ui/react/switch"
import { motion } from "motion/react"
import { useState } from "react"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * 开关（DESIGN.md §4.8）：轨道 36×20；关闭 --line-strong，打开 --brand；白色滑块，spring.snappy 滑动。
 * 渲染为原生 <button role="switch">，所以既能被外层 <label> 包住，也能用 <label htmlFor={id}> 关联。
 * 手机上用一层透明的扩展区域把点击范围补到 44×44（§2.7），视觉尺寸不变。
 */
export interface SwitchProps {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  id?: string
  name?: string
  className?: string
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
  "data-testid"?: string
}

export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  id,
  name,
  className,
  "data-testid": testId = "switch",
  ...aria
}: SwitchProps) {
  // 内部始终受控，这样滑块的弹簧动画知道当前状态；外部可以受控也可以不受控。
  const [innerChecked, setInnerChecked] = useState(defaultChecked)
  const isChecked = checked ?? innerChecked

  return (
    <BaseSwitch.Root
      id={id}
      name={name}
      checked={isChecked}
      onCheckedChange={(next) => {
        setInnerChecked(next)
        onCheckedChange?.(next)
      }}
      disabled={disabled}
      nativeButton
      render={<button type="button" />}
      data-testid={testId}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-line-strong p-0.5",
        "transition-colors duration-200 ease-ra data-checked:bg-brand",
        "data-disabled:cursor-not-allowed data-disabled:opacity-40",
        "max-md:after:absolute max-md:after:-inset-x-1 max-md:after:-inset-y-3 max-md:after:content-['']",
        className,
      )}
      {...aria}
    >
      <BaseSwitch.Thumb
        render={
          <motion.span
            initial={false}
            animate={{ x: isChecked ? 16 : 0 }}
            transition={spring.snappy}
          />
        }
        className="block size-4 rounded-full bg-on-brand shadow-(--shadow-seg)"
      />
    </BaseSwitch.Root>
  )
}
