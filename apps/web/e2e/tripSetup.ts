import { expect, type Page } from "@playwright/test"
import { addDay, addStop, type Place, POOL, stopInputFromPlace } from "@route-atlas/core"
import { mockPlaces, mockRegions } from "@route-atlas/core/fixtures/places"
import * as Y from "yjs"

/** Each Playwright context gets its own real guest cookie and server-created trip. */
export async function openServerTrip(
  page: Page,
  title: string,
  options: { poolCount?: number; days?: readonly (readonly Place[])[] } = {},
): Promise<string> {
  const language = await page.evaluate(() => navigator.language)
  const guest = await page.request.post("/api/auth/guest", {
    data: { locale: language.startsWith("zh") ? "zh-CN" : "en" },
  })
  expect(guest.ok()).toBe(true)
  const me: { id: string } = await guest.json()
  const created = await page.request.post("/api/trips", {
    data: { title: Array.from(title).slice(0, 60).join(""), region: mockRegions[0] },
  })
  expect(created.status()).toBe(201)
  const { id }: { id: string } = await created.json()

  if (options.poolCount || options.days) {
    // Prepare the capacity precondition through the actual server seed and local Yjs document.
    // The behavior under test still goes through one real HTTP batch and the UI confirmation.
    const detail = await page.request.get(`/api/trips/${id}`)
    expect(detail.ok()).toBe(true)
    const { initialState }: { initialState: string } = await detail.json()
    const doc = new Y.Doc()
    Y.applyUpdate(doc, new Uint8Array(Buffer.from(initialState, "base64")))
    for (let count = 0; count < (options.poolCount ?? 0); count++) {
      addStop(doc, stopInputFromPlace(mockPlaces[0]), { dayId: POOL }, me.id)
    }
    for (const [index, places] of (options.days ?? []).entries()) {
      const dayId = index === 0 ? [...doc.getMap("days").keys()][0] : addDay(doc)
      for (const place of places) addStop(doc, stopInputFromPlace(place), { dayId }, me.id)
    }
    const update = Array.from(Y.encodeStateAsUpdate(doc))
    doc.destroy()
    // Establish the application origin without mounting the editor before IndexedDB is ready.
    await page.goto("/api/health")
    await page.evaluate(
      async ({ id, update }) => {
        const database = await new Promise<IDBDatabase>((resolve, reject) => {
          const request = indexedDB.open(`ra-trip-${id}`, 1)
          request.onupgradeneeded = () => {
            request.result.createObjectStore("updates", { autoIncrement: true })
            request.result.createObjectStore("custom")
          }
          request.onsuccess = () => resolve(request.result)
          request.onerror = () => reject(request.error)
        })
        try {
          await new Promise<void>((resolve, reject) => {
            const transaction = database.transaction("updates", "readwrite")
            transaction.objectStore("updates").add(new Uint8Array(update))
            transaction.oncomplete = () => resolve()
            transaction.onerror = () => reject(transaction.error)
          })
        } finally {
          database.close()
        }
      },
      { id, update },
    )
  }
  await page.goto(`/trip/${id}`)
  return id
}
