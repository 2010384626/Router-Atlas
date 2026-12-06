import "i18next"
import type { Messages } from "@/locales/zh-CN"

// 让 t("namespace.key") 有类型检查：键写错会在 typecheck 阶段报错。
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation"
    resources: { translation: Messages }
    returnNull: false
  }
}
