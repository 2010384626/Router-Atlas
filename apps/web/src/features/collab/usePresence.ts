import type { HocuspocusProvider } from "@hocuspocus/provider"
import type { Me } from "@route-atlas/core"
import { useEffect, useMemo, useSyncExternalStore } from "react"
import type { AvatarGroupUser } from "@/components/ui/avatar"
import type { PeerInfo, PeerMaps } from "@/features/itinerary/types"
import { useTripUi } from "@/features/trip/uiStore"

type Awareness = NonNullable<HocuspocusProvider["awareness"]>
export interface PresenceSnapshot {
  users: AvatarGroupUser[]
  peers: PeerMaps
}

const EMPTY: PresenceSnapshot = { users: [], peers: { selections: {}, dragging: {} } }

function peerUser(value: unknown): AvatarGroupUser | null {
  if (!value || typeof value !== "object") return null
  const user = value as Partial<AvatarGroupUser>
  return typeof user.id === "string" &&
    user.id.length > 0 &&
    user.id.length <= 128 &&
    typeof user.name === "string" &&
    user.name.trim().length > 0 &&
    user.name.length <= 80 &&
    typeof user.color === "number" &&
    Number.isInteger(user.color) &&
    user.color >= 0 &&
    user.color < 8
    ? { id: user.id, name: user.name, color: user.color }
    : null
}

function sameUser(a: AvatarGroupUser | undefined, b: AvatarGroupUser) {
  return a?.id === b.id && a.name === b.name && a.color === b.color
}

function shareMap(next: Record<string, PeerInfo>, previous: Record<string, PeerInfo> = {}) {
  const keys = Object.keys(next)
  return keys.length === Object.keys(previous).length &&
    keys.every((key) => next[key] === previous[key])
    ? previous
    : next
}

/** Validate untrusted ephemeral state; deduplicate users, not their simultaneous selections. */
export function presenceSnapshot(
  states: ReadonlyMap<number, unknown>,
  selfId: string,
  previous: PresenceSnapshot = EMPTY,
): PresenceSnapshot {
  const users = new Map<string, AvatarGroupUser>()
  const selections: Record<string, PeerInfo> = Object.create(null)
  const dragging: Record<string, PeerInfo> = Object.create(null)
  // Stable priority when several people select the same place or share an identity across tabs.
  for (const [, value] of [...states].sort(([a], [b]) => a - b)) {
    if (!value || typeof value !== "object") continue
    const state = value as Record<string, unknown>
    const parsed = peerUser(state.user)
    if (!parsed || parsed.id === selfId) continue
    const old = previous.users.find((item) => item.id === parsed.id)
    const user = users.get(parsed.id) ?? (old && sameUser(old, parsed) ? old : parsed)
    users.set(user.id, user)
    const add = (map: Record<string, PeerInfo>, id: unknown) => {
      if (typeof id === "string" && id.length > 0 && id.length <= 128 && !map[id]) map[id] = user
    }
    add(selections, state.selectedStopId)
    add(dragging, state.draggingStopId)
  }
  const nextUsers = [...users.values()].sort((a, b) => a.id.localeCompare(b.id))
  const sharedUsers =
    nextUsers.length === previous.users.length &&
    nextUsers.every((user, i) => user === previous.users[i])
      ? previous.users
      : nextUsers
  const sharedSelections = shareMap(selections, previous.peers.selections)
  const sharedDragging = shareMap(dragging, previous.peers.dragging)
  const peers =
    sharedSelections === previous.peers.selections && sharedDragging === previous.peers.dragging
      ? previous.peers
      : { selections: sharedSelections, dragging: sharedDragging }
  return sharedUsers === previous.users && peers === previous.peers
    ? previous
    : { users: sharedUsers, peers }
}

export function createPresenceStore(awareness: Awareness | null, selfId: string) {
  let current = awareness ? presenceSnapshot(awareness.getStates(), selfId) : EMPTY
  return {
    getSnapshot: () => current,
    subscribe(listener: () => void) {
      if (!awareness) return () => {}
      const change = () => {
        const next = presenceSnapshot(awareness.getStates(), selfId, current)
        if (next !== current) {
          current = next
          listener()
        }
      }
      awareness.on("change", change)
      // Cover the render-to-subscription gap without resetting stable snapshot references.
      change()
      return () => awareness.off("change", change)
    },
  }
}

export function localPresence(
  me: Me,
  selectedStopId: string | null,
  draggingStopId: string | null,
) {
  return {
    user: { id: me.id, name: me.nickname, color: me.color },
    selectedStopId,
    draggingStopId,
  }
}

export function usePresence(provider: HocuspocusProvider | null, me: Me) {
  const awareness = provider?.awareness ?? null
  const store = useMemo(() => createPresenceStore(awareness, me.id), [awareness, me.id])
  const presence = useSyncExternalStore(store.subscribe, store.getSnapshot)
  const selectedStopId = useTripUi((state) => state.selectedStopId)
  const draggingStopId = useTripUi((state) => state.dragPreview?.stopId ?? null)

  useEffect(() => {
    awareness?.setLocalState(localPresence(me, selectedStopId, draggingStopId))
  }, [awareness, me, selectedStopId, draggingStopId])
  useEffect(
    () => () => {
      // Departed peers disappear immediately, not only after awareness' stale timeout.
      awareness?.setLocalState(null)
    },
    [awareness],
  )
  return presence
}
