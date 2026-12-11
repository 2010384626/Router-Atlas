import type { Locator } from "@playwright/test"

/** Compare the hollow 4-point star cutout on the live canvas against an independent browser
 * raster of the flat SVG master. The star interior must be transparent (revealing the cobalt
 * line-field background) while ice-blue PWM bars frame all four concave sides. */
export async function compareCenter(canvas: Locator, flatSvg: string) {
  return canvas.evaluate(async (live: HTMLCanvasElement, svgText) => {
    const { width, height } = live
    const source = new DOMParser().parseFromString(svgText, "image/svg+xml").documentElement
    source.setAttribute("width", String(width))
    source.setAttribute("height", String(height))
    const img = new Image()
    img.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(source))}`
    await img.decode()
    const reference = document.createElement("canvas")
    reference.width = width
    reference.height = height
    const ctx = reference.getContext("2d")
    const liveCtx = live.getContext("2d")
    if (!ctx || !liveCtx) throw new Error("Canvas not available")
    ctx.drawImage(img, 0, 0)

    const refData = ctx.getImageData(0, 0, width, height).data
    const liveData = liveCtx.getImageData(0, 0, width, height).data
    const cx = Math.floor(width / 2)
    const cy = Math.floor(height / 2)

    // Flood-fill the pure-white 4-point star at the center of the flat SVG raster.
    const expected = new Set<number>()
    const stack = [cy * width + cx]
    while (stack.length) {
      const p = stack.pop() as number
      if (p < 0 || p >= width * height || expected.has(p)) continue
      const i = p * 4
      if (Math.min(refData[i], refData[i + 1], refData[i + 2], refData[i + 3]) < 248) continue
      expected.add(p)
      if (p % width) stack.push(p - 1)
      if (p % width < width - 1) stack.push(p + 1)
      stack.push(p - width, p + width)
    }

    let hollowOrHairline = 0
    let hairlineInside = 0
    let whiteInside = 0
    let insideAlphaSum = 0
    let left = width
    let right = -1
    let top = height
    let bottom = -1
    for (const p of expected) {
      const i = p * 4
      const a = liveData[i + 3]
      insideAlphaSum += a
      if (a <= 96) hollowOrHairline++
      if (a > 8 && a <= 180) hairlineInside++
      if (Math.min(liveData[i], liveData[i + 1], liveData[i + 2], a) >= 248) {
        whiteInside++
      }
      const x = p % width
      const y = Math.floor(p / width)
      left = Math.min(left, x)
      right = Math.max(right, x)
      top = Math.min(top, y)
      bottom = Math.max(bottom, y)
    }

    // Verify all four concave bays immediately outside STAR_PATH contain bright ice-blue bars
    // (proving the cutout keeps the four concave curves rather than punching a square/circle).
    const bayCounts = [0, 0, 0, 0] // NE, SE, SW, NW
    let bayAlphaSum = 0
    let bayPixels = 0
    for (let y = top; y <= bottom; y++) {
      for (let x = left; x <= right; x++) {
        const p = y * width + x
        if (expected.has(p)) continue
        const i = p * 4
        bayAlphaSum += liveData[i + 3]
        bayPixels++
        if (liveData[i + 3] < 80) continue
        const dx = x - cx
        const dy = y - cy
        if (dx === 0 || dy === 0) continue
        const q = dx > 0 ? (dy < 0 ? 0 : 1) : dy > 0 ? 2 : 3
        bayCounts[q]++
      }
    }

    return {
      expected: expected.size,
      apertureRatio: expected.size ? hollowOrHairline / expected.size : 0,
      hairlineInside,
      whiteInside,
      meanInsideAlpha: expected.size ? insideAlphaSum / expected.size : 0,
      meanBayAlpha: bayPixels ? bayAlphaSum / bayPixels : 0,
      minBayBars: Math.min(...bayCounts),
      bayCounts,
    }
  }, flatSvg)
}
