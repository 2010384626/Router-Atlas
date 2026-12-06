/**
 * 前后端共用的请求 / 响应约束与常量（PLAN.md §5.4、§6.3）。
 * M1 先放错误码；zod schema 与字段长度限制在 M2 补齐。
 */

/**
 * 接口错误 code 的全集。服务端错误统一为 `{ error: { code, message } }`，
 * 前端只根据 code 取本地化文案（apps/web/src/locales 的 errors.*），不显示 message。
 * scripts/check-copy.mjs 会检查每个 code 在两个语言文件里都有文案。
 */
export const ERROR_CODES = [
  /** 没有有效的会话 Cookie（前端会自动补一次访客身份后重试） */
  "UNAUTHORIZED",
  /** 已登录但角色不够（例如只读成员写入、非 owner 改标题） */
  "FORBIDDEN",
  /** 资源不存在，或不是该行程的成员（不暴露行程是否存在） */
  "NOT_FOUND",
  /** 请求体或参数没有通过 zod 校验 */
  "INVALID_REQUEST",
  /** 请求体超过 64 KB，或文档超过 1 MB */
  "PAYLOAD_TOO_LARGE",
  /** 触发限流（429） */
  "RATE_LIMITED",
  /** 地理服务当日额度用尽（503） */
  "GEO_QUOTA",
  /** 上游地理服务出错 */
  "UPSTREAM_ERROR",
  /** 加入链接的 token 无效或已被重置 */
  "INVITE_INVALID",
  /** 身份转移 token 无效、已过期或已使用 */
  "TRANSFER_INVALID",
  /** 超过数量上限（天数、站点数等，见 §5.4） */
  "LIMIT_REACHED",
  /** 仅前端使用：请求没能到达服务端（断网、超时） */
  "NETWORK",
  /** 未预期的服务端错误 */
  "INTERNAL",
] as const

export type ErrorCode = (typeof ERROR_CODES)[number]

export function isErrorCode(value: unknown): value is ErrorCode {
  return typeof value === "string" && (ERROR_CODES as readonly string[]).includes(value)
}
