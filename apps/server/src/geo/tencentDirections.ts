import { API_LIMITS, type TransitStep, type TravelMode } from "@route-atlas/core"
import { z } from "zod"
import { decodeTencentPolyline } from "./polyline"
import { NoRoute, type RouteResult, UpstreamError } from "./provider"

const Metrics = z.object({ distance: z.number().nonnegative(), duration: z.number().nonnegative() })
const Geometry = Metrics.extend({ polyline: z.unknown() })
const TransitPlan = Metrics.extend({ steps: z.array(z.unknown()).min(1) })
const Step = z.discriminatedUnion("mode", [
  Geometry.extend({ mode: z.literal("WALKING"), is_driving_estimate: z.literal(0).optional() }),
  z.object({ mode: z.literal("TRANSIT"), lines: z.array(z.unknown()).min(1) }),
])
const Name = z.string().trim().min(1)
const Station = z.object({ title: Name }).optional().catch(undefined)
const Line = Geometry.extend({
  vehicle: z.enum(["BUS", "SUBWAY", "RAIL"]),
  title: Name,
  // Optional presentation details must not invalidate otherwise usable geometry.
  line_color: z
    .string()
    .trim()
    .regex(/^#?[\da-f]{6}$/i)
    .optional()
    .catch(undefined),
  station_count: z.number().int().nonnegative().optional().catch(undefined),
  geton: Station,
  getoff: Station,
})

function totals({ distance, duration }: z.infer<typeof Metrics>) {
  const durationS = duration * 60 // All direction durations are minutes, including individual steps.
  if (!Number.isFinite(durationS)) throw new UpstreamError()
  return { distanceM: distance, durationS }
}

function geometry(raw: z.infer<typeof Geometry>, remaining?: number) {
  return { ...totals(raw), path: decodeTencentPolyline(raw.polyline, remaining) }
}

function transitStep(raw: unknown, remaining: number): TransitStep {
  const step = Step.parse(raw)
  if (step.mode === "WALKING") return { kind: "walk", ...geometry(step, remaining) }
  // Only lines[0] describes the selected service in full. Never borrow metadata or points
  // from an alternative, the enclosing step, a station location, or the next step.
  const line = Line.parse(step.lines[0])
  return {
    kind: "ride",
    vehicle: line.vehicle,
    title: line.title,
    ...(line.line_color && { color: `#${line.line_color.replace(/^#/, "").toUpperCase()}` }),
    ...(line.station_count !== undefined && { stationCount: line.station_count }),
    ...(line.geton && { fromStation: line.geton.title }),
    ...(line.getoff && { toStation: line.getoff.title }),
    ...geometry(line, remaining),
  }
}

function transit(raw: unknown): RouteResult {
  const plan = TransitPlan.parse(raw)
  const summary = totals(plan) // Includes waiting/transfers; not the sum of step durations.
  const transitSteps: TransitStep[] = []
  let remaining: number = API_LIMITS.pathGeometryPointsMax
  for (const rawStep of plan.steps) {
    const step = transitStep(rawStep, remaining)
    remaining -= step.path.length
    transitSteps.push(step)
  }
  return { ...summary, transitSteps, path: transitSteps.flatMap((step) => step.path) }
}

/** A malformed step rejects its entire candidate; try the next *complete* recommendation. */
export function recommendedDirection(mode: TravelMode, routes: unknown[]): RouteResult {
  if (!routes.length) throw new NoRoute()
  for (const candidate of routes) {
    try {
      return mode === "transit" ? transit(candidate) : geometry(Geometry.parse(candidate))
    } catch (error) {
      if (!(error instanceof z.ZodError || error instanceof UpstreamError)) throw error
    }
  }
  throw new UpstreamError()
}
