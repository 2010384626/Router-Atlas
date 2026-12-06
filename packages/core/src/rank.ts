/**
 * 顺序键（PLAN.md §7.1）：封装 fractional-indexing。
 *
 * 键是 base62 字符串，按普通字符串比较（`<`，即 UTF-16 码元顺序，不用 localeCompare）排序，
 * 任何运行环境下结果都一样。文档里天与站点的顺序都由 (rank, id) 决定，见 compareRanked。
 */
import { generateKeyBetween, generateNKeysBetween } from "fractional-indexing"

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

function assertOrdered(before: string | null, after: string | null): void {
  // 底层库遇到颠倒的两个键会悄悄交换，这里不允许：颠倒说明调用方取错了邻居
  if (before !== null && after !== null && !(before < after)) {
    throw new RangeError(
      `rank: expected before < after, got ${JSON.stringify(before)} and ${JSON.stringify(after)}`,
    )
  }
}

/**
 * 生成一个介于 before 与 after 之间的键；before 为 null 表示开头，after 为 null 表示末尾。
 * 两个都给时必须 before < after，相等或颠倒都抛 RangeError；键不合法（不是本模块生成的）也抛 RangeError。
 */
export function rankBetween(before: string | null, after: string | null): string {
  assertOrdered(before, after)
  try {
    return generateKeyBetween(before, after)
  } catch (error) {
    throw new RangeError(`rank: invalid key (${errorMessage(error)})`)
  }
}

/** 生成 n 个介于 before 与 after 之间、严格递增的键（约束同 rankBetween；n 须为非负整数） */
export function ranksBetween(before: string | null, after: string | null, n: number): string[] {
  if (!Number.isSafeInteger(n) || n < 0) {
    throw new RangeError(`rank: n must be a non-negative integer, got ${n}`)
  }
  assertOrdered(before, after)
  try {
    return generateNKeysBetween(before, after, n)
  } catch (error) {
    throw new RangeError(`rank: invalid key (${errorMessage(error)})`)
  }
}

/** 生成 n 个严格递增的键（applyOrder 用）：a0, a1, … */
export function ranksFor(n: number): string[] {
  return ranksBetween(null, null, n)
}

/** 按 (rank, id) 升序比较：先比 rank，相同再比 id，都用普通字符串比较 */
export function compareRanked(
  a: { readonly rank: string; readonly id: string },
  b: { readonly rank: string; readonly id: string },
): number {
  if (a.rank !== b.rank) return a.rank < b.rank ? -1 : 1
  if (a.id !== b.id) return a.id < b.id ? -1 : 1
  return 0
}
