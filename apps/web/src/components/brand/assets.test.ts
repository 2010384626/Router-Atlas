import { readFileSync } from "node:fs"
import { expect, it } from "vitest"
import { ORBIT_TRANSFORM, STAR_PATH } from "./geometry"

const assets = new URL("../../../public/brand/", import.meta.url)

function pngSize(name: string) {
  const png = readFileSync(new URL(name, assets))
  expect([...png.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10])
  expect(png.toString("ascii", 12, 16)).toBe("IHDR")
  return `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`
}

it("ships the flat SVG master, both maskable app icons and a real social preview", () => {
  const svg = readFileSync(new URL("favicon.svg", assets), "utf8")
  expect(svg).toContain("<title>Route Atlas</title>")
  expect(svg).toContain(`transform="${ORBIT_TRANSFORM}"`)
  expect(svg).toContain(`d="${STAR_PATH}"`)
  const manifest = JSON.parse(readFileSync(new URL("site.webmanifest", assets), "utf8")) as {
    start_url: string
    icons: { src: string; sizes: string; type: string; purpose: string }[]
  }
  expect(manifest.start_url).toBe("/")
  expect(manifest.icons.map((icon) => icon.sizes)).toEqual(["192x192", "512x512"])
  for (const icon of manifest.icons) {
    expect(icon.type).toBe("image/png")
    expect(icon.purpose).toContain("maskable")
    expect(pngSize(icon.src)).toBe(icon.sizes)
  }
  expect(pngSize("share.png")).toBe("1200x630")
  const html = readFileSync(new URL("../../../index.html", import.meta.url), "utf8")
  for (const name of ["favicon.svg", "site.webmanifest", "share.png"]) {
    expect(html).toContain(`/brand/${name}`)
  }
})
