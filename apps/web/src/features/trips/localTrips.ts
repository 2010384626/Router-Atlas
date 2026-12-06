import { isTripDocEmpty, toSnapshot } from "@route-atlas/core"
import { IndexeddbPersistence } from "y-indexeddb"
import * as Y from "yjs"
import { tripDbName } from "@/features/trip/useTripDoc"

async function withLocalDoc<T>(id: string, visit: (doc: Y.Doc) => T | Promise<T>): Promise<T> {
  const doc = new Y.Doc()
  const persistence = new IndexeddbPersistence(tripDbName(id), doc)
  try {
    await Promise.race([persistence.whenSynced, persistence._db.then(() => persistence.whenSynced)])
    return await visit(doc)
  } finally {
    await persistence.destroy()
    doc.destroy()
  }
}

export function readLocalTrip(id: string) {
  return withLocalDoc(id, (doc) => (isTripDocEmpty(doc) ? null : toSnapshot(doc)))
}

/** M4 has no document upload. Copy the local source as well as the server's seed. */
export async function copyLocalTrip(sourceId: string, targetId: string) {
  const update = await withLocalDoc(sourceId, (doc) =>
    isTripDocEmpty(doc) ? null : Y.encodeStateAsUpdate(doc),
  )
  if (update)
    await withLocalDoc(targetId, (doc) => {
      Y.applyUpdate(doc, update)
    })
}
