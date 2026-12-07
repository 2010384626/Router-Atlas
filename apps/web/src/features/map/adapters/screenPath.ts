export interface ScreenPoint {
  x: number
  y: number
}

function distanceSquared(p: ScreenPoint, a: ScreenPoint, b: ScreenPoint) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const length = dx * dx + dy * dy
  const t =
    length === 0 ? 0 : Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / length))
  return (p.x - a.x - t * dx) ** 2 + (p.y - a.y - t * dy) ** 2
}

/** Screen-only Douglas–Peucker, at most a quarter physical pixel of error.
 * Never touches stored GCJ-02 geometry. Re-evaluated after zoom; endpoints and visible bends survive.
 */
export function screenPath<T extends ScreenPoint>(points: T[], tolerance = 0.25): T[] {
  if (points.length < 3 || tolerance <= 0) return points
  const keep = new Set([0, points.length - 1])
  const stack: Array<[number, number]> = [[0, points.length - 1]]
  const limit = tolerance * tolerance
  let work = points.length * 32
  while (stack.length) {
    const range = stack.pop()
    if (!range) break
    const [first, last] = range
    const a = points[first]
    const b = points[last]
    if (!a || !b) continue
    let furthest = -1
    let distance = limit
    for (let index = first + 1; index < last; index++) {
      // Pathological zigzags can make DP quadratic. Keep the complete original instead.
      if (--work < 0) return points
      const point = points[index]
      if (!point) continue
      const next = distanceSquared(point, a, b)
      if (next > distance) {
        distance = next
        furthest = index
      }
    }
    if (furthest >= 0) {
      keep.add(furthest)
      stack.push([first, furthest], [furthest, last])
    }
  }
  return points.filter((_, index) => keep.has(index))
}
