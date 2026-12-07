import {
  addDay,
  addStop,
  createTripDoc,
  removeDay,
  toSnapshot,
  updateMeta,
  updateStop,
} from "@route-atlas/core"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import * as Y from "yjs"
import { openTripDocument, tripDbName } from "./useTripDoc"

const stores = vi.hoisted(() => ({
  instances: [] as {
    name: string
    doc: Y.Doc
    load: (update?: Uint8Array) => void
    destroyed: boolean
  }[],
}))
vi.mock("y-indexeddb", () => ({
  IndexeddbPersistence: class {
    whenSynced: Promise<void>
    _db = Promise.resolve({})
    destroyed = false
    load: (update?: Uint8Array) => void
    constructor(
      public name: string,
      public doc: Y.Doc,
    ) {
      let resolve!: () => void
      this.whenSynced = new Promise<void>((done) => {
        resolve = done
      })
      this.load = (update) => {
        if (!this.destroyed && update) Y.applyUpdate(doc, update)
        resolve()
      }
      stores.instances.push(this)
    }
    async destroy() {
      this.destroyed = true
    }
  },
}))

const init = { title: "Trip", regionName: "City", regionLat: 30.67, regionLng: 104.06 }
const base64 = (doc: Y.Doc) => Buffer.from(Y.encodeStateAsUpdate(doc)).toString("base64")
const dayIdOf = (doc: Y.Doc) => {
  const id = toSnapshot(doc).days[0]?.id
  if (!id) throw new Error("Expected an initial day")
  return id
}
const load = (index: number, update?: Uint8Array) => {
  const instance = stores.instances[index]
  if (!instance) throw new Error("Expected persistence instance")
  instance.load(update)
}

beforeEach(() => {
  stores.instances.length = 0
  vi.stubGlobal("indexedDB", {})
})
afterEach(() => vi.unstubAllGlobals())

describe("trip document lifecycle", () => {
  it("loads cached M4 edits before merging the shared server seed, without a second Day 1", async () => {
    const server = createTripDoc(init)
    const initialState = base64(server)
    const cached = new Y.Doc()
    Y.applyUpdate(cached, Y.encodeStateAsUpdate(server))
    const dayId = dayIdOf(cached)
    const stopId = addStop(
      cached,
      { name: "Local place", address: "", lat: 30.6, lng: 104 },
      { dayId },
      "owner",
    )
    updateStop(cached, stopId, { note: "Keep my M4 note" })
    updateMeta(cached, { title: "Newer title" })

    const resource = openTripDocument("existing", { initialState })
    expect(tripDbName("existing")).toBe("ra-trip-existing")
    expect(toSnapshot(resource.doc).days).toHaveLength(0)
    load(0, Y.encodeStateAsUpdate(cached))
    expect(await resource.ready).toBe(true)
    const snapshot = toSnapshot(resource.doc)
    expect(snapshot.days).toHaveLength(1)
    expect(snapshot.days[0]?.id).toBe(dayId)
    expect(snapshot.days[0]?.stops[0]?.note).toBe("Keep my M4 note")
    expect(snapshot.meta.title).toBe("Newer title")

    // The first provider handshake can send the full cached history without rebuilding objects.
    Y.applyUpdate(server, Y.encodeStateAsUpdate(resource.doc))
    expect(toSnapshot(server)).toEqual(snapshot)
    resource.destroy()
    cached.destroy()
    server.destroy()
  })

  it("does not resurrect a removed initial day or lose offline edits on repeated server replay", async () => {
    const server = createTripDoc(init)
    const initialState = base64(server)
    const cached = new Y.Doc()
    Y.applyUpdate(cached, Y.encodeStateAsUpdate(server))
    removeDay(cached, dayIdOf(cached))
    const replacement = addDay(cached)
    const resource = openTripDocument("edited", { initialState })
    load(0, Y.encodeStateAsUpdate(cached))
    await resource.ready
    Y.applyUpdate(resource.doc, Y.encodeStateAsUpdate(server))
    expect(toSnapshot(resource.doc).days.map((day) => day.id)).toEqual([replacement])
    resource.destroy()
    cached.destroy()
    server.destroy()
  })

  it("cancels StrictMode's discarded mount before seeding, and closes every owned resource once", async () => {
    const seed = vi.fn(() => init)
    const discarded = openTripDocument("strict", { init: seed })
    const destroyed = vi.fn()
    discarded.doc.on("destroy", destroyed)
    discarded.destroy()
    discarded.destroy()
    const active = openTripDocument("strict", { init: seed })
    load(0)
    load(1)
    expect(await discarded.ready).toBe(false)
    expect(await active.ready).toBe(true)
    expect(seed).toHaveBeenCalledTimes(1)
    expect(destroyed).toHaveBeenCalledTimes(1)
    expect(toSnapshot(active.doc).days).toHaveLength(1)
    expect(stores.instances[0]?.destroyed).toBe(true)
    active.destroy()
    expect(stores.instances[1]?.destroyed).toBe(true)
  })

  it("creates no local operations when bootstrapping a viewer's server-backed document", async () => {
    const server = createTripDoc(init)
    const seed = vi.fn(() => init)
    const resource = openTripDocument("viewer", {
      initialState: base64(server),
      init: seed,
      readOnly: true,
    })
    const local = vi.fn()
    resource.doc.on("afterTransaction", (transaction) => {
      if (transaction.local && transaction.changed.size) local()
    })
    await resource.ready
    expect(stores.instances).toHaveLength(0)
    expect(seed).not.toHaveBeenCalled()
    expect(local).not.toHaveBeenCalled()
    expect(Y.encodeStateVector(resource.doc)).toEqual(Y.encodeStateVector(server))
    resource.destroy()
    server.destroy()
  })

  it("keeps an editor's dirty cache isolated when the same browser rejoins as viewer", async () => {
    const server = createTripDoc(init)
    const initialState = base64(server)
    const editor = openTripDocument("same-trip", { initialState })
    load(0)
    await editor.ready
    updateMeta(editor.doc, { title: "Unsent editor cache" })
    const dirty = Y.encodeStateAsUpdate(editor.doc)
    editor.destroy()
    const viewer = openTripDocument("same-trip", { initialState, readOnly: true })
    await viewer.ready
    expect(toSnapshot(viewer.doc).meta.title).toBe("Trip")
    expect(stores.instances).toHaveLength(1)
    viewer.destroy()
    const returningEditor = openTripDocument("same-trip", { initialState })
    load(1, dirty)
    await returningEditor.ready
    expect(toSnapshot(returningEditor.doc).meta.title).toBe("Unsent editor cache")
    returningEditor.destroy()
    server.destroy()
  })

  it("uses server history without IndexedDB rather than making an independent local day", async () => {
    vi.stubGlobal("indexedDB", undefined)
    const server = createTripDoc(init)
    const resource = openTripDocument("memory", { initialState: base64(server) })
    expect(await resource.ready).toBe(true)
    expect(toSnapshot(resource.doc)).toEqual(toSnapshot(server))
    expect(stores.instances).toHaveLength(0)
    resource.destroy()
    server.destroy()
  })
})
