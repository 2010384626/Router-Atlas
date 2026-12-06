import { formatDistance, formatDuration } from "@route-atlas/core"
import {
  ArrowLeft,
  Bike,
  CalendarDays,
  Car,
  Check,
  ChevronRight,
  CircleCheck,
  Ellipsis,
  Footprints,
  Locate,
  Lock,
  Minus,
  Pencil,
  Plus,
  Redo2,
  Share2,
  Trash2,
  Undo2,
  X,
} from "lucide-react"
import { type ReactNode, useState } from "react"
import { useTranslation } from "react-i18next"
import { AuroraWandIcon } from "@/components/ui/aurora-icon"
import { Avatar, AvatarGroup, type AvatarGroupUser } from "@/components/ui/avatar"
import { BorderBeam } from "@/components/ui/border-beam"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHandle,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  dropdownMenuStyles,
} from "@/components/ui/dropdown-menu"
import { IconButton } from "@/components/ui/icon-button"
import { Input } from "@/components/ui/input"
import { LanguageToggle } from "@/components/ui/language-toggle"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  popoverStyles,
} from "@/components/ui/popover"
import { SegmentedControl } from "@/components/ui/segmented-control"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { notify, ToastView } from "@/components/ui/toaster"
import { Tooltip, tooltipStyles } from "@/components/ui/tooltip"
import { demoTrip } from "@/dev/fixtures/demoTrip"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/**
 * /dev/kit · 基础组件：每个组件的各个状态（悬停无法静态截取；禁用、加载、选中、打开等都直接摆出来）。
 * 弹层类组件同时给出"真实可交互"的触发按钮和"静态样张"（复用同一套样式，保证截图里能看到打开后的样子）。
 */

const K = "devkit.primitivesKit" as const

type TravelMode = "driving" | "walking" | "bicycling"

/** 演示用的协作者：示例行程里的两位 + 几个拉丁字母的名字（用来看英文首字与"+N"） */
const EXTRA_PEOPLE: AvatarGroupUser[] = [
  { id: "u-kai", name: "Kai", color: 5 },
  { id: "u-mia", name: "mia", color: 0 },
  { id: "u-noor", name: "Noor", color: 3 },
  { id: "u-ola", name: "Ola", color: 1 },
  { id: "u-ren", name: "Ren", color: 7 },
]

function KitCard({
  title,
  children,
  className,
  testId,
}: {
  title: string
  children: ReactNode
  className?: string
  testId?: string
}) {
  return (
    <div
      data-testid={testId}
      className={cn(
        "flex min-w-0 flex-col gap-4 rounded-lg border border-float-line bg-surface p-4 shadow-(--shadow-card)",
        className,
      )}
    >
      <h3 className="text-heading text-ink">{title}</h3>
      {children}
    </div>
  )
}

/** 一组演示的小标题 */
function KitLabel({ children }: { children: ReactNode }) {
  return <div className="text-caption text-ink-3">{children}</div>
}

