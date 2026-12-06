import { initTripDoc, isTripDocEmpty, type TripInit } from "@route-atlas/core"
import { useEffect, useEffectEvent, useState } from "react"
import { IndexeddbPersistence } from "y-indexeddb"
import * as Y from "yjs"
import { sampleRegion } from "@/dev/fixtures/samplePlaces"
import { i18n } from "@/lib/i18n"
import { useTripUi } from "./uiStore"

/** 行程文档在本机的 IndexedDB 库名（PLAN.md §10.3） */
export function tripDbName(tripId: string): string {
  return `ra-trip-${tripId}`
}

export type TripDocState = { status: "loading"; doc: null } | { status: "ready"; doc: Y.Doc }

export interface UseTripDocOptions {
  /** 本机还没有这个行程时，用它的返回值初始化文档（initTripDoc）。默认是 M2 的本地演示行程 */
  init?: () => TripInit
  initialState?: string
}

/**
 * M2 的本地演示行程：目的地取夹具里的城市（成都）；默认标题按当时的界面语言生成一次，
 * 之后就是普通的用户内容（PLAN.md §10.4）。M4 起行程由服务端创建，这里不再需要。
 */
export function localTripInit(): TripInit {
  return {
    title: i18n.t("home.defaultTripTitle", { city: sampleRegion.name }),
    regionName: sampleRegion.name,
    regionLat: sampleRegion.lat,
    regionLng: sampleRegion.lng,
  }
}

/**
 * 打开一个行程的 Yjs 文档（PLAN.md §10.3 第 2 步；M2 只有本机持久化，M5 起再挂 Hocuspocus provider）。
 *
 * - 每个 tripId 一个 Y.Doc，挂 y-indexeddb（库名 ra-trip-{id}）；
 * - 等本地数据回放完（synced）才返回 ready。这时文档仍为空，说明本机第一次打开这个行程，才用 init 初始化。
 *   不能提前初始化：刷新后库里的旧内容回放进来，会和新写入的内容合并出第二个 "Day 1"；
 * - 换 tripId 或卸载时销毁 persistence 与文档（未写完的 IndexedDB 事务会先完成再关闭连接）。
 *   每次 effect 自己建、自己销毁，StrictMode 的"挂载 → 卸载 → 再挂载"只会留下第二份；
 * - 换行程时重置界面状态（useTripUi）。
 */
export function useTripDoc(
  tripId: string,
  { init = localTripInit, initialState }: UseTripDocOptions = {},
): TripDocState {
  const [loaded, setLoaded] = useState<{ tripId: string; doc: Y.Doc } | null>(null)
  const seed = useEffectEvent((doc: Y.Doc) => {
    if (initialState) {
      Y.applyUpdate(
        doc,
        Uint8Array.from(atob(initialState), (char) => char.charCodeAt(0)),
      )
    } else initTripDoc(doc, init())
  })

  useEffect(() => {
    useTripUi.getState().reset()
    const doc = new Y.Doc()
    const persistence = new IndexeddbPersistence(tripDbName(tripId), doc)
    let disposed = false
    let settled = false

    const settle = () => {
      if (disposed || settled) return
      settled = true
      if (isTripDocEmpty(doc)) seed(doc)
      setLoaded({ tripId, doc })
    }
    persistence.once("synced", settle)
    // 打不开 IndexedDB（例如个别浏览器的隐私模式）：退化为只在内存里编辑，刷新后丢失
    persistence._db.catch((error: unknown) => {
      console.warn("[trip] IndexedDB is unavailable; edits will not be saved", error)
      settle()
    })

    return () => {
      disposed = true
      setLoaded(null)
      // persistence.destroy() 会先摘掉自己挂在文档 destroy 上的监听，所以下面 doc.destroy() 不会再调它一次
      persistence.destroy().catch(() => {})
      doc.destroy()
      useTripUi.getState().reset()
    }
  }, [tripId])

  return loaded !== null && loaded.tripId === tripId
    ? { status: "ready", doc: loaded.doc }
    : { status: "loading", doc: null }
}
