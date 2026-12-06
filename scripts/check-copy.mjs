// 文案检查（PLAN.md §10.4 "文案检查脚本"），纳入 `npm run check`。运行：`tsx scripts/check-copy.mjs`
// （tsx 负责加载下面 import 的 TypeScript 模块）。
//
// 1. 扫描 apps/web/src 下的 .ts / .tsx，排除 locales/、测试文件（*.test.* / *.spec.*）和
//    fixtures/ 下的夹具数据；去掉注释后仍出现中日韩文字（汉字、假名、谚文、注音）或中日韩标点
//    （，。「」（）：；！？、… 以及全角符号）的行，报出 `路径:行:列` 和这一行的内容。
// 2. 展开 zh-CN.ts 与 en.ts 的嵌套对象后比较键集合：缺键、多键；值必须是非空字符串；
//    `_one` / `_other` 复数键必须成对；同一个键在两种语言里的 {{插值}} 变量必须一致。
// 3. packages/core/src/schema.ts 的每个 ERROR_CODES 在两个语言文件的 errors.<CODE> 下都有非空文案。
//
// 有问题时打印汇总并以退出码 1 结束；全部通过时只打印一行 OK。
//
// 去注释是"轻量分词"，不是完整的 TypeScript 解析：识别 // 行注释、块注释（含 JSDoc 与 JSX 里的
// {/* */}）、单双引号字符串、模板字符串（含 ${} 嵌套）以及出现在常见位置的正则字面量，
// 所以字符串和网址里的 "//" 不会被当成注释。已知局限（都只可能漏报，不会误报注释里的中文）：
// - JSX 文本不是字符串：JSX 文本里出现 "//" 或 "/*" 时，会把这一行剩下的部分（或到下一个
//   "*/" 为止）当成注释；JSX 文本里的撇号会被当成字符串开头，影响范围到行尾为止。
// - 正则字面量按前一个有意义的字符推断（例如 `= /x/`、`(/x/`、`return /x/`）；`)`、`]`、`}`
//   之后的 "/" 一律当作除号。

import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const ROOT = fileURLToPath(new URL("..", import.meta.url))
const WEB_SRC = path.join(ROOT, "apps", "web", "src")
const LOCALES_DIR = path.join(WEB_SRC, "locales")
const SCHEMA_FILE = path.join(ROOT, "packages", "core", "src", "schema.ts")

/** 中日韩文字：汉字、平假名、片假名、谚文、注音。 */
const CJK_SCRIPTS =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u
/** 中日韩标点所在的 Unicode 区段（按码位写，源码里不出现这些字符本身）。 */
const CJK_PUNCTUATION_RANGES = [
  [0x3000, 0x303f], // CJK 符号和标点：、。「」『』【】〈〉以及全角空格
  [0xff00, 0xffef], // 全角 / 半角形式：，：；！？（）以及半角片假名
  [0xfe10, 0xfe1f], // 竖排标点
  [0xfe30, 0xfe4f], // CJK 兼容形式
  [0x2026, 0x2026], // 省略号
]
/** 中日韩文字或标点。 */
export const CJK_PATTERN = new RegExp(
  `[${CJK_SCRIPTS.source.slice(1, -1)}${CJK_PUNCTUATION_RANGES.map(
    ([from, to]) => `${String.fromCodePoint(from)}-${String.fromCodePoint(to)}`,
  ).join("")}]`,
  "u",
)

/** 这些关键字之后的 "/" 是正则字面量的开头，而不是除号。 */
const KEYWORDS_BEFORE_REGEX = new Set([
  "return",
  "typeof",
  "instanceof",
  "in",
  "of",
  "new",
  "delete",
  "void",
  "throw",
  "case",
  "do",
  "else",
  "yield",
  "await",
])
/** 这些符号之后的 "/" 是正则字面量的开头。不含 `<`（JSX 的 `</div>`）以及 `)`、`]`、`}`（按除号处理）。 */
const PUNCTUATORS_BEFORE_REGEX = "(,=:[!&|?{;~^%*+->"

const isIdentChar = (ch) => /[\p{ID_Continue}$]/u.test(ch)

/**
 * 把源码里的注释替换成空格（保留换行），其余字符原样保留，所以行号和列号不变。
 * @param {string} src
 * @returns {string}
 */
