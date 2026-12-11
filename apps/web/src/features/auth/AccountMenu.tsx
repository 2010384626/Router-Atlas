import type { Me } from "@route-atlas/core"
import { useMutation } from "@tanstack/react-query"
import { List, LogOut, PencilLine, Smartphone } from "lucide-react"
import { type ReactNode, useId, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { notify } from "@/components/ui/toaster"
import { LanguageMenuRow, ThemeMenuRow } from "@/features/collab/TopRightCluster"
import { errorCode } from "@/lib/api"
import { AccountTrigger, type AccountVariant } from "./AccountTrigger"
import { NicknameForm } from "./NicknameForm"
import { signOut } from "./session"

/** Shared across Portal and editor. The phone editor fits its share action in this same menu. */
export default function AccountMenu({
  me,
  variant,
  onTransfer,
  initiallyOpen = false,
  children,
}: {
  me: Me
  variant: AccountVariant
  onTransfer: () => void
  initiallyOpen?: boolean
  children?: ReactNode
}) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const id = useId()
  const [renaming, setRenaming] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const leave = useMutation({
    mutationFn: signOut,
    networkMode: "always",
    onSuccess: () => navigate("/", { replace: true }),
    onError: (error) => notify.message(t(`errors.${errorCode(error)}`)),
  })
  return (
    <>
      <DropdownMenu defaultOpen={initiallyOpen} defaultTriggerId={id}>
        <DropdownMenuTrigger
          id={id}
          render={
            <AccountTrigger ref={trigger} me={me} variant={variant} disabled={leave.isPending} />
          }
        />
        <DropdownMenuContent align="end" className="min-w-64">
          <div className="px-3 py-2">
            <p className="break-words text-heading text-ink">{me.nickname}</p>
            <p className="text-caption text-ink-2">{me.username}</p>
          </div>
          <DropdownMenuSeparator />
          {children}
          <DropdownMenuItem
            icon={<List />}
            data-testid="account-my-trips"
            onClick={() => navigate("/#my-trips")}
          >
            {t("home.myTrips")}
          </DropdownMenuItem>
          <DropdownMenuItem
            icon={<PencilLine />}
            data-testid="account-edit-nickname"
            onClick={() => setRenaming(true)}
          >
            {t("auth.editNickname")}
          </DropdownMenuItem>
          <DropdownMenuItem
            icon={<Smartphone />}
            data-testid="menu-continue-on-phone"
            onClick={onTransfer}
          >
            {t("common.continueOnPhone")}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <LanguageMenuRow />
          <ThemeMenuRow />
          <DropdownMenuSeparator />
          <DropdownMenuItem
            icon={<LogOut />}
            data-testid="account-sign-out"
            disabled={leave.isPending}
            onClick={() => leave.mutate()}
          >
            {t("auth.signOut")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Dialog open={renaming} onOpenChange={setRenaming}>
        <DialogContent finalFocus={trigger} data-testid="account-nickname-dialog">
          <DialogHeader>
            <DialogTitle>{t("auth.editNickname")}</DialogTitle>
          </DialogHeader>
          {renaming && <NicknameForm key={me.id} me={me} onSaved={() => setRenaming(false)} />}
        </DialogContent>
      </Dialog>
    </>
  )
}
