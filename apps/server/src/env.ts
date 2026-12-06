import { existsSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { parseEnv } from "node:util"

/**
 * 读取仓库根目录的 .env（如果存在）。已经存在于进程环境里的变量优先，不会被覆盖，
 * 这样端到端测试可以用 GEO_PROVIDER=mock 等变量盖过 .env 里的真实配置。
 * M4 会在这里加上 zod 校验。
 */
const ROOT_ENV_FILE = resolve(import.meta.dirname, "../../../.env")

if (existsSync(ROOT_ENV_FILE)) {
  const parsed = parseEnv(readFileSync(ROOT_ENV_FILE, "utf8"))
  for (const [key, value] of Object.entries(parsed)) {
    if (process.env[key] === undefined && value !== undefined) process.env[key] = value
  }
}

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  PORT: Number(process.env.PORT ?? 8787),
}
