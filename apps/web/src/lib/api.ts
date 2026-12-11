import type { Me } from "@route-atlas/core"
import { type ErrorCode, isErrorCode } from "@route-atlas/core/errors"
import { i18n } from "./i18n"

export class ApiError extends Error {
  constructor(
    public readonly code: ErrorCode,
    public readonly status = 0,
  ) {
    super(code)
  }
}

export function errorCode(error: unknown): ErrorCode {
  return error instanceof ApiError ? error.code : "INTERNAL"
}

let guestRequest: Promise<Me> | null = null
let guestVersion = 0
const guestListeners = new Set<(me: Me) => void>()

/** Keep identity-dependent caches in sync without coupling this transport to Query. */
export function onGuest(listener: (me: Me) => void): () => void {
  guestListeners.add(listener)
  return () => guestListeners.delete(listener)
}

/** Concurrent 401s share one guest request. Never retry an authenticated request twice. */
export function ensureGuest(): Promise<Me> {
  if (!guestRequest) {
    guestRequest = send<Me>("/auth/guest", {
      method: "POST",
      body: JSON.stringify({ locale: i18n.resolvedLanguage === "zh-CN" ? "zh-CN" : "en" }),
    })
      .then((me) => {
        guestVersion++
        for (const listener of guestListeners) listener(me)
        return me
      })
      .finally(() => {
        guestRequest = null
      })
  }
  return guestRequest
}

async function send<T>(path: string, init: RequestInit = {}): Promise<T> {
  init.signal?.throwIfAborted()
  const headers = new Headers(init.headers)
  if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json")
  let response: Response
  try {
    response = await fetch(`/api${path}`, {
      ...init,
      credentials: "same-origin",
      headers,
    })
  } catch (error) {
    if (init.signal?.aborted) throw error
    throw new ApiError("NETWORK")
  }
  if (response.status === 204) return undefined as T
  const body = await response.json().catch((error: unknown) => {
    if (init.signal?.aborted) throw error
    // A non-JSON proxy response is different from a connection lost after headers arrived.
    if (error instanceof SyntaxError) {
      if (!response.ok) return null
      throw new ApiError("INTERNAL", response.status)
    }
    throw new ApiError("NETWORK")
  })
  if (!response.ok) {
    throw new ApiError(
      isErrorCode(body?.error?.code) ? body.error.code : "INTERNAL",
      response.status,
    )
  }
  return body as T
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const version = guestVersion
  try {
    return await send<T>(path, init)
  } catch (error) {
    // An identity change must never be replayed under a freshly created guest, even if a
    // concurrent claim retired the original session during registration.
    if (
      path.startsWith("/auth/") ||
      !(error instanceof ApiError) ||
      error.code !== "UNAUTHORIZED" ||
      error.status !== 401 ||
      init.signal?.aborted
    )
      throw error
    // Another request may already have recovered while this response was in flight.
    if (version === guestVersion) await ensureGuest()
    init.signal?.throwIfAborted()
    return send<T>(path, init)
  }
}
