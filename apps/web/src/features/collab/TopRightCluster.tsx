import { Menu } from "@base-ui/react/menu"
import { Ellipsis, House, Languages, Share, Smartphone, SunMoon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { type ReactNode, useId } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { AvatarGroup, type AvatarGroupUser } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { IconButton } from "@/components/ui/icon-button"
import { type Lang, setLang, useLang } from "@/lib/i18n"
import { spring } from "@/lib/motion"
import { type Theme, useTheme, useThemeStore } from "@/lib/theme"
import { cn } from "@/lib/utils"

interface CollaborationActions {
  canShare?: boolean
  onShare?: () => void
  onTransfer?: () => void
  account?: ReactNode
}

export interface TopRightClusterProps extends CollaborationActions {
  /** 在线的其他协作者（不含自己，DESIGN.md §4.6）；最多显示 4 个，其余合并为"+N" */
  peers: AvatarGroupUser[]
  className?: string
}

/**
 * 桌面右上角的毛玻璃胶囊（DESIGN.md §3.1 / §4.6）：高 48px、内边距 6px（5px + 1px 描边），
 * 依次是协作者头像组、主按钮"分享"、更多（语言切换、在手机上继续、回到首页）。
 * 分享与身份转移由调用方提供回调；陈列页可省略。定位由编辑器布局负责（距顶、右各 16px）。
 */
export function TopRightCluster({
  peers,
  className,
  canShare = true,
  onShare,
  onTransfer,
  account,
}: TopRightClusterProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  return (
    <div
      data-testid="top-right-cluster"
      className={cn(
        "glass flex h-12 w-fit items-center gap-2 rounded-full p-[5px] shadow-(--shadow-panel)",
        className,
      )}
    >
      {peers.length > 0 && <AvatarGroup users={peers} max={4} className="ps-1 pe-0.5" />}
      {account}
      {/* 这个胶囊只在桌面布局出现：手机宽度下也保持 36px，不随 Button 长到 44px */}
      {canShare && (
        <Button
          variant="primary"
          data-testid="share-button"
          className="max-md:h-9"
          onClick={onShare}
        >
          <Share aria-hidden="true" className="size-3.5" />
          {t("share.button")}
        </Button>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <IconButton
              size="control"
              label={t("a11y.moreActions")}
              data-testid="more-menu-trigger"
            >
              <Ellipsis />
            </IconButton>
          }
        />
        {/* 菜单与胶囊下沿留 8px：触发按钮下方还有 5px 内边距 + 1px 描边 */}
        <DropdownMenuContent align="end" sideOffset={14} className="min-w-60">
          <LanguageMenuRow />
          <DropdownMenuSeparator />
          <DropdownMenuItem
            icon={<Smartphone />}
            data-testid="menu-continue-on-phone"
            onClick={onTransfer}
          >
            {t("common.continueOnPhone")}
          </DropdownMenuItem>
          <DropdownMenuItem
            icon={<House />}
            data-testid="menu-back-home"
            onClick={() => navigate("/")}
          >
            {t("common.backHome")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

/**
 * 手机顶栏右侧的"更多"（DESIGN.md §3.3）：44×44 毛玻璃圆形按钮。
 * 菜单：分享、主题（白天 / 黑夜）、语言、在手机上继续、回到首页。
 */
export function MobileMoreMenu({
  className,
  canShare = true,
  onShare,
  onTransfer,
  peers = [],
  account,
}: CollaborationActions & { className?: string; peers?: AvatarGroupUser[] }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <IconButton
            variant="glass"
            size="float"
            label={t("a11y.moreActions")}
            data-testid="mobile-more-menu"
            className={className}
          >
            <Ellipsis />
          </IconButton>
        }
      />
      <DropdownMenuContent align="end" className="min-w-64">
        <MobileCollaborationItems peers={peers} canShare={canShare} onShare={onShare} />
        {account}
        <ThemeMenuRow />
        <LanguageMenuRow />
        <DropdownMenuSeparator />
        <DropdownMenuItem
          icon={<Smartphone />}
          data-testid="menu-continue-on-phone"
          onClick={onTransfer}
        >
          {t("common.continueOnPhone")}
        </DropdownMenuItem>
        <DropdownMenuItem
          icon={<House />}
          data-testid="menu-back-home"
          onClick={() => navigate("/")}
        >
          {t("common.backHome")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function MobileCollaborationItems({
  peers,
  canShare,
  onShare,
}: {
  peers: AvatarGroupUser[]
  canShare: boolean
  onShare?: () => void
}) {
  const { t } = useTranslation()
  return (
    <>
      {peers.length > 0 && (
        <>
          <div className="flex items-center justify-between gap-4 px-3 py-2">
            <span className="text-label text-ink-2">{t("a11y.collaborators")}</span>
            <AvatarGroup users={peers} max={4} />
          </div>
          <DropdownMenuSeparator />
        </>
      )}
      {canShare && (
        <>
          <DropdownMenuItem icon={<Share />} data-testid="menu-share" onClick={onShare}>
            {t("share.button")}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
        </>
      )}
    </>
  )
}

/** Segmented appearance, native menu-radio semantics: a single roving-focus owner. */
function MenuSetting<T extends string>({
  label,
  icon,
  value,
  onChange,
  options,
  testId,
}: {
  label: string
  icon: ReactNode
  value: T
  onChange: (value: T) => void
  options: { value: T; label: string; testId: string; lang?: string }[]
  testId: string
}) {
  const layoutId = useId()
  const reduced = useReducedMotion()
  return (
    <Menu.RadioGroup
      value={value}
      onValueChange={(next) => onChange(next as T)}
      aria-label={label}
      data-testid={testId}
      className="flex min-h-11 items-center justify-between gap-4 px-3 py-1"
    >
      <Menu.GroupLabel className="flex items-center gap-2 text-label text-ink-2">
        <span aria-hidden="true" className="[&_svg]:size-4">
          {icon}
        </span>
        {label}
      </Menu.GroupLabel>
      <div className="flex shrink-0 rounded-full bg-surface-sunken p-[3px]">
        {options.map((option) => (
          <Menu.RadioItem
            key={option.value}
            value={option.value}
            closeOnClick={false}
            data-testid={option.testId}
            lang={option.lang}
            className="relative flex min-h-7 min-w-8 items-center justify-center rounded-full px-3 text-label text-ink-3 data-checked:text-ink data-highlighted:outline-2 data-highlighted:outline-focus max-md:min-h-11 max-md:min-w-11"
          >
            {value === option.value && (
              <motion.span
                layoutId={reduced ? undefined : layoutId}
                transition={spring.snappy}
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-seg-on shadow-(--shadow-seg)"
              />
            )}
            <span className="relative">{option.label}</span>
          </Menu.RadioItem>
        ))}
      </div>
    </Menu.RadioGroup>
  )
}

export function LanguageMenuRow() {
  const { t } = useTranslation()
  const lang = useLang()
  return (
    <MenuSetting<Lang>
      testId="menu-language"
      icon={<Languages />}
      label={t("common.language")}
      value={lang}
      onChange={setLang}
      options={[
        {
          value: "zh-CN",
          label: t("common.langNames.zhCN"),
          lang: "zh-CN",
          testId: "lang-option-zh-CN",
        },
        { value: "en", label: t("common.langNames.en"), lang: "en", testId: "lang-option-en" },
      ]}
    />
  )
}

export function ThemeMenuRow() {
  const { t } = useTranslation()
  const theme = useTheme()
  const setTheme = useThemeStore((s) => s.setTheme)
  return (
    <MenuSetting<Theme>
      testId="menu-theme"
      icon={<SunMoon />}
      label={t("map.theme")}
      value={theme}
      onChange={setTheme}
      options={[
        { value: "light", label: t("common.theme.day"), testId: "theme-option-light" },
        { value: "dark", label: t("common.theme.night"), testId: "theme-option-dark" },
      ]}
    />
  )
}
