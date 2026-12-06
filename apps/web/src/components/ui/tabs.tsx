import { Tabs as BaseTabs } from "@base-ui/react/tabs"
import { motion } from "motion/react"
import { type ComponentProps, createContext, useContext, useId } from "react"
import { spring } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * 标签页（Base UI Tabs）。外观与分段控件一致：--surface-sunken 胶囊轨道 + 浮起的选中块
 * （--seg-on、--shadow-seg，spring.snappy 滑动）。键盘：方向键在标签之间移动。
 */
export const Tabs = BaseTabs.Root

const TabsThumbContext = createContext<string>("tabs-thumb")

export type TabsListProps = Omit<ComponentProps<typeof BaseTabs.List>, "className"> & {
  /** sm：高 28；md：高 36（默认） */
  size?: "sm" | "md"
  className?: string
}

export function TabsList({ size = "md", className, children, ...props }: TabsListProps) {
  const layoutId = `tabs-thumb-${useId()}`
  return (
    <TabsThumbContext.Provider value={layoutId}>
      <BaseTabs.List
        data-testid="tabs-list"
        data-size={size}
        className={cn(
          "group/tabs inline-flex shrink-0 items-stretch rounded-full bg-surface-sunken p-[3px]",
          size === "sm" ? "h-7" : "h-9",
          className,
        )}
        {...props}
      >
        {children}
      </BaseTabs.List>
    </TabsThumbContext.Provider>
  )
}

export type TabsTriggerProps = Omit<ComponentProps<typeof BaseTabs.Tab>, "className" | "render"> & {
  className?: string
}

export function TabsTrigger({ className, children, ...props }: TabsTriggerProps) {
  const layoutId = useContext(TabsThumbContext)
  return (
    <BaseTabs.Tab
      data-testid="tabs-trigger"
      className={cn(
        "relative inline-flex select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4",
        "text-label font-semibold text-ink-3 transition-colors duration-200 ease-ra",
        "group-data-[size=sm]/tabs:px-3 [&_svg]:size-4",
        "hover:text-ink-2 data-active:text-ink data-disabled:pointer-events-none data-disabled:opacity-40",
        "max-md:min-w-11 max-md:after:absolute max-md:after:inset-x-0 max-md:after:-inset-y-[7px] max-md:after:content-['']",
        "max-md:group-data-[size=sm]/tabs:after:-inset-y-[11px]",
        className,
      )}
      render={(buttonProps, state) => (
        <button type="button" {...buttonProps}>
          {state.active && (
            <motion.span
              layoutId={layoutId}
              transition={spring.snappy}
              aria-hidden="true"
              className="absolute inset-0 bg-seg-on shadow-(--shadow-seg)"
              style={{ borderRadius: 999 }}
            />
          )}
          <span className="relative inline-flex items-center gap-1.5">{buttonProps.children}</span>
        </button>
      )}
      {...props}
    >
      {children}
    </BaseTabs.Tab>
  )
}

export type TabsContentProps = Omit<ComponentProps<typeof BaseTabs.Panel>, "className"> & {
  className?: string
}

export function TabsContent({ className, ...props }: TabsContentProps) {
  return <BaseTabs.Panel data-testid="tabs-content" className={cn(className)} {...props} />
}
