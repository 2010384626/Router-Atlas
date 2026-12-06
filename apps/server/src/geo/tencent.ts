import { createHash } from "node:crypto"
import { setTimeout } from "node:timers/promises"
import type { LatLng, Place, Region, TravelMode } from "@route-atlas/core"
import { z } from "zod"
import {
  type Cell,
  type GeoProvider,
  QuotaExceeded,
  roundPoint,
  type SuggestOptions,
  UpstreamError,
} from "./provider"
import type { GeoQuota, QuotaService } from "./quota"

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
}

/** Sign raw parameter values; only encode when building the outgoing URL. */
export function buildTencentUrl(path: string, parameters: Record<string, string>, sk = ""): string {
  const entries = Object.entries(parameters).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
  const raw = entries.map(([key, value]) => `${key}=${value}`).join("&")
  const query = entries.map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join("&")
  const sig = sk ? createHash("md5").update(`${path}?${raw}${sk}`).digest("hex") : undefined
  return `https://apis.map.qq.com${path}?${query}${sig ? `&sig=${sig}` : ""}`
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
  ): Promise<unknown> {
    const url = buildTencentUrl(path, { ...parameters, key: this.options.key }, this.options.sk)
    for (let attempt = 0; attempt < 2; attempt++) {
      this.options.quota?.consume(service, units)
      let payload: unknown
      try {
        const response = await this.fetch(url, {
          method: "GET",
          // Tencent requires this header when raw keywords include & or #.
          headers: { "x-legacy-url-decode": "no" },
          signal: AbortSignal.timeout(8_000),
        })
        if (!response.ok) throw new UpstreamError()
        payload = await response.json()
      } catch {
        // Fetch errors may contain signed URLs. Never log or expose their message/cause.
        console.warn("[geo] Tencent request failed")
        throw new UpstreamError()
      }
      const { status } = parse(z.object({ status: z.number() }), payload)
      if (status === 0) return payload
      if (status === 121) {
        this.options.quota?.exhaust(service)
        throw new QuotaExceeded()
      }
      if (status === 120 && attempt === 0) {
        await this.sleep(1_000)
        continue
      }
      console.warn(`[geo] Tencent rejected ${service} with status ${status}`)
      throw new UpstreamError()
    }
    throw new UpstreamError()
  }
}
