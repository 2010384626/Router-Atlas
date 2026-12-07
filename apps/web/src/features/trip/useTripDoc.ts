import { initTripDoc, isTripDocEmpty, type TripInit } from "@route-atlas/core"
import { useEffect, useEffectEvent, useState } from "react"
import { IndexeddbPersistence } from "y-indexeddb"
import * as Y from "yjs"
import { sampleRegion } from "@/dev/fixtures/samplePlaces"
import { i18n } from "@/lib/i18n"
import { useTripUi } from "./uiStore"

/** Shared with the M4 cache: upgrading must not discard unsynced local edits. */
export function tripDbName(tripId: string): string {
  return `ra-trip-${tripId}`
}

export type TripDocState = { status: "loading"; doc: null } | { status: "ready"; doc: Y.Doc }

export interface UseTripDocOptions {
  /** Only local/demo callers initialize a new document; real trips use the server's Yjs history. */
  init?: () => TripInit
  initialState?: string
  /** A viewer must never load an editor's unsent history from this browser. */
  readOnly?: boolean
}

export function localTripInit(): TripInit {
  return {
    title: i18n.t("home.defaultTripTitle", { city: sampleRegion.name }),
    regionName: sampleRegion.name,
    regionLat: sampleRegion.lat,
    regionLng: sampleRegion.lng,
  }
}

/**
 * Load local history before merging the server snapshot. Replaying a Yjs update is idempotent:
 * the server's Day 1 keeps its identity, deleted days stay deleted, and M4 edits remain intact.
 * Never reconstruct meta.title from the REST title: its metadata can lag the live document.
 */
export function openTripDocument(
  tripId: string,
  { init = localTripInit, initialState, readOnly = false }: UseTripDocOptions = {},
) {
  const doc = new Y.Doc()
  let persistence: IndexeddbPersistence | undefined
  let disposed = false

  const ready = (async () => {
    try {
      // Preserve the editor cache untouched for a later return with editing rights. A viewer
      // starts from the authorized server state, never from unsent operations of another role.
      if (!readOnly && typeof indexedDB !== "undefined") {
        persistence = new IndexeddbPersistence(tripDbName(tripId), doc)
        await Promise.race([
          persistence.whenSynced,
          persistence._db.then(() => persistence?.whenSynced),
        ])
      }
    } catch {
      // Still allow the server-backed document when storage is blocked (e.g. private browsing).
      console.warn("[trip] IndexedDB unavailable; local changes cannot survive a reload")
    }
    if (disposed) return false
    if (initialState) {
      Y.applyUpdate(
        doc,
        Uint8Array.from(atob(initialState), (char) => char.charCodeAt(0)),
        "server-bootstrap",
      )
    } else if (!readOnly && isTripDocEmpty(doc)) {
      initTripDoc(doc, init())
    }
    return true
  })()

  return {
    doc,
    ready,
    destroy() {
      if (disposed) return
      disposed = true
      // Close listeners first; in-flight IDB transactions still finish before the DB closes.
      void persistence?.destroy().catch(() => {})
      // The collaboration connection also listens to destroy, so parent-first React cleanup
      // cannot leave a provider attached to a destroyed document.
      doc.destroy()
    },
  }
}

/** Each effect owns its resources. StrictMode's cancelled load can neither seed nor publish. */
export function useTripDoc(
  tripId: string,
  { init = localTripInit, initialState, readOnly = false }: UseTripDocOptions = {},
): TripDocState {
  const [loaded, setLoaded] = useState<{ tripId: string; doc: Y.Doc; readOnly: boolean } | null>(
    null,
  )
  const options = useEffectEvent(() => ({ init, initialState, readOnly }))

  useEffect(() => {
    useTripUi.getState().reset()
    const resource = openTripDocument(tripId, options())
    let disposed = false
    void resource.ready.then((ready) => {
      if (ready && !disposed) setLoaded({ tripId, doc: resource.doc, readOnly })
    })
    return () => {
      disposed = true
      resource.destroy()
      useTripUi.getState().reset()
    }
  }, [tripId, readOnly])

  return loaded !== null &&
    loaded.tripId === tripId &&
    loaded.readOnly === readOnly &&
    !loaded.doc.isDestroyed
    ? { status: "ready", doc: loaded.doc }
    : { status: "loading", doc: null }
}
