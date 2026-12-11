import type { Context } from "hono"
import type { z } from "zod"
import { ApiError } from "./errors"

export async function readJson<S extends z.ZodType>(
  c: Context,
  schema: S,
  invalidBody = () => new ApiError(400, "INVALID_REQUEST", "Invalid request body"),
): Promise<z.output<S>> {
  let value: unknown
  try {
    value = await c.req.json()
  } catch {
    throw new ApiError(400, "INVALID_REQUEST", "Invalid JSON body")
  }
  const result = schema.safeParse(value)
  if (!result.success) throw invalidBody()
  return result.data
}
