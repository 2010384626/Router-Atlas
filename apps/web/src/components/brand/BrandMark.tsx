import { MARK, ORBIT_TRANSFORM, STAR_PATH, VIEW_BOX } from "./geometry"

export function FlatGeometry() {
  return (
    <>
      <rect width={MARK.size} height={MARK.size} rx={MARK.corner} fill={MARK.paper} />
      <ellipse
        cx={MARK.center}
        cy={MARK.center}
        rx={MARK.orbit.rx}
        ry={MARK.orbit.ry}
        transform={ORBIT_TRANSFORM}
        fill={MARK.ink}
      />
      <path d={STAR_PATH} fill={MARK.paper} />
    </>
  )
}

/** A decorative mark beside the product name. No Canvas or animation on the home import path. */
export function BrandMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      data-testid="brand-mark"
      aria-hidden="true"
      focusable="false"
      viewBox={VIEW_BOX}
      width={size}
      height={size}
      className={className}
      style={{ flexShrink: 0 }}
    >
      <FlatGeometry />
    </svg>
  )
}
