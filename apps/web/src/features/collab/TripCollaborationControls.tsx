import type { Me, TripDetail } from "@route-atlas/core"
import { LogIn } from "lucide-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Link, useLocation } from "react-router"
import type { AvatarGroupUser } from "@/components/ui/avatar"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import AccountMenu from "@/features/auth/AccountMenu"
import { authHref } from "@/features/auth/navigation"
import { queryClient } from "@/lib/query"
import { ShareDialog } from "./ShareDialog"
import { MobileCollaborationItems, MobileMoreMenu, TopRightCluster } from "./TopRightCluster"
import { TransferDialog } from "./TransferDialog"

export function TripCollaborationControls({
  detail,
  me,
  peers,
  variant,
}: {
  detail: TripDetail
  me: Me
  peers: AvatarGroupUser[]
  variant: "desktop" | "mobile"
}) {
  const { t } = useTranslation()
  const location = useLocation()
  const [sharing, setSharing] = useState(false)
  const [transferring, setTransferring] = useState(false)
  const canShare = detail.role !== "viewer" && !!detail.editUrl && !!detail.viewUrl
  const actions = {
    canShare,
    onShare: () => {
      setSharing(true)
      // Another owner session can rotate both invitations; opening must not serve stale links.
      void queryClient.invalidateQueries({ queryKey: ["trip", detail.id] })
    },
    onTransfer: () => setTransferring(true),
  }
  const isAccount = !me.isGuest && !!me.username
  // Some touch browsers activate links without moving focus. Commit the debounced input to Yjs
  // before the route unmounts; y-indexeddb retains it even when the socket is not yet synced.
  const commitDraft = () => {
    const field = document.activeElement
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.blur()
  }
  const authPath = authHref(location)
  return (
    <>
      {variant === "desktop" ? (
        <TopRightCluster
          peers={peers}
          {...actions}
          account={
            isAccount ? (
              <AccountMenu me={me} variant="editor" onTransfer={actions.onTransfer} />
            ) : (
              <Link
                to={authPath}
                onClick={commitDraft}
                data-testid="trip-sign-in"
                className="inline-flex min-h-8 shrink-0 items-center rounded-full px-3 text-label text-brand-text hover:bg-brand-tint"
              >
                {t("home.signIn")}
              </Link>
            )
          }
        />
      ) : isAccount ? (
        <AccountMenu me={me} variant="mobile" onTransfer={actions.onTransfer}>
          <MobileCollaborationItems peers={peers} canShare={canShare} onShare={actions.onShare} />
        </AccountMenu>
      ) : (
        <MobileMoreMenu
          peers={peers}
          {...actions}
          account={
            <DropdownMenuItem
              icon={<LogIn />}
              render={<Link to={authPath} onClick={commitDraft} />}
              data-testid="trip-sign-in"
            >
              {t("home.signIn")}
            </DropdownMenuItem>
          }
        />
      )}
      {canShare && <ShareDialog detail={detail} me={me} open={sharing} onOpenChange={setSharing} />}
      <TransferDialog open={transferring} onOpenChange={setTransferring} />
    </>
  )
}
