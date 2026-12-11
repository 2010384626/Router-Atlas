import { existsSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { parseEnv } from "node:util"
import { z } from "zod"
import { WORKSPACE_DIRECTORY } from "./paths"

/** Only trusted configuration may opt into HTTP for local production verification. */
export function isLoopbackHttpOrigin(origin: string): boolean {
  const url = new URL(origin)
  return (
    url.protocol === "http:" &&
    (url.hostname === "localhost" ||
      url.hostname === "[::1]" ||
      /^127(?:\.\d{1,3}){3}$/.test(url.hostname))
  )
}

const EnvSchema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().int().min(1).max(65535).default(8787),
    DATABASE_URL: z.string().min(1).default("file:./data/route-atlas.db"),
    SESSION_SECRET: z.string().min(32),
    // Exact trusted socket peer (literal IP or deployment-owned DNS name). Off by default.
    AUTH_TRUSTED_PROXY: z.union([z.hostname(), z.ipv4(), z.ipv6(), z.literal("")]).optional(),
    PUBLIC_ORIGIN: z
      .url()
      .refine((value) => {
        const url = new URL(value)
        return (
          ["http:", "https:"].includes(url.protocol) &&
          !url.username &&
          !url.password &&
          url.pathname === "/" &&
          !url.search &&
          !url.hash
        )
      })
      .default("http://localhost:5173")
      .transform((value) => new URL(value).origin),
    GEO_PROVIDER: z.enum(["mock", "tencent"]).default("mock"),
    TENCENT_WS_KEY: z.string().default(""),
    TENCENT_WS_SK: z.string().default(""),
    TENCENT_WEB_SK: z.string().default(""),
    GEO_DAILY_LIMIT_SUGGEST: z.coerce.number().int().nonnegative().default(800),
    GEO_DAILY_LIMIT_REVERSE: z.coerce.number().int().nonnegative().default(800),
    GEO_DAILY_LIMIT_MATRIX_PAIRS: z.coerce.number().int().nonnegative().default(4000),
    GEO_DAILY_LIMIT_ROUTE_DRIVING: z.coerce.number().int().nonnegative().default(200),
    GEO_DAILY_LIMIT_ROUTE_WALKING: z.coerce.number().int().nonnegative().default(200),
    GEO_DAILY_LIMIT_ROUTE_BICYCLING: z.coerce.number().int().nonnegative().default(200),
    GEO_DAILY_LIMIT_ROUTE_TRANSIT: z.coerce.number().int().nonnegative().default(200),
    GEO_ROUTE_QPS: z.coerce.number().positive().max(1000).default(1),
    GEO_ROUTE_CONCURRENCY: z.coerce.number().int().min(1).max(100).default(2),
  })
  .superRefine((value, ctx) => {
    if (
      value.NODE_ENV === "production" &&
      !value.PUBLIC_ORIGIN.startsWith("https://") &&
      !isLoopbackHttpOrigin(value.PUBLIC_ORIGIN)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["PUBLIC_ORIGIN"],
        message: "Production requires HTTPS except for explicit loopback HTTP",
      })
    }
    if (value.GEO_PROVIDER === "tencent" && !value.TENCENT_WS_KEY) {
      ctx.addIssue({ code: "custom", path: ["TENCENT_WS_KEY"], message: "Required for Tencent" })
    }
    if (value.GEO_PROVIDER === "tencent" && !value.TENCENT_WS_SK) {
      ctx.addIssue({
        code: "custom",
        path: ["TENCENT_WS_SK"],
        message: "Required for Tencent signing",
      })
    }
  })

export type ServerEnv = z.output<typeof EnvSchema>

/** Never include values in validation diagnostics: this source contains private keys. */
export function parseServerEnv(source: Record<string, string | undefined>): ServerEnv {
  const result = EnvSchema.safeParse(source)
  if (!result.success) {
    const fields = [...new Set(result.error.issues.map((issue) => issue.path.join(".")))]
    throw new Error(`Invalid server environment: ${fields.join(", ")}`)
  }
  return result.data
}

/** Process values win over the root .env, including mock-only test overrides. */
export function loadServerEnv(): ServerEnv {
  const file = resolve(WORKSPACE_DIRECTORY, ".env")
  const fileValues = existsSync(file) ? parseEnv(readFileSync(file, "utf8")) : {}
  return parseServerEnv({ ...fileValues, ...process.env })
}
