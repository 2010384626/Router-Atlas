import type { Me, TripDetail } from "@route-atlas/core"
import { useState } from "react"
import type { AvatarGroupUser } from "@/components/ui/avatar"
import { queryClient } from "@/lib/query"
import { ShareDialog } from "./ShareDialog"
import { MobileMoreMenu, TopRightCluster } from "./TopRightCluster"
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
  return (
    <>
      {variant === "desktop" ? (
        <TopRightCluster peers={peers} {...actions} />
      ) : (
        <MobileMoreMenu peers={peers} {...actions} />
      )}
      {canShare && <ShareDialog detail={detail} me={me} open={sharing} onOpenChange={setSharing} />}
      <TransferDialog open={transferring} onOpenChange={setTransferring} />
    </>
  )
}