function KitRow({ label, children }: { label?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      {label != null && <KitLabel>{label}</KitLabel>}
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

// ───────────────────────── 按钮 ─────────────────────────

const BUTTON_ROWS = [
  { variant: "primary", label: "primary", text: "share.button", icon: <Share2 /> },
  { variant: "tint", label: "tint", text: "itinerary.addDay", icon: <Plus /> },
  { variant: "secondary", label: "secondary", text: "common.cancel", icon: null },
  { variant: "text", label: "text", text: "common.more", icon: null },
  { variant: "danger", label: "danger", text: "common.delete", icon: <Trash2 /> },
  { variant: "danger-text", label: "dangerText", text: "share.resetLinks", icon: null },
] as const

function ButtonsCard() {
  const { t } = useTranslation()
  const states = [t(`${K}.state.default`), t(`${K}.state.disabled`), t(`${K}.state.loading`)]
  return (
    <KitCard title={t(`${K}.buttons`)} testId="kit-buttons">
      <div className="grid grid-cols-3 items-center justify-start gap-x-3 gap-y-2 md:grid-cols-[auto_repeat(3,max-content)]">
        <span className="max-md:hidden" />
        {states.map((state) => (
          <KitLabel key={state}>{state}</KitLabel>
        ))}
        {BUTTON_ROWS.map((row) => (
          <div key={row.variant} className="contents">
            <span className="col-span-3 pt-1 text-caption text-ink-2 md:col-span-1 md:pt-0">
              {t(`${K}.variant.${row.label}`)}
            </span>
            <Button variant={row.variant}>
              {row.icon}
              {t(row.text)}
            </Button>
            <Button variant={row.variant} disabled>
              {row.icon}
              {t(row.text)}
            </Button>
            <Button variant={row.variant} loading>
              {row.icon}
              {t(row.text)}
            </Button>
          </div>
        ))}
      </div>
      <KitRow label={t(`${K}.sizes`)}>
        <Button variant="primary" size="sm">
          {t("home.newTrip")}
        </Button>
        <Button variant="primary" size="md">
          {t("home.newTrip")}
        </Button>
        <Button variant="primary" size="lg">
          {t("home.newTrip")}
        </Button>
        <span className="text-caption text-ink-3">32 · 36 · 48</span>
      </KitRow>
    </KitCard>
  )
}

function IconButtonsCard() {
  const { t } = useTranslation()
  return (
    <KitCard title={t(`${K}.iconButtons`)} testId="kit-icon-buttons">
      <KitRow label={`${t(`${K}.variant.ghost`)} · 28 · 32 · 36`}>
        <IconButton size="sm" label={t("a11y.moreActions")}>
          <Ellipsis />
        </IconButton>
        <IconButton label={t("common.undo")}>
          <Undo2 />
        </IconButton>
        <IconButton size="control" label={t("a11y.zoomIn")}>
          <Plus />
        </IconButton>
        <IconButton label={t("common.redo")} disabled>
          <Redo2 />
        </IconButton>
        <span className="text-caption text-ink-3">{t(`${K}.state.disabled`)}</span>
      </KitRow>
      <KitRow label={t(`${K}.variant.tint`)}>
        <IconButton variant="tint" size="sm" label={t("itinerary.addDay")}>
          <Plus />
        </IconButton>
        <IconButton variant="tint" label={t("itinerary.addDay")}>
          <Plus />
        </IconButton>
        <IconButton variant="tint" label={t("itinerary.addDay")} disabled>
          <Plus />
        </IconButton>
      </KitRow>
      <KitRow label={`${t(`${K}.variant.glass`)} · 36 · 44`}>
        <div className="flex items-center gap-3 rounded-md bg-map-land p-3">
          <IconButton variant="glass" size="control" label={t("a11y.locate")}>
            <Locate />
          </IconButton>
          <IconButton variant="glass" size="float" label={t("a11y.backHome")}>
            <ArrowLeft />
          </IconButton>
          <ThemeToggle variant="glass" size="float" />
        </div>
        <ThemeToggle />
      </KitRow>
    </KitCard>
  )
}

// ───────────────────────── 分段控件、标签页 ─────────────────────────

function SelectionCard() {
  const { t } = useTranslation()
  const [mode, setMode] = useState<TravelMode>("walking")
  const [mode2, setMode2] = useState<TravelMode>("driving")
  const [role, setRole] = useState<"edit" | "view">("edit")
  const modeOptions = [
    {
      value: "driving",
      icon: <Car aria-hidden="true" />,
      ariaLabel: t("itinerary.mode.driving"),
      testId: "kit-mode-driving",
    },
    {
      value: "walking",
      icon: <Footprints aria-hidden="true" />,
      ariaLabel: t("itinerary.mode.walking"),
      testId: "kit-mode-walking",
    },
    {
      value: "bicycling",
      icon: <Bike aria-hidden="true" />,
      ariaLabel: t("itinerary.mode.bicycling"),
      testId: "kit-mode-bicycling",
    },
  ] as const
  return (
    <KitCard title={t(`${K}.selection`)} testId="kit-selection">
      <KitRow label={`${t("a11y.travelMode")} · 28`}>
        <SegmentedControl
          size="sm"
          aria-label={t("a11y.travelMode")}
          value={mode}
          onValueChange={setMode}
          options={[...modeOptions]}
          data-testid="kit-seg-mode"
        />
        <SegmentedControl
          size="sm"
          aria-label={t("a11y.travelMode")}
          value="walking"
          onValueChange={() => {}}
          options={modeOptions.map((option) => ({ ...option, testId: undefined }))}
          data-testid="kit-seg-mode-disabled"
          disabled
        />
        <span className="text-caption text-ink-3">{t(`${K}.state.disabled`)}</span>
      </KitRow>
      <KitRow label={`${t("share.button")} · 36`}>
        <SegmentedControl
          aria-label={t("share.button")}
          value={role}
          onValueChange={setRole}
          options={[
            { value: "edit", label: t("share.canEdit"), testId: "kit-role-edit" },
            { value: "view", label: t("share.viewOnly"), testId: "kit-role-view" },
          ]}
          data-testid="kit-seg-role"
        />
        <SegmentedControl
          aria-label={t("a11y.travelMode")}
          value={mode2}
          onValueChange={setMode2}
          options={modeOptions.map((option) => ({
            ...option,
            label: t(`itinerary.mode.${option.value}`),
            ariaLabel: undefined,
            testId: `${option.testId}-labeled`,
          }))}
          data-testid="kit-seg-mode-labeled"
        />
      </KitRow>
      <KitRow label={t("common.language")}>
        <LanguageToggle />
      </KitRow>
      <Tabs defaultValue="d1" className="flex flex-col gap-3">
        <TabsList aria-label={t("devkit.sections.itinerary")} className="self-start">
          <TabsTrigger value="d1">{t("common.dayN", { n: 1 })}</TabsTrigger>
          <TabsTrigger value="d2">{t("common.dayN", { n: 2 })}</TabsTrigger>
          <TabsTrigger value="pool">{t("itinerary.pool")}</TabsTrigger>
        </TabsList>
        <TabsContent value="d1" className="text-body text-ink-2">
          {t("itinerary.emptyDay")}
        </TabsContent>
        <TabsContent value="d2" className="text-body text-ink-2">
          {t("optimize.disabledHint")}
        </TabsContent>
        <TabsContent value="pool" className="text-body text-ink-2">
          {t("itinerary.emptyPool")}
        </TabsContent>
      </Tabs>
    </KitCard>
  )
}

// ───────────────────────── 开关、输入框 ─────────────────────────

function SwitchRow({
  label,
  icon,
  ...props
}: {
  label: string
  icon?: ReactNode
  defaultChecked?: boolean
  disabled?: boolean
}) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: Switch 渲染的是原生 button，被外层 label 包住即关联
    <label className="flex min-h-9 items-center justify-between gap-3 text-label text-ink">
      <span className="inline-flex items-center gap-2">
        {icon}
        {label}
      </span>
      <Switch {...props} />
    </label>
  )
}

