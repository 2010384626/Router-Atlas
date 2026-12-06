import type { ErrorCode } from "@route-atlas/core"
import type { ContentfulStatusCode } from "hono/utils/http-status"

export class ApiError extends Error {
  constructor(
    readonly status: ContentfulStatusCode,
    readonly code: ErrorCode,
    message: string,
  ) {
    super(message)
    this.name = "ApiError"
  }
}

export const notFound = () => new ApiError(404, "NOT_FOUND", "Resource not found")
