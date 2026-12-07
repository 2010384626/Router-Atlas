import { createHash } from "node:crypto"
import { setTimeout } from "node:timers/promises"
import type { LatLng, Place, Region, TravelMode } from "@route-atlas/core"
import { z } from "zod"
import { decodeTencentPolyline } from "./polyline"
import {
  type Cell,
  type GeoProvider,
  NoRoute,
  QuotaExceeded,
  type RouteOptions,
  type RouteResult,
  roundPoint,
  type SuggestOptions,
  UpstreamError,
} from "./provider"
import type { GeoQuota, QuotaService } from "./quota"
import { abortable, type RouteScheduler, sharedRouteScheduler } from "./scheduler"

export const ROUTE_UPSTREAM_BYTES = 2 * 1024 * 1024
export const ROUTE_ATTEMPT_TIMEOUT = 8_000
// Official status table, checked 2026-12-07: too close/far, cannot snap, or no route.
const NO_ROUTE_STATUSES = new Set([326, 333, 373, 377, 378, 384])
const Direction = z.object({ result: z.object({ routes: z.array(z.unknown()) }) })
const Route = z.object({
  distance: z.number().nonnegative(),
  duration: z.number().nonnegative(),
  polyline: z.unknown(),
})

const Coordinate = z.union([z.number(), z.string().regex(/^-?\d+(\.\d+)?$/)]).transform(Number)
const Location = z.object({
  lat: Coordinate.pipe(z.number().min(-90).max(90)),
  lng: Coordinate.pipe(z.number().min(-180).max(180)),
})
const Poi = z.object({
  id: z.string().optional(),
  title: z.string().min(1),
  address: z.string().optional(),
  category: z.string().optional(),
  location: Location,
})
const Suggestion = z.object({ data: z.array(Poi) })
const Reverse = z.object({
  result: z.object({
    address: z.string(),
    formatted_addresses: z
      .object({ recommend: z.string().optional(), rough: z.string().optional() })
      .optional(),
    pois: z.array(Poi.partial().extend({ title: z.string().optional() })).optional(),
  }),
})
const Matrix = z.object({
  result: z.object({
    rows: z.array(
      z.object({
        elements: z.array(
          z.object({
            distance: z.number().nonnegative(),
            duration: z.number().nonnegative(),
            status: z.literal(0).optional(),
          }),
        ),
      }),
    ),
  }),
})
const District = z.object({
  result: z.array(
    z.array(
      z.object({
        id: z.string(),
        name: z.string().optional(),
        fullname: z.string(),
        level: z.number().optional(),
        location: Location,
      }),
    ),
  ),
})
const MUNICIPALITIES = new Set(["110000", "120000", "310000", "500000", "810000", "820000"])

export interface TencentOptions {
  key: string
  sk?: string
  quota?: Pick<GeoQuota, "consume" | "exhaust">
  fetch?: typeof globalThis.fetch
  sleep?: (milliseconds: number) => Promise<unknown>
  routeScheduler?: RouteScheduler
  routeTimeoutMs?: number
}

/** Sign raw parameter values; only encode when building the outgoing URL. */
export function buildTencentUrl(path: string, parameters: Record<string, string>, sk = ""): string {
  const entries = Object.entries(parameters).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
  const raw = entries.map(([key, value]) => `${key}=${value}`).join("&")
  const query = entries.map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join("&")
  const sig = sk ? createHash("md5").update(`${path}?${raw}${sk}`).digest("hex") : undefined
  return `https://apis.map.qq.com${path}?${query}${sig ? `&sig=${sig}` : ""}`
}

