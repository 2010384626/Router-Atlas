import { MARK, STAR_PATH } from "./geometry"
import {
  BAR_HEIGHT,
  type Cell,
  type Lens,
  levelAt,
  makeField,
  type Preset,
  type Pulse,
  PWM,
} from "./lineField"

/** Quantize the light, not the logo outline. Both stencils use the flat mark's 64-unit
 * coordinate system. The caller scales that system once to the physical backing store. */
export function createFieldPainter(ctx: CanvasRenderingContext2D, preset: Preset) {
  const { cells, w, h } = makeField(preset)
  const barH = h * BAR_HEIGHT
  const widths = PWM.map((p) => p.width * w)
  const sky = cells.filter((cell) => cell.orbit < 1).map((cell) => ({ ...cell, light: 0, star: 0 }))
  // The exact STAR_PATH cutout is punched out with destination-out below; keep surface bars
  // at full luminance right up to the vector edge so the four needle tips never turn boxy,
  // then fill the star interior with the same subtle level-0 background hairlines as the sky.
  const surface = cells.filter((cell) => cell.orbit > 0).map((cell) => ({ ...cell, star: 0 }))
  const aperture = cells
    .filter(
      (cell) =>
        Math.abs(cell.x - MARK.center) <= MARK.star.radius + w &&
        Math.abs(cell.y - MARK.center) <= MARK.star.radius + h,
    )
    .map((cell) => ({ ...cell, light: 0, star: 0 }))
  const orbit = new Path2D()
  orbit.ellipse(
    MARK.center,
    MARK.center,
    MARK.orbit.rx,
    MARK.orbit.ry,
    (MARK.orbit.tilt * Math.PI) / 180,
    0,
    Math.PI * 2,
  )
  const star = new Path2D(STAR_PATH)

  function bars(part: Cell[], scan: number | null, lens: Lens | null, pulse: Pulse | null) {
    let previous = -1
    for (const cell of part) {
      const level = levelAt(cell, scan, lens, pulse)
      if (level !== previous) ctx.fillStyle = PWM[level].ink
      previous = level
      const barW = widths[level]
      ctx.fillRect(cell.x - barW / 2, cell.y - barH / 2, barW, barH)
    }
  }

  return (scan: number | null, lens: Lens | null = null, pulse: Pulse | null = null) => {
    ctx.clearRect(0, 0, MARK.size, MARK.size)
    bars(sky, scan, lens, pulse)
    ctx.save()
    ctx.globalCompositeOperation = "destination-out"
    ctx.fillStyle = "#000"
    ctx.fill(orbit)
    ctx.restore()
    ctx.save()
    ctx.clip(orbit)
    bars(surface, scan, lens, pulse)
    ctx.globalCompositeOperation = "destination-out"
    ctx.fillStyle = "#000"
    ctx.fill(star)
    ctx.globalCompositeOperation = "source-over"
    ctx.clip(star)
    bars(aperture, scan, lens, pulse)
    ctx.restore()
  }
}
