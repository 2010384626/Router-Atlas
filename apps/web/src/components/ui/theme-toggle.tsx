import { Moon, Sun } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useTranslation } from "react-i18next"
import { dur, ease } from "@/lib/motion"
import { useThemeStore } from "@/lib/theme"
import { IconButton, type IconButtonProps } from "./icon-button"

/**
 * 主题切换（DESIGN.md §4.8）：白天主题显示月亮，黑夜主题显示太阳。
 * 切换时旧图标旋转 90° 并淡出、新图标反向转入（dur.base）；减少动态效果时只淡入淡出。
 * 整页颜色的 200ms 过渡由 lib/theme.ts 负责。
 */
export function ThemeToggle(props: Omit<IconButtonProps, "label" | "children" | "onClick">) {
  const { t } = useTranslation()
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)
  const isDark = theme === "dark"
  return (
    <IconButton
      data-testid="theme-toggle"
      data-theme-state={theme}
      label={isDark ? t("a11y.themeToDay") : t("a11y.themeToNight")}
      onClick={toggleTheme}
      {...props}
    >
      <span className="grid place-items-center *:col-start-1 *:row-start-1">
        <AnimatePresence initial={false}>
          <motion.span
            key={theme}
            className="grid place-items-center"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0, transition: { duration: dur.base, ease } }}
            exit={{ opacity: 0, rotate: 90, transition: { duration: dur.base, ease } }}
          >
            {isDark ? <Sun /> : <Moon />}
          </motion.span>
        </AnimatePresence>
      </span>
    </IconButton>
  )
}
