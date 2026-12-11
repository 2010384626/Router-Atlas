/** The single 64-unit master for the SVG, sampler, source reveal and static assets. */
export const MARK = {
  size: 64,
  center: 32,
  corner: 18,
  paper: "#FFFFFF",
  ink: "#3B62E6",
  orbit: { rx: 22, ry: 11.5, tilt: -30 },
  // One cubic from the north to the east tip, relative to the center. The other three rotate it.
  star: { radius: 10.5, near: 0.6, far: 3.8 },
} as const

const { center, orbit, star } = MARK
export const VIEW_BOX = `0 0 ${MARK.size} ${MARK.size}`
export const ORBIT_TRANSFORM = `rotate(${orbit.tilt} ${center} ${center})`

function quarter(turn: number, x: number, y: number) {
  for (let i = 0; i < turn; i++) [x, y] = [-y, x]
  return `${center + x} ${center + y}`
}

export const STAR_PATH = `M${center} ${center - star.radius} ${[0, 1, 2, 3]
  .map(
    (turn) =>
      `C${quarter(turn, star.near, -star.far)} ${quarter(turn, star.far, -star.near)} ${quarter(turn, star.radius, 0)}`,
  )
  .join(" ")} Z`