export function stripComments(src) {
  const out = src.split("")
  const blank = (from, to) => {
    for (let k = from; k < to; k++) if (out[k] !== "\n" && out[k] !== "\r") out[k] = " "
  }
  const n = src.length
  /** 每个未闭合的 `${` 开始时的花括号深度 */
  const templateStack = []
  let braceDepth = 0
  let inTemplate = false
  let prevSignificant = ""
  let prevWord = ""
  let i = 0

  /** 从 start（开头的引号之后）扫到配对的引号；遇到换行就结束（未闭合的字符串到行尾为止）。 */
  const skipQuoted = (start, quote) => {
    let k = start
    while (k < n) {
      const ch = src[k]
      if (ch === "\\") k += 2
      else if (ch === quote) return k + 1
      else if (ch === "\n") return k
      else k++
    }
    return n
  }

  /** 模板字符串的文字部分：返回 [结束位置, 是否停在 "${"]。 */
  const skipTemplateText = (start) => {
    let k = start
    while (k < n) {
      const ch = src[k]
      if (ch === "\\") k += 2
      else if (ch === "`") return [k + 1, false]
      else if (ch === "$" && src[k + 1] === "{") return [k + 2, true]
      else k++
    }
    return [n, false]
  }

  /** 尝试把 start 处的 "/" 当作正则字面量读完（不跨行）；读不成时返回 -1。 */
  const skipRegex = (start) => {
    let k = start + 1
    let inClass = false
    while (k < n) {
      const ch = src[k]
      if (ch === "\n") return -1
      if (ch === "\\") k += 2
      else if (inClass) {
        if (ch === "]") inClass = false
        k++
      } else if (ch === "[") {
        inClass = true
        k++
      } else if (ch === "/") {
        k++
        while (k < n && /[a-z]/i.test(src[k])) k++
        return k
      } else k++
    }
    return -1
  }

  const regexAllowed = () => {
    if (prevSignificant === "") return true
    if (isIdentChar(prevSignificant)) return KEYWORDS_BEFORE_REGEX.has(prevWord)
    return PUNCTUATORS_BEFORE_REGEX.includes(prevSignificant)
  }

  while (i < n) {
    if (inTemplate) {
      const [end, interpolation] = skipTemplateText(i)
      i = end
      inTemplate = false
      if (interpolation) {
        templateStack.push(braceDepth)
        prevSignificant = "{"
        prevWord = ""
      } else {
        prevSignificant = "`"
        prevWord = ""
      }
      continue
    }

    const ch = src[i]
    const next = src[i + 1]

    if (ch === "/" && next === "/") {
      let end = src.indexOf("\n", i)
      if (end === -1) end = n
      blank(i, end)
      i = end
      continue
    }
    if (ch === "/" && next === "*") {
      const close = src.indexOf("*/", i + 2)
      const end = close === -1 ? n : close + 2
      blank(i, end)
      i = end
      continue
    }
    if (ch === '"' || ch === "'") {
      i = skipQuoted(i + 1, ch)
      prevSignificant = ch
      prevWord = ""
      continue
    }
    if (ch === "`") {
      inTemplate = true
      i++
      continue
    }
    if (ch === "/" && regexAllowed()) {
      const end = skipRegex(i)
      if (end !== -1) {
        i = end
        prevSignificant = "/"
        prevWord = ""
        continue
      }
    }
    if (ch === "{") {
      braceDepth++
    } else if (ch === "}") {
      if (templateStack.length > 0 && templateStack[templateStack.length - 1] === braceDepth) {
        templateStack.pop()
        inTemplate = true
        i++
        continue
      }
      braceDepth--
    }

    if (!/\s/.test(ch)) {
      if (isIdentChar(ch)) {
        // 紧挨着上一个标识符字符时接着拼；中间隔了空白、引号或注释就是新词
        prevWord = i > 0 && isIdentChar(src[i - 1]) ? prevWord + ch : ch
      } else {
        prevWord = ""
      }
      prevSignificant = ch
    }
    i++
  }
  return out.join("")
}

/**
 * 找出去掉注释后仍含中日韩字符的行。
 * @param {string} src
 * @returns {{ line: number, col: number, text: string }[]} 行号与列号从 1 开始；text 是原始行
 */
export function findCjk(src) {
  const original = src.split("\n")
  const stripped = stripComments(src).split("\n")
  const hits = []
  stripped.forEach((line, index) => {
    const match = CJK_PATTERN.exec(line)
    if (match) hits.push({ line: index + 1, col: match.index + 1, text: original[index].trim() })
  })
  return hits
}

/** 列出要扫描的源码文件（绝对路径，已排序）。 */
function listSourceFiles(dir) {
  const files = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (full === LOCALES_DIR || entry.name === "fixtures" || entry.name === "node_modules")
        continue
      files.push(...listSourceFiles(full))
    } else if (/\.tsx?$/.test(entry.name) && !/\.(test|spec)\.tsx?$/.test(entry.name)) {
      files.push(full)
    }
  }
  return files.sort()
}

/** 把嵌套的文案对象展开成 "a.b.c" → 值。 */
function flatten(value, prefix = "", out = new Map()) {
  for (const [key, child] of Object.entries(value)) {
    const fullKey = prefix ? `${prefix}.${key}` : key
    if (child !== null && typeof child === "object" && !Array.isArray(child)) {
      flatten(child, fullKey, out)
    } else {
      out.set(fullKey, child)
    }
  }
  return out
}