/** Bound the streamed/decompressed body before JSON parsing, not merely Content-Length. */
async function readLimitedJson(response: Response, signal: AbortSignal): Promise<unknown> {
  if (Number(response.headers.get("content-length")) > ROUTE_UPSTREAM_BYTES) {
    await response.body?.cancel()
    console.warn("[geo] Route response exceeded byte limit")
    throw new UpstreamError()
  }
  if (!response.body) throw new UpstreamError()
  const reader = response.body.getReader()
  const chunks: Uint8Array[] = []
  let size = 0
  try {
    while (true) {
      const part = await abortable(reader.read(), signal)
      if (part.done) break
      size += part.value.byteLength
      if (size > ROUTE_UPSTREAM_BYTES) {
        console.warn("[geo] Route response exceeded byte limit")
        throw new UpstreamError()
      }
      chunks.push(part.value)
    }
    return JSON.parse(Buffer.concat(chunks).toString("utf8"))
  } finally {
    await reader.cancel().catch(() => {})
    reader.releaseLock()
  }
}

function locationParameter(point: LatLng): string {
  return `${point.lat.toFixed(6)},${point.lng.toFixed(6)}`
}

function parse<T>(schema: z.ZodType<T>, payload: unknown): T {
  const parsed = schema.safeParse(payload)
  if (!parsed.success) {
    console.warn("[geo] Tencent returned an invalid response")
    throw new UpstreamError()
  }
  return parsed.data
}

function place(poi: z.infer<typeof Poi>, fallbackAddress = ""): Place {
  const position = roundPoint(poi.location)
  return {
    id: poi.id ?? `tencent-point:${locationParameter(position)}`,
    name: poi.title,
    address: poi.address || fallbackAddress,
    ...position,
    ...(poi.category ? { category: poi.category } : {}),
    source: "tencent",
  }
}

export class TencentGeoProvider implements GeoProvider {
  readonly kind = "tencent" as const
  private readonly fetch: typeof globalThis.fetch
  private readonly sleep: (milliseconds: number) => Promise<unknown>

  constructor(private readonly options: TencentOptions) {
    this.fetch = options.fetch ?? globalThis.fetch
    this.sleep = options.sleep ?? ((milliseconds) => setTimeout(milliseconds))
  }

  async suggest(q: string, opts: SuggestOptions = {}): Promise<Place[]> {
    const parameters: Record<string, string> = { keyword: q, page_size: "10", page_index: "1" }
    if (opts.region) {
      parameters.region = opts.region
      parameters.region_fix = "1"
    }
    if (opts.near) parameters.location = locationParameter(opts.near)
    const result = parse(
      Suggestion,
      await this.request("/ws/place/v1/suggestion", parameters, "suggest"),
    )
    return result.data.slice(0, 10).map((poi) => place(poi))
  }

  async reverse(point: LatLng): Promise<Place> {
    const { result } = parse(
      Reverse,
      await this.request(
        "/ws/geocoder/v1/",
        { location: locationParameter(point), get_poi: "1" },
        "reverse",
      ),
    )
    const first = result.pois?.[0]
    if (first?.title) {
      return place(
        { ...first, title: first.title, location: first.location ?? point },
        result.address,
      )
    }
    const position = roundPoint(point)
    return {
      id: `tencent-point:${locationParameter(position)}`,
      name: result.formatted_addresses?.recommend || result.address,
      address: result.address,
      ...position,
      source: "tencent",
    }
  }

  async matrix(mode: TravelMode, from: LatLng[], to: LatLng[]): Promise<Cell[][]> {
    if (!from.length || !to.length) return from.map(() => [])
    // This product only needs at most 25x25; keep the documented multi-origin bounds.
    if (from.length > 50 || to.length > 50 || from.length * to.length > 625) {
      throw new UpstreamError()
    }
    const { result } = parse(
      Matrix,
      await this.request(
        "/ws/distance/v1/matrix",
        {
          mode,
          from: from.map(locationParameter).join(";"),
          to: to.map(locationParameter).join(";"),
        },
        "matrix",
        from.length * to.length,
      ),
    )
    if (
      result.rows.length !== from.length ||
      result.rows.some((row) => row.elements.length !== to.length)
    ) {
      throw new UpstreamError()
    }
    return result.rows.map((row) =>
      row.elements.map((cell) => ({
        distanceM: Math.round(cell.distance),
        durationS: Math.round(cell.duration),
      })),
    )
  }