function FormsCard() {
  const { t } = useTranslation()
  const note = demoTrip.days[0]?.stops[1]?.note ?? ""
  return (
    <KitCard title={t(`${K}.forms`)} testId="kit-forms">
      <div className="grid gap-x-6 gap-y-1 md:grid-cols-2">
        <SwitchRow
          label={t("itinerary.keepStart")}
          icon={<Lock className="size-3.5 text-ink-3" aria-hidden="true" />}
          defaultChecked
        />
        <SwitchRow
          label={t("itinerary.keepEnd")}
          icon={<Lock className="size-3.5 text-ink-3" aria-hidden="true" />}
        />
        <SwitchRow label={`${t("nav.remember")} · ${t(`${K}.state.disabled`)}`} disabled />
        <SwitchRow
          label={`${t("nav.remember")} · ${t(`${K}.state.disabled`)}`}
          defaultChecked
          disabled
        />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor="kit-input-name" className="text-caption text-ink-2">
            {t("home.newTripDialog.name")}
          </label>
          <Input id="kit-input-name" lang="zh-CN" defaultValue={demoTrip.title} />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor="kit-input-city" className="text-caption text-ink-2">
            {t("home.newTripDialog.city")}
          </label>
          <Input id="kit-input-city" placeholder={t("home.newTripDialog.cityPlaceholder")} />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor="kit-input-link" className="text-caption text-ink-2">
            {t(`${K}.state.readOnly`)}
          </label>
          <Input id="kit-input-link" readOnly value="https://route-atlas.app/join/7Kq2mX" />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor="kit-input-disabled" className="text-caption text-ink-2">
            {t(`${K}.state.disabled`)}
          </label>
          <Input id="kit-input-disabled" disabled placeholder={t("share.myName")} />
        </div>
      </div>
      <div className="grid gap-3 rounded-md bg-day-tint p-3 md:grid-cols-2" data-day={0}>
        <Textarea
          aria-label={t("itinerary.notePlaceholder")}
          placeholder={t("itinerary.notePlaceholder")}
        />
        <Textarea
          aria-label={t("itinerary.notePlaceholder")}
          lang="zh-CN"
          defaultValue={note}
          rows={2}
        />
      </div>
    </KitCard>
  )
}

