import { AnimatePresence, motion } from "motion/react"
import type { ComponentProps } from "react"
import { useTranslation } from "react-i18next"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { Tooltip } from "./tooltip"

/**
 * 头像（DESIGN.md §2.5 / §4.6）：圆形，协作者色底（data-peer），白色首字，2px --surface 外圈。
 * 尺寸：xs 16（卡片右上角，首字 9px）、sm 14（地图标记上的小圆点，不显示首字）、
 * md 30（头像组，12px / 600，默认）、lg 36（分享对话框的昵称旁）。
 */

const segmenter =
  typeof Intl !== "undefined" && "Segmenter" in Intl
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null

/** 名字的第一个字（按字素切分，表情和组合字符不会被拆开），拉丁字母转大写 */
export function initialOf(name: string): string {
  const trimmed = name.trim()
  if (!trimmed) return "?"
  const first = segmenter
    ? (segmenter.segment(trimmed)[Symbol.iterator]().next().value?.segment ?? "")
    : Array.from(trimmed)[0]
  return (first ?? "?").toLocaleUpperCase()
}

/** 协作者色号规整到 0–7 */
function peerIndex(color: number) {
  return ((Math.trunc(color) % 8) + 8) % 8
}

const sizeStyles = {
  xs: "size-4 text-[9px] leading-none ring-2",
  sm: "size-3.5 ring-[1.5px] ring-marker-ring",
  md: "size-[30px] text-caption font-semibold ring-2",
  lg: "size-9 text-label font-semibold ring-2",
} as const

export type AvatarProps = Omit<ComponentProps<"span">, "color" | "children"> & {
  name: string
  /** 协作者色号 0–7 */
  color: number
  size?: keyof typeof sizeStyles
  className?: string
  /** 原生悬停提示；头像组里用 Tooltip，不需要它 */
  title?: string
}

export function Avatar({ name, color, size = "md", className, title, ...props }: AvatarProps) {
  return (
    <span
      role="img"
      aria-label={name}
      title={title}
      data-peer={peerIndex(color)}
      data-testid="avatar"
      className={cn(
        "inline-grid shrink-0 select-none place-items-center rounded-full bg-peer font-semibold text-on-peer ring-surface",
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {size === "sm" ? null : <span aria-hidden="true">{initialOf(name)}</span>}
    </span>
  )
}

export interface AvatarGroupUser {
  id: string
  name: string
  color: number
}

export interface AvatarGroupProps {
  users: AvatarGroupUser[]
  /** 最多显示几个头像，其余合并成"+N"。默认 4 */
  max?: number
  className?: string
}

/**
 * 头像组：30px 头像相互重叠 8px；超过 max 的合并为"+N"（--surface-sunken 底、--ink-2 字）。
 * 悬停显示昵称；新加入的头像从右侧滑入（spring.snappy）。自己的头像不要传进来。
 */
export function AvatarGroup({ users, max = 4, className }: AvatarGroupProps) {
  const { t } = useTranslation()
  const visible = users.slice(0, max)
  const hidden = users.slice(max)

  return (
    <ul
      aria-label={t("a11y.collaborators")}
      data-testid="avatar-group"
      className={cn("relative flex items-center", className)}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {visible.map((user, index) => (
          <motion.li
            key={user.id}
            layout="position"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={spring.snappy}
            className={cn("relative flex", index > 0 && "-ms-2")}
          >
            <Tooltip content={user.name}>
              <Avatar name={user.name} color={user.color} data-testid={`avatar-${user.id}`} />
            </Tooltip>
          </motion.li>
        ))}
        {hidden.length > 0 && (
          <motion.li
            key="overflow"
            layout="position"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={spring.snappy}
            className="relative -ms-2 flex"
          >
            <Tooltip
              content={
                <span className="flex flex-col">
                  {hidden.map((user) => (
                    <span key={user.id}>{user.name}</span>
                  ))}
                </span>
              }
            >
              <span
                role="img"
                aria-label={t("a11y.othersCount", { count: hidden.length })}
                data-testid="avatar-overflow"
                className="inline-grid size-[30px] place-items-center rounded-full bg-surface-sunken text-caption font-semibold text-ink-2 ring-2 ring-surface"
              >
                <span aria-hidden="true">+{hidden.length}</span>
              </span>
            </Tooltip>
          </motion.li>
        )}
      </AnimatePresence>
    </ul>
  )
}