  async route(
    mode: TravelMode,
    from: LatLng,
    to: LatLng,
    opts: RouteOptions = {},
  ): Promise<RouteResult> {
    const parameters: Record<string, string> = {
      from: locationParameter(from),
      to: locationParameter(to),
    }
    if (mode === "driving")
      Object.assign(parameters, { policy: "LEAST_TIME", get_mp: "0", get_speed: "0", no_step: "1" })
    const { result } = parse(
      Direction,
      await this.request(`/ws/direction/v1/${mode}/`, parameters, `route:${mode}`, 1, opts.signal),
    )
    if (!result.routes.length) throw new NoRoute()
    for (const candidate of result.routes) {
      const route = Route.safeParse(candidate)
      if (!route.success) continue
      try {
        const path = decodeTencentPolyline(route.data.polyline)
        const durationS = route.data.duration * 60
        if (!Number.isFinite(durationS)) continue
        return { path, distanceM: route.data.distance, durationS }
      } catch (error) {
        if (!(error instanceof UpstreamError)) throw error
      }
    }
    throw new UpstreamError()
  }

  async regions(q: string): Promise<Region[]> {
    const { result } = parse(
      District,
      await this.request("/ws/district/v1/search", { keyword: q }, "suggest"),
    )
    // District search includes provinces and districts. Only offer cities, municipalities,
    // and province-administered counties, per the official district-code rules.
    return (result[0] ?? [])
      .filter(
        (row) =>
          row.level === 2 ||
          MUNICIPALITIES.has(row.id) ||
          (row.id.length === 6 && row.id.slice(2, 4) === "90") ||
          (row.id.length === 6 && row.id.endsWith("00") && !row.id.endsWith("0000")),
      )
      .slice(0, 10)
      .map((row) => ({ name: row.name || row.fullname, ...roundPoint(row.location) }))
  }

  private async request(
    path: string,
    parameters: Record<string, string>,
    service: QuotaService,
    units = 1,
    signal?: AbortSignal,
  ): Promise<unknown> {
    const url = buildTencentUrl(path, { ...parameters, key: this.options.key }, this.options.sk)
    const isRoute = service.startsWith("route:")
    for (let attempt = 0; attempt < 2; attempt++) {
      const task = async () => {
        signal?.throwIfAborted()
        // Reserve AFTER the queue, immediately before each attempt, including retry.
        this.options.quota?.consume(service, units)
        const controller = new AbortController()
        const timer = globalThis.setTimeout(
          () => controller.abort(),
          this.options.routeTimeoutMs ?? ROUTE_ATTEMPT_TIMEOUT,
        )
        const combined = signal ? AbortSignal.any([signal, controller.signal]) : controller.signal
        try {
          const request = async () => {
            const response = await this.fetch(url, {
              method: "GET",
              headers: { "x-legacy-url-decode": "no" },
              signal: combined,
            })
            if (!response.ok) {
              await response.body?.cancel()
              throw new UpstreamError()
            }
            return isRoute ? readLimitedJson(response, combined) : response.json()
          }
          return await abortable(request(), combined)
        } catch {
          // Fetch errors may contain signed URLs. Never log or expose their message/cause.
          console.warn("[geo] Tencent request failed")
          throw new UpstreamError()
        } finally {
          globalThis.clearTimeout(timer)
        }
      }
      const payload = isRoute
        ? await (this.options.routeScheduler ?? sharedRouteScheduler(1, 2)).run(task, signal)
        : await task()
      const { status } = parse(z.object({ status: z.number() }), payload)
      if (status === 0) return payload
      if (status === 121) {
        this.options.quota?.exhaust(service)
        throw new QuotaExceeded()
      }
      if (isRoute && NO_ROUTE_STATUSES.has(status)) throw new NoRoute()
      if (status === 120 && attempt === 0) {
        const wait = this.sleep(1_000)
        await (signal ? abortable(wait, signal) : wait)
        continue
      }
      console.warn(`[geo] Tencent rejected ${service} with status ${status}`)
      throw new UpstreamError()
    }
    throw new UpstreamError()
  }
}
