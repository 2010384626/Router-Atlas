/** WCAG relative luminance for the six-digit sRGB colors used by the map and day tokens. */
function luminance(hex: string) {
  if (!/^#[\da-f]{6}$/i.test(hex)) return undefined
  const linear = (offset: number) => {
    const srgb = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
  }
  return linear(1) * 0.2126 + linear(3) * 0.7152 + linear(5) * 0.0722
}

export function contrastRatio(a: string, b: string): number {
  const x = luminance(a)
  const y = luminance(b)
  if (x === undefined || y === undefined) return 0
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

/** DESIGN §2.4: the two on-fill inks are fixed (they do not invert in night mode). */
export function chipTextColor(color: string | undefined): string | undefined {
  if (!color) return undefined
  const dark = contrastRatio(color, "#0f1222")
  const light = contrastRatio(color, "#ffffff")
  if (Math.max(dark, light) < 4.5) return undefined
  return dark >= light ? "var(--day-0-on)" : "var(--day-2-on)"
}
