/** Only browser-safe VITE_ variables belong here. */
export const webEnv = {
  mapProvider: import.meta.env.VITE_MAP_PROVIDER === "tencent" ? "tencent" : "mock",
  tencentMapKey: String(import.meta.env.VITE_TENCENT_MAP_KEY ?? ""),
  tencentStyleLight: String(import.meta.env.VITE_TENCENT_STYLE_LIGHT ?? ""),
  tencentStyleDark: String(import.meta.env.VITE_TENCENT_STYLE_DARK ?? ""),
} as const
