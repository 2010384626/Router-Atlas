import type { Me } from "@route-atlas/core"
import type { ComponentProps } from "react"
import { useTranslation } from "react-i18next"
import { initialOf } from "@/components/ui/avatarInitial"
import { cn } from "@/lib/utils"

export type AccountVariant = "portal" | "editor" | "mobile"

export function AccountTrigger({
  me,
  variant,
  ...props
}: ComponentProps<"button"> & { me: Me; variant: AccountVariant }) {
  const { t } = useTranslation()
  return (
    <button
      type="button"
      aria-label={`${t("auth.accountMenu")} · ${me.username}`}
      title={me.username ?? undefined}
      data-testid="account-menu-trigger"
      aria-haspopup="menu"
      className={cn(
        "relative inline-flex shrink-0 items-center gap-2 rounded-full text-label",
        variant === "portal"
          ? "portal-link portal-sign-in justify-center px-0! lg:ps-1! lg:pe-3!"
          : "justify-center hover:bg-surface-2",
        variant === "mobile"
          ? "glass size-11 shadow-(--shadow-panel)"
          : "h-9 max-md:min-h-11 max-md:min-w-11",
      )}
      {...props}
    >
      <span
        data-peer={me.color}
        aria-hidden="true"
        className="inline-grid size-8 place-items-center rounded-full bg-peer font-semibold text-on-peer"
      >
        {initialOf(me.nickname)}
      </span>
      {variant !== "mobile" && (
        <span
          className={cn(
            "hidden max-w-32 truncate",
            variant === "portal" ? "lg:inline" : "xl:inline",
          )}
        >
          {me.username}
        </span>
      )}
    </button>
  )
}