// ───────────────────────── 菜单、弹层、提示 ─────────────────────────

function DayMenuItems({
  mode,
  onModeChange,
}: {
  mode: TravelMode
  onModeChange: (mode: TravelMode) => void
}) {
  const { t } = useTranslation()
  return (
    <>
      <DropdownMenuItem icon={<Pencil />} data-testid="kit-menu-rename">
        {t("itinerary.dayMenu.rename")}
      </DropdownMenuItem>
      <DropdownMenuItem icon={<CalendarDays />} data-testid="kit-menu-date">
        {t("itinerary.dayMenu.setDate")}
      </DropdownMenuItem>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger icon={<Car />} data-testid="kit-menu-mode">
          {t("itinerary.dayMenu.travelMode")}
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuRadioGroup
            value={mode}
            onValueChange={(value) => onModeChange(value as TravelMode)}
          >
            <DropdownMenuRadioItem value="driving" icon={<Car />}>
              {t("itinerary.mode.driving")}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="walking" icon={<Footprints />}>
              {t("itinerary.mode.walking")}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="bicycling" icon={<Bike />}>
              {t("itinerary.mode.bicycling")}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
      <DropdownMenuItem icon={<AuroraWandIcon />} data-testid="kit-menu-optimize">
        {t("itinerary.dayMenu.optimize")}
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem icon={<Trash2 />} variant="danger" data-testid="kit-menu-delete">
        {t("itinerary.dayMenu.delete")}
      </DropdownMenuItem>
    </>
  )
}

