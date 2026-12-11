import { type TripRole, TripRoleSchema } from "@route-atlas/core"
import type { Context } from "hono"
import { deleteCookie, getCookie, setCookie } from "hono/cookie"
import { type JWTPayload, jwtVerify, SignJWT } from "jose"
import { isLoopbackHttpOrigin, type ServerEnv } from "../env"
import type { Identity } from "./identity"

export const SESSION_COOKIE = "ra_session"
export const SESSION_SECONDS = 400 * 24 * 60 * 60
export const TOKEN_SECONDS = 5 * 60
const ISSUER = "route-atlas"
const SESSION_AUDIENCE = "route-atlas/session"
const COLLAB_AUDIENCE = "route-atlas/collab"

function identityClaim(payload: JWTPayload): Identity | null {
  // All pre-M12 credentials were issued to guests. Never let a legacy token follow
  // its uid into a registered account, even when it was signed in the very same second.
  const isGuest = payload.isGuest === undefined ? true : payload.isGuest
  return typeof payload.uid === "string" && payload.uid && typeof isGuest === "boolean"
    ? { id: payload.uid, isGuest }
    : null
}

export class SessionManager {
  private readonly key: Uint8Array

  constructor(
    private readonly env: ServerEnv,
    private readonly now: () => number = Date.now,
  ) {
    this.key = new TextEncoder().encode(env.SESSION_SECRET)
  }

  async read(c: Context): Promise<Identity | null> {
    const token = getCookie(c, SESSION_COOKIE)
    if (!token) return null
    try {
      const { payload } = await jwtVerify(token, this.key, {
        algorithms: ["HS256"],
        issuer: ISSUER,
        audience: SESSION_AUDIENCE,
        currentDate: new Date(this.now()),
        requiredClaims: ["uid", "exp", "iat"],
      })
      return identityClaim(payload)
    } catch {
      return null
    }
  }

  private cookieOptions() {
    return {
      path: "/",
      httpOnly: true,
      sameSite: "Lax" as const,
      // Never derive this from Host, Forwarded or the internal reverse-proxy HTTP hop.
      secure: this.env.NODE_ENV === "production" && !isLoopbackHttpOrigin(this.env.PUBLIC_ORIGIN),
    }
  }

  clear(c: Context): void {
    deleteCookie(c, SESSION_COOKIE, this.cookieOptions())
  }

  async set(c: Context, { id: uid, isGuest }: Identity): Promise<void> {
    const issuedAt = Math.floor(this.now() / 1000)
    const token = await new SignJWT({ uid, isGuest })
      .setProtectedHeader({ alg: "HS256", typ: "JWT" })
      .setIssuer(ISSUER)
      .setAudience(SESSION_AUDIENCE)
      .setIssuedAt(issuedAt)
      .setExpirationTime(issuedAt + SESSION_SECONDS)
      .sign(this.key)
    setCookie(c, SESSION_COOKIE, token, { ...this.cookieOptions(), maxAge: SESSION_SECONDS })
  }

  /** WS tickets are not HTTP sessions; current identity class and membership are also checked. */
  async readWsToken(token: string) {
    try {
      const { payload } = await jwtVerify(token, this.key, {
        algorithms: ["HS256"],
        issuer: ISSUER,
        audience: COLLAB_AUDIENCE,
        currentDate: new Date(this.now()),
        requiredClaims: ["uid", "tripId", "role", "exp", "iat"],
      })
      const identity = identityClaim(payload)
      const role = TripRoleSchema.safeParse(payload.role)
      if (!identity || typeof payload.tripId !== "string" || !payload.tripId || !role.success)
        return null
      return { identity, tripId: payload.tripId, role: role.data }
    } catch {
      return null
    }
  }

  async wsToken({ id: uid, isGuest }: Identity, tripId: string, role: TripRole): Promise<string> {
    const issuedAt = Math.floor(this.now() / 1000)
    return new SignJWT({ uid, isGuest, tripId, role })
      .setProtectedHeader({ alg: "HS256", typ: "JWT" })
      .setIssuer(ISSUER)
      .setAudience(COLLAB_AUDIENCE)
      .setIssuedAt(issuedAt)
      .setExpirationTime(issuedAt + TOKEN_SECONDS)
      .sign(this.key)
  }
}