function describeValue(value) {
  if (value === null) return "null"
  if (Array.isArray(value)) return "an array"
  return `a ${typeof value}`
}

function placeholders(text) {
  return [...new Set([...text.matchAll(/\{\{\s*([^\s,}]+)/g)].map((m) => m[1]))].sort()
}

/**
 * 比较两个语言文件，并检查错误码文案。
 * @param {Record<string, Record<string, unknown>>} locales 文件名 → 文案对象，第一个是基准
 * @param {readonly string[]} errorCodes
 * @returns {{ problems: string[], keyCount: number }}
 */
export function checkLocales(locales, errorCodes) {
  const problems = []
  const entries = Object.entries(locales).map(([file, messages]) => [file, flatten(messages)])
  const [baseFile, base] = entries[0]

  for (const [file, flat] of entries) {
    for (const [key, value] of flat) {
      if (typeof value !== "string") {
        problems.push(`${file}: ${key} is ${describeValue(value)}, expected a string`)
      } else if (value.trim() === "") {
        problems.push(`${file}: ${key} is an empty string`)
      }
      const plural = /^(.*)_(one|other)$/.exec(key)
      if (plural) {
        const partner = `${plural[1]}_${plural[2] === "one" ? "other" : "one"}`
        if (!flat.has(partner)) problems.push(`${file}: ${key} has no matching ${partner}`)
      }
    }
    if (file === baseFile) continue
    for (const key of base.keys()) {
      if (!flat.has(key)) problems.push(`${file}: missing key ${key} (present in ${baseFile})`)
    }
    for (const key of flat.keys()) {
      if (!base.has(key)) problems.push(`${file}: extra key ${key} (not in ${baseFile})`)
    }
    for (const [key, value] of flat) {
      const baseValue = base.get(key)
      if (typeof value !== "string" || typeof baseValue !== "string") continue
      const ours = placeholders(value).join(", ")
      const theirs = placeholders(baseValue).join(", ")
      if (ours !== theirs) {
        problems.push(
          `${file}: ${key} uses {{${ours || "-"}}} but ${baseFile} uses {{${theirs || "-"}}}`,
        )
      }
    }
  }

  for (const code of errorCodes) {
    for (const [file, flat] of entries) {
      const value = flat.get(`errors.${code}`)
      if (typeof value !== "string" || value.trim() === "") {
        problems.push(`${file}: errors.${code} has no copy (error code from packages/core)`)
      }
    }
  }

  return { problems, keyCount: base.size }
}

const toPosix = (file) => path.relative(ROOT, file).split(path.sep).join("/")

async function main() {
  const importTs = (file) => import(pathToFileURL(file).href)
  const [{ zhCN }, { en }, { ERROR_CODES }] = await Promise.all([
    importTs(path.join(LOCALES_DIR, "zh-CN.ts")),
    importTs(path.join(LOCALES_DIR, "en.ts")),
    importTs(SCHEMA_FILE),
  ])

  const files = listSourceFiles(WEB_SRC)
  const cjkHits = []
  for (const file of files) {
    for (const hit of findCjk(readFileSync(file, "utf8"))) {
      const snippet = hit.text.length > 120 ? `${hit.text.slice(0, 117)}...` : hit.text
      cjkHits.push(`${toPosix(file)}:${hit.line}:${hit.col}  ${snippet}`)
    }
  }

  const { problems: localeProblems, keyCount } = checkLocales(
    { "zh-CN.ts": zhCN, "en.ts": en },
    ERROR_CODES,
  )

  const total = cjkHits.length + localeProblems.length
  if (total === 0) {
    console.log(
      `check-copy OK: ${files.length} source files have no CJK text outside comments; ` +
        `zh-CN.ts and en.ts share ${keyCount} keys; all ${ERROR_CODES.length} error codes have copy.`,
    )
    return
  }

  console.error(`check-copy FAILED: ${total} problem${total === 1 ? "" : "s"}`)
  if (cjkHits.length > 0) {
    console.error(
      `\nCJK text outside comments in apps/web/src (${cjkHits.length}). ` +
        "Move user-facing copy into apps/web/src/locales/zh-CN.ts and en.ts:",
    )
    for (const hit of cjkHits) console.error(`  ${hit}`)
  }
  if (localeProblems.length > 0) {
    console.error(`\nLocale files (${localeProblems.length}), apps/web/src/locales:`)
    for (const problem of localeProblems) console.error(`  ${problem}`)
  }
  process.exitCode = 1
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : ""
const samePath = (a, b) =>
  process.platform === "win32" ? a.toLowerCase() === b.toLowerCase() : a === b
if (samePath(invokedPath, fileURLToPath(import.meta.url))) await main()
