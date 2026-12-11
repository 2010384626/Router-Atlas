import type { Me, RegisterBody } from "@route-atlas/core"
import { api, ensureGuest } from "@/lib/api"
import { queryClient } from "@/lib/query"
import { announceSessionChange } from "./sessionSignal"

/** A transfer and a password login replace the same cookie. Finish initial guest creation first. */
async function switchSession(path: string, body?: string): Promise<Me> {
  await ensureGuest()
  const me = await api<Me>(path, { method: "POST", body })
  // Drop any pre-switch reads (including /me) before publishing the new identity. Reset also
  // notifies mounted observers, unlike removing their cache entries. Never delete local Yjs.
  await queryClient.cancelQueries()
  queryClient.setQueryData(["me"], me)
  void queryClient.resetQueries({ predicate: (query) => query.queryKey[0] !== "me" })
  announceSessionChange()
  return me
}

export function authenticate(mode: "login" | "register", input: RegisterBody): Promise<Me> {
  return switchSession(`/auth/${mode}`, JSON.stringify(input))
}

export function acceptTransfer(token: string): Promise<Me> {
  return switchSession(`/auth/transfer/${encodeURIComponent(token)}`)
}

export async function signOut(): Promise<void> {
  await api("/auth/logout", { method: "POST" })
  await queryClient.cancelQueries()
  // Discard private data immediately, even if the network fails while issuing the fresh guest.
  // Concurrent 401s on restarted active queries join the same guest request.
  const guest = ensureGuest()
  void queryClient.resetQueries()
  try {
    await guest
  } catch {
    // Logout already succeeded. The normal guest bootstrap/retry UI owns recovery.
  } finally {
    announceSessionChange()
  }
}
