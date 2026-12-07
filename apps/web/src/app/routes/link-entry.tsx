import { LinkEntryPage } from "@/features/collab/LinkEntryPage"

export function JoinRoute() {
  return <LinkEntryPage kind="join" />
}

export function TransferRoute() {
  return <LinkEntryPage kind="transfer" />
}