/** 菜单的静态样张：同一套样式；"出行方式"为高亮且子菜单打开的状态（单选，当前项带对勾） */
function StaticMenu() {
  const { t } = useTranslation()
  const item = (icon: ReactNode, text: string, extra?: string) => (
    <div className={cn(dropdownMenuStyles.item, extra)}>
      <span data-slot="icon" className={dropdownMenuStyles.icon}>
        {icon}
      </span>
      <span className="flex-1">{text}</span>
    </div>
  )
  return (
    <div className="flex flex-wrap items-start gap-1">
      <div className={cn(dropdownMenuStyles.popup, "w-fit")}>
        {item(<Pencil />, t("itinerary.dayMenu.rename"))}
        {item(<CalendarDays />, t("itinerary.dayMenu.setDate"))}
        <div data-highlighted="" className={dropdownMenuStyles.item}>
          <span data-slot="icon" className={dropdownMenuStyles.icon}>
            <Car />
          </span>
          <span className="flex-1">{t("itinerary.dayMenu.travelMode")}</span>
          <ChevronRight className="-me-1 size-4 shrink-0 text-ink-3" />
        </div>
        {item(<AuroraWandIcon />, t("itinerary.dayMenu.optimize"))}
        <div className={dropdownMenuStyles.separator} />
        {item(<Trash2 />, t("itinerary.dayMenu.delete"), dropdownMenuStyles.danger)}
      </div>
      <div className={cn(dropdownMenuStyles.popup, "w-fit md:mt-[72px]")}>
        {(["driving", "walking", "bicycling"] as const).map((value) => (
          <div key={value} className={dropdownMenuStyles.item}>
            <span data-slot="icon" className={dropdownMenuStyles.icon}>
              {value === "driving" ? <Car /> : value === "walking" ? <Footprints /> : <Bike />}
            </span>
            <span className="flex-1">{t(`itinerary.mode.${value}`)}</span>
            <span className="ms-2 grid size-4 place-items-center text-brand-text">
              {value === "walking" && <Check className="size-4" strokeWidth={2.5} />}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** 静态样张的底：铺 --bg，让白色弹层的轮廓和阴影看得出来 */
function StaticStage({ children, className }: { children: ReactNode; className?: string }) {
  const { t } = useTranslation()
  return (
    <div className="flex min-w-0 flex-col gap-2" aria-hidden="true">
      <KitLabel>{t(`${K}.staticPreview`)}</KitLabel>
      <div className={cn("flex flex-wrap items-start gap-4 rounded-md bg-bg p-4", className)}>
        {children}
      </div>
    </div>
  )
}

function OverlaysCard() {
  const { t } = useTranslation()
  const [mode, setMode] = useState<TravelMode>("walking")
  return (
    <KitCard title={t(`${K}.overlays`)} testId="kit-overlays" className="lg:col-span-2">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-4">
          <KitRow label={t(`${K}.menuOpen`)}>
            <DropdownMenu>
              <DropdownMenuTrigger
                data-testid="kit-menu-trigger"
                render={<IconButton label={t("a11y.moreActions")} />}
              >
                <Ellipsis />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DayMenuItems mode={mode} onModeChange={setMode} />
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger
                data-testid="kit-menu-trigger-text"
                render={<Button variant="secondary" />}
              >
                {t("itinerary.stopMenu.moveTo")}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {demoTrip.days.map((day, index) => (
                  <DropdownMenuItem
                    key={day.id}
                    icon={<span data-day={day.color} className="size-2.5 rounded-full bg-day" />}
                  >
                    {t("common.dayN", { n: index + 1 })}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuItem
                  icon={<span className="size-2.5 rounded-full border-2 border-ink-3" />}
                >
                  {t("itinerary.pool")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </KitRow>
          <KitRow label={t(`${K}.popoverOpen`)}>
            <Popover>
              <PopoverTrigger
                data-testid="kit-popover-trigger"
                render={<Button variant="secondary" />}
              >
                {t(`${K}.popoverOpen`)}
              </PopoverTrigger>
              <PopoverContent arrow className="w-[260px]">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <PopoverTitle>{t("nav.chooserTitle")}</PopoverTitle>
                    <PopoverDescription>{t("nav.qrHint")}</PopoverDescription>
                  </div>
                  <SwitchRow label={t("nav.remember")} />
                </div>
              </PopoverContent>
            </Popover>
          </KitRow>
          <KitRow label={t(`${K}.hoverHint`)}>
            <div className="flex items-center gap-1">
              <Tooltip content={t("a11y.zoomIn")}>
                <IconButton label={t("a11y.zoomIn")} data-testid="kit-tooltip-trigger">
                  <Plus />
                </IconButton>
              </Tooltip>
              <Tooltip content={t("a11y.zoomOut")}>
                <IconButton label={t("a11y.zoomOut")}>
                  <Minus />
                </IconButton>
              </Tooltip>
              <Tooltip content={t("optimize.disabledHint")} side="bottom">
                <IconButton label={t("itinerary.dayMenu.optimize")}>
                  <AuroraWandIcon />
                </IconButton>
              </Tooltip>
            </div>
          </KitRow>
        </div>
        <StaticStage className="flex-col">
          <StaticMenu />
          <div className="flex flex-wrap items-start gap-4">
            <div className={cn(popoverStyles.popup, "relative mt-1.5 w-[240px]")}>
              <span data-side="bottom" className={cn(popoverStyles.arrow, "absolute left-6")} />
              <div className="flex flex-col gap-1">
                <div className="text-heading text-ink">{t("nav.chooserTitle")}</div>
                <div className="text-caption text-ink-2">{t("nav.qrHint")}</div>
              </div>
            </div>
            <div className="flex flex-col items-start gap-2">
              <span className={cn(tooltipStyles.popup, "rounded-full")}>
                {t("nav.goWith", { app: t("nav.apps.amap") })}
              </span>
              <span className={cn(tooltipStyles.popup, "max-w-[140px] rounded-md")}>
                {t("optimize.disabledHint")}
              </span>
            </div>
          </div>
        </StaticStage>
      </div>
    </KitCard>
  )
}

// ───────────────────────── 对话框、抽屉 ─────────────────────────

function SheetsCard() {
  const { t } = useTranslation()
  const day = t("common.dayN", { n: 2 })
  return (
    <KitCard title={t(`${K}.sheets`)} testId="kit-sheets">
      <KitRow>
        <Dialog>
          <DialogTrigger data-testid="kit-dialog-trigger" render={<Button variant="secondary" />}>
            {t(`${K}.dialogOpen`)}
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("itinerary.dayMenu.delete")}</DialogTitle>
              <DialogDescription>
                {t("itinerary.deleteDayConfirm", { day, count: 4 })}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="secondary" />}>
                {t("common.cancel")}
              </DialogClose>
              <DialogClose render={<Button variant="danger" />}>{t("common.delete")}</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Drawer>
          <DrawerTrigger data-testid="kit-drawer-trigger" render={<Button variant="secondary" />}>
            {t(`${K}.drawerOpen`)}
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHandle />
            <div className="flex flex-col gap-4 px-4 pt-2 pb-4">
              <div className="flex flex-col gap-1">
                <DrawerTitle>{t("nav.chooserTitle")}</DrawerTitle>
                <DrawerDescription>{t("nav.inAppBrowser")}</DrawerDescription>
              </div>
              <div className="flex flex-col">
                {(["amap", "baidu", "tencent"] as const).map((app) => (
                  <div key={app} className="flex h-14 items-center rounded-md px-3 text-heading">
                    {t(`nav.apps.${app}`)}
                  </div>
                ))}
              </div>
              <SwitchRow label={t("nav.remember")} />
              <DrawerClose render={<Button variant="secondary" />}>{t("common.close")}</DrawerClose>
            </div>
          </DrawerContent>
        </Drawer>
      </KitRow>
      <StaticStage className="bg-scrim">
        <div className="relative mx-auto flex w-full max-w-[440px] flex-col gap-4 rounded-lg border border-float-line bg-surface p-6 shadow-(--shadow-pop)">
          <IconButton
            label={t("common.close")}
            tabIndex={-1}
            className="absolute top-5 right-5 max-md:top-4 max-md:right-3"
          >
            <X />
          </IconButton>
          <div className="flex flex-col gap-1 pe-10">
            <div className="text-title text-ink">{t("itinerary.dayMenu.delete")}</div>
            <div className="text-body text-ink-2">
              {t("itinerary.deleteDayConfirm", { day, count: 1 })}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
            <Button variant="secondary" tabIndex={-1}>
              {t("common.cancel")}
            </Button>
            <Button variant="danger" tabIndex={-1}>
              {t("common.delete")}
            </Button>
          </div>
        </div>
      </StaticStage>
    </KitCard>
  )
}

// ───────────────────────── Toast ─────────────────────────

function ToastsCard() {
  const { t } = useTranslation()
  const lang = useLang()
  const day = t("common.dayN", { n: 2 })
  const optimizedText = t("optimize.success", {
    distance: formatDistance(lang, 4200),
    duration: formatDuration(lang, 28 * 60),
  })
  const undoToast = () => notify.message(t("optimize.undone"))
  return (
    <KitCard title={t(`${K}.toasts`)} testId="kit-toasts">
      <KitRow>
        <Button
          variant="secondary"
          data-testid="kit-toast-plain"
          onClick={() => notify.message(t("itinerary.addedToPool"))}
        >
          {t(`${K}.toast.plain`)}
        </Button>
        <Button
          variant="secondary"
          data-testid="kit-toast-success"
          onClick={() => notify.success(t("share.linkCopied"))}
        >
          {t(`${K}.toast.success`)}
        </Button>
        <Button
          variant="secondary"
          data-testid="kit-toast-undo"
          onClick={() => notify.undo(t("itinerary.added", { day }), undoToast)}
        >
          {t(`${K}.toast.undo`)}
        </Button>
        <Button
          variant="secondary"
          data-testid="kit-toast-optimized"
          onClick={() => notify.optimized(optimizedText, undoToast)}
        >
          {t(`${K}.toast.optimized`)}
        </Button>
      </KitRow>
      <StaticStage className="flex-col gap-2">
        <ToastView
          testId="kit-toast-preview"
          className="mx-0"
          text={t("itinerary.added", { day })}
          onUndo={() => {}}
        />
        <ToastView
          testId="kit-toast-preview"
          className="mx-0"
          text={t("share.linkCopied")}
          icon={<CircleCheck className="text-success" />}
        />
        <ToastView
          testId="kit-toast-preview"
          className="mx-0"
          text={optimizedText}
          icon={<AuroraWandIcon />}
          onUndo={() => {}}
        />
        <ToastView
          testId="kit-toast-preview"
          className="mx-0 max-w-[200px]"
          text={t("trip.offlineToast")}
        />
      </StaticStage>
    </KitCard>
  )
}

// ───────────────────────── 头像、骨架、流光 ─────────────────────────

function AvatarsCard() {
  const { t } = useTranslation()
  const [people, setPeople] = useState<AvatarGroupUser[]>(() => [
    ...demoTrip.peers,
    ...EXTRA_PEOPLE.slice(0, 3),
  ])
  const pool = [...demoTrip.peers, ...EXTRA_PEOPLE]
  const next = pool.find((person) => !people.some((p) => p.id === person.id))
  const me = demoTrip.me
  return (
    <KitCard title={t(`${K}.avatars`)} testId="kit-avatars">
      <KitRow label={`${t(`${K}.sizes`)} · 16 · 14 · 30 · 36`}>
        <div className="flex items-center gap-3" lang="zh-CN">
          <Avatar name={me.name} color={me.color} size="xs" />
          <Avatar name={me.name} color={me.color} size="sm" />
          <Avatar name={me.name} color={me.color} />
          <Avatar name={me.name} color={me.color} size="lg" />
        </div>
        <div className="flex items-center gap-3">
          <Avatar name="Kai" color={5} size="xs" />
          <Avatar name="Kai" color={5} size="sm" />
          <Avatar name="Kai" color={5} />
          <Avatar name="Kai" color={5} size="lg" />
        </div>
      </KitRow>
      <KitRow label={t("a11y.collaborators")}>
        <div
          className="glass flex h-12 items-center rounded-full px-2 shadow-(--shadow-panel)"
          lang="zh-CN"
        >
          <AvatarGroup users={people} />
        </div>
        <AvatarGroup users={people.slice(0, 2)} />
      </KitRow>
      <KitRow>
        <Button
          variant="tint"
          size="sm"
          disabled={!next}
          data-testid="kit-peer-join"
          onClick={() => next && setPeople((list) => [...list, next])}
        >
          <Plus />
          {t(`${K}.peerJoin`)}
        </Button>
        <Button
          variant="text"
          size="sm"
          disabled={people.length === 0}
          data-testid="kit-peer-leave"
          onClick={() => setPeople((list) => list.slice(0, -1))}
        >
          {t(`${K}.peerLeave`)}
        </Button>
      </KitRow>
    </KitCard>
  )
}

function SkeletonBeamCard() {
  const { t } = useTranslation()
  const [run, setRun] = useState(0)
  return (
    <KitCard title={`${t(`${K}.skeleton`)} · ${t(`${K}.beam`)}`} testId="kit-skeleton-beam">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-14 w-full" />
        <div className="flex h-6 items-center ps-[74px]">
          <Skeleton className="h-3 w-14 rounded-full" />
        </div>
      </div>
      <KitRow label={t(`${K}.beam`)}>
        <span className="relative inline-flex h-8 items-center gap-1.5 rounded-full bg-surface ps-2.5 pe-3 text-label text-ink shadow-(--shadow-seg)">
          <AuroraWandIcon className="size-3.5" />
          {t("optimize.running")}
          <BorderBeam />
        </span>
      </KitRow>
      <KitRow label={t(`${K}.beamOnce`)}>
        <div className="flex w-full flex-wrap items-center gap-3 rounded-md bg-map-land p-3">
          <span className="glass relative flex h-11 min-w-0 flex-1 basis-60 items-center rounded-full px-4 text-body text-ink-3 shadow-(--shadow-panel)">
            <span className="ellipsis">{t("search.placeholder")}</span>
            <BorderBeam key={run} iterations={1} />
          </span>
          <Button
            variant="secondary"
            size="sm"
            data-testid="kit-beam-replay"
            onClick={() => setRun((n) => n + 1)}
          >
            {t(`${K}.replay`)}
          </Button>
        </div>
      </KitRow>
    </KitCard>
  )
}

export function PrimitivesSection() {
  return (
    <div data-testid="kit-primitives" className="grid items-start gap-4 lg:grid-cols-2">
      <ButtonsCard />
      <IconButtonsCard />
      <SelectionCard />
      <FormsCard />
      <OverlaysCard />
      <SheetsCard />
      <ToastsCard />
      <AvatarsCard />
      <SkeletonBeamCard />
    </div>
  )
}
