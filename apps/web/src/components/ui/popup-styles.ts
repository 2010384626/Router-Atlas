/**
 * 弹层的公共外观（DESIGN.md §2.1、§2.7、§2.8）。下拉菜单、Popover 共用；/dev/kit 的静态陈列也直接复用，
 * 保证"静态样张"与真实弹层长得一样。
 */

/** 实色弹层：--surface 底、--r-md 圆角、--shadow-pop；黑夜主题多一圈 1px --line（--float-line） */
export const popupSurface =
  "rounded-md border border-float-line bg-surface text-ink shadow-(--shadow-pop) outline-none"

/**
 * 进出场（§2.8）：透明度 0→1 + 0.98→1 缩放，dur.base；退场更快（dur.fast）。
 * 缩放只在没有开启"减少动态效果"时出现；Base UI 判定为瞬时（data-instant）时不做过渡。
 */
export const popupMotion = [
  "origin-(--transform-origin) transition-[opacity,scale] duration-200 ease-ra",
  "data-ending-style:duration-120 data-starting-style:opacity-0 data-ending-style:opacity-0",
  "motion-safe:data-starting-style:scale-[0.98] motion-safe:data-ending-style:scale-[0.98]",
  "data-instant:transition-none",
].join(" ")
