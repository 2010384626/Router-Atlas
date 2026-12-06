import { type TripSnapshot, toSnapshot } from "@route-atlas/core"
import { useCallback, useSyncExternalStore } from "react"
import type * as Y from "yjs"

/**
 * 行程文档 → 快照（PLAN.md §10.2）：界面只读 toSnapshot() 的结果。
 *
 * 每个 Y.Doc 有一个缓存：文档每次 update（本地操作、撤销、IndexedDB 回放，M5 起还有远端）只把缓存标记为过期，
 * 下一次读取时才用 toSnapshot(doc, 上一份) 重新生成；没变的天和站点沿用旧对象（结构共享）。
 * 两次 update 之间读到的永远是同一个引用，满足 useSyncExternalStore 对 getSnapshot 的要求。
 *
 * 过期标记挂在文档自己的 update 监听上，而不是挂在 React 的订阅上：渲染与订阅之间发生的更新也不会漏掉。
 * 文档 destroy() 时监听随之清除，缓存跟着文档一起被回收（WeakMap）。
 */
interface SnapshotStore {
  snapshot: TripSnapshot | null
  stale: boolean
  listeners: Set<() => void>
}

const stores = new WeakMap<Y.Doc, SnapshotStore>()

function storeFor(doc: Y.Doc): SnapshotStore {
  const existing = stores.get(doc)
  if (existing) return existing
  const store: SnapshotStore = { snapshot: null, stale: true, listeners: new Set() }
  doc.on("update", () => {
    store.stale = true
    for (const listener of [...store.listeners]) listener()
  })
  stores.set(doc, store)
  return store
}

/** 当前快照（不订阅）。actions 等事件处理函数里用它读"操作之前"的状态 */
export function getTripSnapshot(doc: Y.Doc): TripSnapshot {
  const store = storeFor(doc)
  if (store.stale || store.snapshot === null) {
    store.snapshot = toSnapshot(doc, store.snapshot)
    store.stale = false
  }
  return store.snapshot
}

/** 订阅行程文档，返回最新快照；文档没有变化时返回同一个引用 */
export function useTripSnapshot(doc: Y.Doc): TripSnapshot {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const store = storeFor(doc)
      store.listeners.add(onChange)
      return () => {
        store.listeners.delete(onChange)
      }
    },
    [doc],
  )
  return useSyncExternalStore(subscribe, () => getTripSnapshot(doc))
}
