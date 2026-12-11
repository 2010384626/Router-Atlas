import { MARK } from "./geometry"

export const GRIDS = {
  poster: { cols: 51, rows: 21 },
  88: { cols: 35, rows: 15 },
  64: { cols: 29, rows: 13 },
  44: { cols: 23, rows: 11 },
} as const
export type Preset = keyof typeof GRIDS

// DESIGN §9.1. Ink and width both change in six steps; no blur, per-frame color mixing or noise.
export const ICE = "#ECF7FF"
export const FIELD_BACKGROUND =
  "radial-gradient(ellipse at 12% 6%, #ECF7FF24, transparent 54%), linear-gradient(155deg, #2C5DF9 0%, #1E4EEB 54%, #153ED0 100%)"
export const PWM = [
  { width: 0.115, ink: `${ICE}35` },
  { width: 0.25, ink: `${ICE}66` },
  { width: 0.39, ink: `${ICE}99` },
  { width: 0.53, ink: `${ICE}C4` },
  { width: 0.665, ink: `${ICE}EB` },
  { width: 0.8, ink: ICE },
] as const
export const BAR_HEIGHT = 0.9
export const CYCLE_MS = 3800
export const SCAN_MS = 2550

const unit = (n: number) => Math.min(1, Math.max(0, n))
const peak = (offset: number, radius: number) => Math.max(0, 1 - Math.abs(offset) / radius)
const tilt = (MARK.orbit.tilt * Math.PI) / 180
const cos = Math.cos(tilt)
const sin = Math.sin(tilt)

function orbitDistance(dx: number, dy: number) {
  const u = (dx * cos + dy * sin) / MARK.orbit.rx
  const v = (-dx * sin + dy * cos) / MARK.orbit.ry
  return Math.sqrt(u * u + v * v)
}

// x(t) of the north-east cubic. Its y(t) is -x(1-t) by reflection.
function cubicReach(t: number) {
  const { radius, near, far } = MARK.star
  const s = 1 - t
  return 3 * s * s * t * near + 3 * s * t * t * far + t * t * t * radius
}

function starHalfHeight(x: number) {
  if (x >= MARK.star.radius) return 0
  let a = 0
  let b = 1
  for (let i = 0; i < 12; i++) {
    const t = (a + b) / 2
    if (cubicReach(t) < x) a = t
    else b = t
  }
  return cubicReach(1 - (a + b) / 2)
}

function tipCoverage(distance: number, pitch: number) {
  const overlap = unit((MARK.star.radius + pitch / 2 - distance) / pitch)
  const taper = unit((distance / MARK.star.radius - 0.4) / 0.6)
  return Math.sqrt(overlap) * (1 - 0.48 * taper)
}

export interface Cell {
  x: number
  y: number
  orbit: number
  star: number
  light: number
  rim: number
}

/** Independent area samples. A single isotropic average of the final silhouette loses the tips. */
function sample(dx: number, dy: number, w: number, h: number): Cell {
  let orbit = 0
  let star = 0
  const ax = Math.abs(dx)
  const ay = Math.abs(dy)
  const nearStar = ax < MARK.star.radius + w / 2 && ay < MARK.star.radius + h / 2
  const horizontal = ax >= ay
  for (const u of [-0.375, -0.125, 0.125, 0.375]) {
    // Narrow the footprint ACROSS an arm, not along it. This keeps E/W legible in tall cells.
    const extent = nearStar ? starHalfHeight(Math.abs(dx + u * w * (horizontal ? 1 : 0.65))) : 0
    for (const v of [-0.375, -0.125, 0.125, 0.375]) {
      if (orbitDistance(dx + u * w, dy + v * h) <= 1) orbit += 1 / 16
      if (extent > Math.abs(dy + v * h * (horizontal ? 0.57 : 1))) star += 1 / 16
    }
  }
  // Conserve each needle's reach inside its terminal cell, but taper its weight on the way
  // there. Giving every axial cell full coverage turns the curved cutout into a blunt plus.
  if (ax < w / 4) star = Math.max(star, tipCoverage(ay, h))
  if (ay < h / 4) star = Math.max(star, tipCoverage(ax, w))
  const radius = orbitDistance(dx, dy)
  return {
    x: dx + MARK.center,
    y: dy + MARK.center,
    orbit,
    star,
    // Keep the entire orbit body luminous so the hollow STAR_PATH cutout reads crisply
    // along all four concave edges and sharp tips, while preserving shoulder luminance.
    light: orbit * (0.78 + 0.22 * unit(Math.abs(dx * cos + dy * sin) / (MARK.orbit.rx - w))),
    rim: peak(radius - 1, 0.23),
  }
}

/** All Bezier inversion and mask sampling are paid once per mount, never on the animation path. */
export function makeField(preset: Preset) {
  const { cols, rows } = GRIDS[preset]
  const w = MARK.size / cols
  const h = MARK.size / rows
  const cells = Array.from({ length: cols * rows }, (_, i) =>
    sample(
      ((i % cols) + 0.5) * w - MARK.center,
      (Math.floor(i / cols) + 0.5) * h - MARK.center,
      w,
      h,
    ),
  )
  return { cells, w, h }
}

export interface Lens {
  x: number
  y: number
  strength: number
}
export interface Pulse {
  x: number
  y: number
  progress: number
}

/** PWM only: neither the positions of the cells nor the geometry of the mark move. */
export function levelAt(cell: Cell, scan: number | null, lens: Lens | null, pulse: Pulse | null) {
  let light = cell.light
  if (scan !== null) {
    const band = peak(cell.x + (cell.y - MARK.center) * 0.45 - (-22 + 108 * scan), 7)
    const harmonic = Math.sin(cell.x * 0.26 + cell.y * 0.14 - scan * Math.PI * 2)
    light += band * 0.33 + 0.09 * cell.rim * harmonic * Math.sin(scan * Math.PI)
  }
  if (lens && lens.strength > 0) {
    const dx = cell.x - lens.x
    const dy = cell.y - lens.y
    const radius = Math.sqrt(dx * dx + dy * dy)
    const slit = peak(dx, 3.2) * (0.45 + 0.55 * peak(dy, 32))
    const fresnel = (0.5 + 0.5 * Math.cos(radius * 1.12)) * peak(radius, 17)
    light += lens.strength * (0.52 * slit + 0.28 * fresnel)
  }
  if (pulse) {
    const distance = Math.hypot(cell.x - pulse.x, cell.y - pulse.y)
    light += (1 - pulse.progress) * peak(distance - pulse.progress * 84, 3) * 0.8
  }
  return Math.round(unit(light * (1 - cell.star)) * (PWM.length - 1))
}
