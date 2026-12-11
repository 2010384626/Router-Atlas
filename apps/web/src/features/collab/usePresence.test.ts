import { describe, expect, it, vi } from "vitest"
import { Awareness, applyAwarenessUpdate, encodeAwarenessUpdate } from "y-protocols/awareness"
import * as Y from "yjs"
import { createPresenceStore, localPresence, presenceSnapshot } from "./usePresence"

const a = { id: "a", name: "Alice", color: 2 }
const b = { id: "b", name: "Bao", color: 3 }
const state = (
  user: typeof a,
  selectedStopId: string | null = null,
  draggingStopId: string | null = null,
) => ({ user, selectedStopId, draggingStopId })

describe("presence snapshots", () => {
  it("excludes all sessions of the current user, deduplicates avatars, and retains multi-tab selections", () => {
    const snapshot = presenceSnapshot(
      new Map([
        [1, state(a, "mine")],
        [2, state(a, "also-mine")],
        [3, state(b, "place-1")],
        [4, state(b, "place-2", "place-3")],
      ]),
      a.id,
    )
    expect(snapshot.users).toEqual([b])
    expect(Object.keys(snapshot.peers.selections ?? {})).toEqual(["place-1", "place-2"])
    expect(snapshot.peers.dragging?.["place-3"]).toEqual(b)
  })

  it("keeps untouched users, maps and entries referentially stable across awareness updates", () => {
    const states = new Map([
      [1, state(a, "one")],
      [2, state(b, "two")],
    ])
    const first = presenceSnapshot(states, "me")
    expect(presenceSnapshot(new Map(states), "me", first)).toBe(first)
    states.set(1, state(a, "three"))
    const next = presenceSnapshot(states, "me", first)
    expect(next.users).toBe(first.users)
    expect(next.peers.dragging).toBe(first.peers.dragging)
    expect(next.peers.selections?.two).toBe(first.peers.selections?.two)
    expect(next.peers.selections?.one).toBeUndefined()
    expect(next.peers.selections?.three).toBe(first.peers.selections?.one)
  })

  it("updates nickname everywhere and drops departed peers without persisting them", () => {
    const first = presenceSnapshot(
      new Map([
        [1, state(a, "one", "one")],
        [2, state(b, "two")],
      ]),
      "me",
    )
    const renamed = { ...a, name: "New name" }
    const next = presenceSnapshot(new Map([[1, state(renamed, "one", "one")]]), "me", first)
    expect(next.users).toEqual([renamed])
    expect(next.peers.selections?.one?.name).toBe("New name")
    expect(next.peers.dragging?.one?.name).toBe("New name")
    expect(next.peers.selections?.two).toBeUndefined()
    const empty = presenceSnapshot(new Map(), "me", next)
    expect(empty.users).toEqual([])
    expect(Object.keys(empty.peers.selections ?? {})).toEqual([])
    expect(Object.keys(empty.peers.dragging ?? {})).toEqual([])
  })

  it("rejects malformed awareness and chooses a stable peer for simultaneous selection", () => {
    const snapshot = presenceSnapshot(
      new Map<number, unknown>([
        [9, state(b, "shared")],
        [2, state(a, "shared")],
        [10, null],
        [11, { user: { ...a, color: "red" }, selectedStopId: "bad" }],
        [12, { user: { ...a, color: 8 }, selectedStopId: "bad" }],
        [13, { user: { ...a, name: {} }, selectedStopId: "bad" }],
        [14, { user: a, selectedStopId: { toString: () => "bad" } }],
        [15, state(b, "__proto__")],
      ]),
      "me",
    )
    expect(snapshot.peers.selections?.shared).toEqual(a)
    expect(snapshot.peers.selections?.bad).toBeUndefined()
    expect(Object.getPrototypeOf(snapshot.peers.selections)).toBeNull()
    expect(Object.entries(snapshot.peers.selections ?? {})).toContainEqual(["__proto__", b])
  })

  it("publishes exactly the agreed user, selection and drag fields, including clears", () => {
    const me = { id: "self", nickname: "Name", color: 4, isGuest: false, username: "account" }
    expect(localPresence(me, "selected", "dragged")).toEqual({
      user: { id: "self", name: "Name", color: 4 },
      selectedStopId: "selected",
      draggingStopId: "dragged",
    })
    expect(localPresence({ ...me, nickname: "Updated" }, null, null)).toEqual({
      user: { id: "self", name: "Updated", color: 4 },
      selectedStopId: null,
      draggingStopId: null,
    })
  })
})

describe("awareness subscription", () => {
  it("notifies only changed remote state, handles departures, and detaches cleanly", () => {
    const localDoc = new Y.Doc()
    const remoteDoc = new Y.Doc()
    const local = new Awareness(localDoc)
    const remote = new Awareness(remoteDoc)
    const store = createPresenceStore(local, a.id)
    const changed = vi.fn()
    const unsubscribe = store.subscribe(changed)
    const before = store.getSnapshot()
    const deliver = () =>
      applyAwarenessUpdate(local, encodeAwarenessUpdate(remote, [remoteDoc.clientID]), "test")
    local.setLocalState(state(a, "mine"))
    expect(changed).not.toHaveBeenCalled()
    expect(store.getSnapshot()).toBe(before)
    remote.setLocalState(state(b, "peer-place"))
    deliver()
    expect(changed).toHaveBeenCalledTimes(1)
    expect(store.getSnapshot().peers.selections?.["peer-place"]).toEqual(b)
    remote.setLocalState(null)
    deliver()
    expect(changed).toHaveBeenCalledTimes(2)
    expect(store.getSnapshot().users).toEqual([])
    unsubscribe()
    remote.setLocalState(state(b))
    deliver()
    expect(changed).toHaveBeenCalledTimes(2)
    expect(localDoc.getMap("meta").size).toBe(0)
    localDoc.destroy()
    remoteDoc.destroy()
  })
})
