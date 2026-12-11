/**
 * Dependency-free API error vocabulary. The transport needs this guard on the home page,
 * not the Zod request/response schemas. schema.ts re-exports this public contract.
 */
export const ERROR_CODES = [
  "UNAUTHORIZED",
  "USERNAME_TAKEN",
  "INVALID_CREDENTIALS",
  "FORBIDDEN",
  "NOT_FOUND",
  "INVALID_REQUEST",
  "PAYLOAD_TOO_LARGE",
  "RATE_LIMITED",
  "GEO_QUOTA",
  "UPSTREAM_ERROR",
  "INVITE_INVALID",
  "TRANSFER_INVALID",
  "LIMIT_REACHED",
  "NETWORK",
  "INTERNAL",
] as const

export type ErrorCode = (typeof ERROR_CODES)[number]

export function isErrorCode(value: unknown): value is ErrorCode {
  return typeof value === "string" && (ERROR_CODES as readonly string[]).includes(value)
}
