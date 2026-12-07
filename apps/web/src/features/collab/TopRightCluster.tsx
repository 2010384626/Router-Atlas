import { Ellipsis, House, Languages, Share, Smartphone, SunMoon } from "lucide-react"
import type { ReactNode } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { AvatarGroup, type AvatarGroupUser } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  type DropdownMenuItemProps,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { IconButton } from "@/components/ui/icon-button"
import { LanguageToggle } from "@/components/ui/language-toggle"
import { SegmentedControl } from "@/components/ui/segmented-control"
import { setLang, useLang } from "@/lib/i18n"
import { type Theme, useTheme, useThemeStore } from "@/lib/theme"
import { cn } from "@/lib/utils"

interface CollaborationActions {
  canShare?: boolean
  onShare?: () => void
  onTransfer?: () => void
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

/**
 * 菜单里带分段控件的一行：左边是名称，右边是控件。
 * 整行是一个菜单项：键盘高亮后回车 / 空格在两个值之间切换；鼠标可以直接点控件的某一段。
 * 点在控件上时只由控件处理，整行不再切换一次（否则会抵消）。菜单保持打开，方便看到切换结果。
 */
function SwitchMenuRow({
  label,
  icon,
  onToggle,
  control,
  ...props
}: Omit<DropdownMenuItemProps, "onClick" | "closeOnClick" | "children"> & {
  label: string
  icon: ReactNode
  onToggle: () => void
  control: ReactNode
}) {
  return (
    <DropdownMenuItem
      icon={icon}
      label={label}
      closeOnClick={false}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("[data-row-control]")) return
        onToggle()
      }}
      {...props}
    >
      <span className="flex items-center justify-between gap-4">
        <span>{label}</span>
        <span data-row-control="" className="flex">
          {control}
        </span>
      </span>
    </DropdownMenuItem>
  )
}

function LanguageMenuRow() {
  const { t } = useTranslation()
  const lang = useLang()
  return (
    <SwitchMenuRow
      data-testid="menu-language"
      icon={<Languages />}
      label={t("common.language")}
      onToggle={() => setLang(lang === "en" ? "zh-CN" : "en")}
      control={<LanguageToggle />}
    />
  )
}

function ThemeMenuRow() {
  const { t } = useTranslation()
  const theme = useTheme()
  const setTheme = useThemeStore((s) => s.setTheme)
  return (
    <SwitchMenuRow
      data-testid="menu-theme"
      icon={<SunMoon />}
      label={t("map.theme")}
      onToggle={() => setTheme(theme === "dark" ? "light" : "dark")}
      control={
        <SegmentedControl<Theme>
          size="sm"
          value={theme}
          onValueChange={setTheme}
          aria-label={t("map.theme")}
          data-testid="theme-segmented"
          options={[
            { value: "light", label: t("common.theme.day"), testId: "theme-option-light" },
            { value: "dark", label: t("common.theme.night"), testId: "theme-option-dark" },
          ]}
        />
      }
    />
  )
}
