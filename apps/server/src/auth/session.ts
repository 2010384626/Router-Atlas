import { type TripRole, TripRoleSchema } from "@route-atlas/core"
import type { Context } from "hono"
import { getCookie, setCookie } from "hono/cookie"
import { jwtVerify, SignJWT } from "jose"
import { isLoopbackHttpOrigin, type ServerEnv } from "../env"

export const SESSION_COOKIE = "ra_session"
export const SESSION_SECONDS = 400 * 24 * 60 * 60
export const TOKEN_SECONDS = 5 * 60
const ISSUER = "route-atlas"
const SESSION_AUDIENCE = "route-atlas/session"
const COLLAB_AUDIENCE = "route-atlas/collab"

export class SessionManager {
  private readonly key: Uint8Array

  constructor(
    private readonly env: ServerEnv,
    private readonly now: () => number = Date.now,
  ) {
    this.key = new TextEncoder().encode(env.SESSION_SECRET)
  }

  async read(c: Context): Promise<string | null> {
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
      return typeof payload.uid === "string" && payload.uid ? payload.uid : null
    } catch {
      return null
    }
  }

  async set(c: Context, uid: string): Promise<void> {
    const issuedAt = Math.floor(this.now() / 1000)
    const token = await new SignJWT({ uid })
      .setProtectedHeader({ alg: "HS256", typ: "JWT" })
      .setIssuer(ISSUER)
      .setAudience(SESSION_AUDIENCE)
      .setIssuedAt(issuedAt)
      .setExpirationTime(issuedAt + SESSION_SECONDS)
      .sign(this.key)
    setCookie(c, SESSION_COOKIE, token, {
      path: "/",
      httpOnly: true,
      sameSite: "Lax",
      // Never derive this from Host, Forwarded or the internal reverse-proxy HTTP hop.
      secure: this.env.NODE_ENV === "production" && !isLoopbackHttpOrigin(this.env.PUBLIC_ORIGIN),
      maxAge: SESSION_SECONDS,
    })
  }

  /** WS tickets are not HTTP sessions; a valid ticket is still subject to current DB membership. */
  async readWsToken(
    token: string,
  ): Promise<{ uid: string; tripId: string; role: TripRole } | null> {
    try {
      const { payload } = await jwtVerify(token, this.key, {
        algorithms: ["HS256"],
        issuer: ISSUER,
        audience: COLLAB_AUDIENCE,
        currentDate: new Date(this.now()),
        requiredClaims: ["uid", "tripId", "role", "exp", "iat"],
      })
      const role = TripRoleSchema.safeParse(payload.role)
      if (
        typeof payload.uid !== "string" ||
        !payload.uid ||
        typeof payload.tripId !== "string" ||
        !payload.tripId ||
        !role.success
      ) {
        return null
      }
      return { uid: payload.uid, tripId: payload.tripId, role: role.data }
    } catch {
      return null
    }
  }

  async wsToken(uid: string, tripId: string, role: TripRole): Promise<string> {
    const issuedAt = Math.floor(this.now() / 1000)
    return new SignJWT({ uid, tripId, role })
      .setProtectedHeader({ alg: "HS256", typ: "JWT" })
      .setIssuer(ISSUER)
      .setAudience(COLLAB_AUDIENCE)
      .setIssuedAt(issuedAt)
      .setExpirationTime(issuedAt + TOKEN_SECONDS)
      .sign(this.key)
  }
}
