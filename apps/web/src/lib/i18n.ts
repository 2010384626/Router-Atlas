import i18n from "i18next"
import { initReactI18next, useTranslation } from "react-i18next"
import { en } from "@/locales/en"
import { zhCN } from "@/locales/zh-CN"

/**
 * 界面语言（PLAN.md §10.4）。顺序：localStorage 的 ra.lang（用户手动选过）→ navigator.languages。
 * 切换后立即生效，不刷新页面；同步设置 <html lang> 与页面标题。
 */
export const LANGS = ["zh-CN", "en"] as const
export type Lang = (typeof LANGS)[number]

export const LANG_STORAGE_KEY = "ra.lang"

function isLang(value: unknown): value is Lang {
  return value === "zh-CN" || value === "en"
}

/**
 * 按浏览器语言列表的先后顺序，取第一个能匹配的：zh* → zh-CN，en* → en；都不匹配时用 en。
 */
export function detectLang(
  stored: string | null = safeGetStoredLang(),
  languages: readonly string[] = typeof navigator === "undefined"
    ? []
    : navigator.languages?.length
      ? navigator.languages
      : [navigator.language],
): Lang {
  if (isLang(stored)) return stored
  for (const raw of languages) {
    const tag = raw.toLowerCase()
    if (tag.startsWith("zh")) return "zh-CN"
    if (tag.startsWith("en")) return "en"
  }
  return "en"
}

function safeGetStoredLang(): string | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage.getItem(LANG_STORAGE_KEY)
  } catch {
    return null
  }
}

function syncDocument(lang: Lang) {
  document.documentElement.lang = lang
  document.title = i18n.t("common.appName")
}

export function initI18n() {
  const lng = detectLang()
  void i18n.use(initReactI18next).init({
    resources: {
      "zh-CN": { translation: zhCN },
      en: { translation: en },
    },
    lng,
    fallbackLng: "zh-CN",
    supportedLngs: [...LANGS],
    interpolation: { escapeValue: false },
    returnNull: false,
    initAsync: false,
  })
  syncDocument(lng)
  return i18n
}

export function setLang(lang: Lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    // 写不进去时仍然切换，只是不持久化
  }
  void i18n.changeLanguage(lang)
  syncDocument(lang)
}

/** 当前界面语言。 */
export function useLang(): Lang {
  const { i18n: instance } = useTranslation()
  const lang = instance.resolvedLanguage ?? instance.language
  return isLang(lang) ? lang : "zh-CN"
}

export { i18n }
