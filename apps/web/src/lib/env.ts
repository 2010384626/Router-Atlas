/** Only browser-safe VITE_ variables belong here. Use the effective provider even if no key is set. */
const tencentMapKey = String(import.meta.env.VITE_TENCENT_MAP_KEY ?? "")
export const webEnv = {
  mapProvider:
    import.meta.env.VITE_MAP_PROVIDER === "tencent" && tencentMapKey ? "tencent" : "mock",
  tencentMapKey,
  tencentStyleLight: String(import.meta.env.VITE_TENCENT_STYLE_LIGHT ?? ""),
  tencentStyleDark: String(import.meta.env.VITE_TENCENT_STYLE_DARK ?? ""),
} as const
