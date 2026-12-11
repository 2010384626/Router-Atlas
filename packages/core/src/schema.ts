/**
 * 前后端共用的请求 / 响应约束与常量（PLAN.md §5.4、§6.3）。
 */
import { z } from "zod"
import { ERROR_CODES } from "./errors"

export { ERROR_CODES, type ErrorCode, isErrorCode } from "./errors"

import type { Locale } from "./format"
import type { LatLng, Place } from "./types"
import { PEER_COLOR_COUNT, TRAVEL_MODES } from "./types"

/** 数量与长度上限（PLAN.md §5.4），前后端共用 */
export const LIMITS = {
  /** 行程标题、站点名称（字） */
  titleMax: 60,
  stopNameMax: 60,
  /** 备注（字） */
  noteMax: 500,
  /** 昵称（字） */
  nicknameMin: 1,
  nicknameMax: 20,
  usernameMin: 3,
  usernameMax: 24,
  passwordMin: 8,
  daysMax: 30,
  stopsPerDayMax: 40,
  /** 单个行程站点总数（含候选池） */
  stopsTotalMax: 300,
  /** 参与智能排序时使用真实路网矩阵的站点数上限；超过时用估算距离 */
  optimizeRoadMax: 25,
  /** 文档二进制大小（字节） */
  docBytesMax: 1_000_000,
} as const

/** 接口请求的数量上限（PLAN.md §6.3、§6.6） */
export const API_LIMITS = {
  /** resolve-batch：去掉空行后最多几行 */
  resolveLinesMax: 30,
  /** resolve-batch：每行截断到几个字 */
  resolveLineMax: 60,
  /** /route/legs 的点数 */
  legsPointsMin: 2,
  legsPointsMax: 41,
  /** /route/path: preserve full geometry, never truncate an oversized segment */
  pathGeometryPointsMax: 50_000,
  pathResponseBytesMax: 4 * 1024 * 1024,
  /** /route/optimize 的点数 */
  optimizePointsMin: 3,
  optimizePointsMax: 40,
} as const

// ── 文字长度 ──
// 方案里的"字"按 Unicode 码点计（一个 emoji 或一个生僻字算 1 个），不按 UTF-16 码元。

/** 字符串的码点数 */
export function codePointLength(value: string): number {
  let count = 0
  // 字符串的迭代器按码点前进
  for (const _ of value) count++
  return count
}

/** 截断到最多 max 个码点（不会把代理对劈成两半） */
export function truncateCodePoints(value: string, max: number): string {
  // UTF-16 长度不超过 max 时码点数一定也不超过，省掉 Array.from
  if (value.length <= max) return value
  const points = Array.from(value)
  return points.length <= max ? value : points.slice(0, max).join("")
}

/** 去掉首尾空白后，码点数在 [min, max] 之间的字符串 */
function trimmedText(min: number, max: number) {
  return z
    .string()
    .trim()
    .min(min)
    .refine((value) => codePointLength(value) <= max, `must be at most ${max} characters`)
}

// ── 基础类型 ──

export const LocaleSchema = z.enum(["zh-CN", "en"]) satisfies z.ZodType<Locale>

/** GCJ-02 坐标；NaN、Infinity 与超出范围的值都不通过（zod 4 的 number 本身不收非有限数） */
export const LatLngSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
}) satisfies z.ZodType<LatLng>

export const TravelModeSchema = z.enum(TRAVEL_MODES)

/** 地理服务返回的地点（PLAN.md §6.3） */
export const PlaceSchema = LatLngSchema.extend({
  id: z.string(),
  name: z.string(),
  address: z.string(),
  category: z.string().optional(),
  source: z.string(),
}) satisfies z.ZodType<Place>

export const TripRoleSchema = z.enum(["owner", "editor", "viewer"])
export type TripRole = z.infer<typeof TripRoleSchema>

/** 路段数据的来源：真实路网或估算（PLAN.md §6.4 的降级） */
export const LegSourceSchema = z.enum(["road", "estimate"])
export type LegSource = z.infer<typeof LegSourceSchema>

const TripTitleSchema = trimmedText(1, LIMITS.titleMax)

/** 城市（新建行程时选的地区）。方案没给城市名单独的上限，借用标题的 60 字防止超长输入 */
export const RegionSchema = LatLngSchema.extend({
  name: trimmedText(1, LIMITS.titleMax),
})
export type Region = z.infer<typeof RegionSchema>

// ── 身份 ──

/** POST /auth/guest */
export const GuestBodySchema = z.object({ locale: LocaleSchema })
export type GuestBody = z.infer<typeof GuestBodySchema>

/** PATCH /me：昵称去首尾空白后 1–20 字 */
export const PatchMeBodySchema = z.object({
  nickname: trimmedText(LIMITS.nicknameMin, LIMITS.nicknameMax),
})
export type PatchMeBody = z.infer<typeof PatchMeBodySchema>

const UsernameSchema = z
  .string()
  .min(LIMITS.usernameMin)
  .max(LIMITS.usernameMax)
  .regex(/^[a-zA-Z0-9_-]+$/)
  .toLowerCase()
const PasswordSchema = z.string().refine((value) => codePointLength(value) >= LIMITS.passwordMin)

/** Passwords are neither trimmed nor case-folded. Only the username is canonicalized. */
export const LoginBodySchema = z.object({ username: UsernameSchema, password: PasswordSchema })
export type LoginBody = z.infer<typeof LoginBodySchema>
export const RegisterBodySchema = LoginBodySchema.extend({
  nickname: PatchMeBodySchema.shape.nickname.optional(),
})
export type RegisterBody = z.infer<typeof RegisterBodySchema>

/** Public profile returned by /me and the identity endpoints. */
export const MeSchema = z.object({
  id: z.string(),
  username: UsernameSchema.nullable(),
  isGuest: z.boolean(),
  nickname: z.string(),
  /** 协作者色号（DESIGN.md §2.5） */
  color: z
    .number()
    .int()
    .min(0)
    .max(PEER_COLOR_COUNT - 1),
})
export type Me = z.infer<typeof MeSchema>

/** POST /me/transfer 的响应 */
export const TransferResponseSchema = z.object({
  token: z.string(),
  url: z.string(),
  /** 毫秒时间戳 */
  expiresAt: z.number(),
})
export type TransferResponse = z.infer<typeof TransferResponseSchema>

// ── 行程 ──

/** POST /trips */
export const CreateTripBodySchema = z.object({
  title: TripTitleSchema,
  region: RegionSchema,
})
export type CreateTripBody = z.infer<typeof CreateTripBodySchema>

/** POST /trips 的响应 */
export const CreateTripResponseSchema = z.object({ id: z.string() })
export type CreateTripResponse = z.infer<typeof CreateTripResponseSchema>

/** PATCH /trips/:id（owner 改标题） */
export const PatchTripBodySchema = z.object({ title: TripTitleSchema })
export type PatchTripBody = z.infer<typeof PatchTripBodySchema>

/** GET /trips 的每一项 */
export const TripListItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  regionName: z.string(),
  dayCount: z.number().int().nonnegative(),
  stopCount: z.number().int().nonnegative(),
  role: TripRoleSchema,
  /** 毫秒时间戳 */
  updatedAt: z.number(),
})
export type TripListItem = z.infer<typeof TripListItemSchema>

/** GET /trips/:id：两个邀请地址只给 owner 和 editor */
export const TripDetailSchema = z.object({
  id: z.string(),
  title: z.string(),
  role: TripRoleSchema,
  /** M4: server seed used only when this browser has no local document. */
  initialState: z.string(),
  editUrl: z.string().optional(),
  viewUrl: z.string().optional(),
})
export type TripDetail = z.infer<typeof TripDetailSchema>

/** POST /join/:token 的响应 */
export const JoinResponseSchema = z.object({ tripId: z.string() })
export type JoinResponse = z.infer<typeof JoinResponseSchema>

// ── 地理服务 ──

/**
 * POST /geo/resolve-batch：每行去首尾空白并截断到 60 字，空行丢掉；剩下的行数须为 1–30。
 * 输出（z.infer）是处理后的行。
 */
export const ResolveBatchBodySchema = z.object({
  lines: z
    .array(z.string())
    .transform((lines) =>
      lines
        .map((line) => truncateCodePoints(line.trim(), API_LIMITS.resolveLineMax))
        .filter((line) => line !== ""),
    )
    .pipe(z.array(z.string()).min(1).max(API_LIMITS.resolveLinesMax)),
  region: RegionSchema.shape.name.optional(),
})
export type ResolveBatchBody = z.infer<typeof ResolveBatchBodySchema>

/** POST /geo/resolve-batch 的响应：每行最多 3 个候选 */
export const ResolveBatchResponseSchema = z.array(
  z.object({
    line: z.string(),
    candidates: z.array(PlaceSchema).max(3),
  }),
)
export type ResolveBatchResponse = z.infer<typeof ResolveBatchResponseSchema>

// ── 路程 ──

/** POST /route/legs：有序的 2–41 个点 */
export const LegsBodySchema = z.object({
  mode: TravelModeSchema,
  points: z.array(LatLngSchema).min(API_LIMITS.legsPointsMin).max(API_LIMITS.legsPointsMax),
})
export type LegsBody = z.infer<typeof LegsBodySchema>

const RouteTotalsSchema = z.object({
  distanceM: z.number().nonnegative(),
  durationS: z.number().nonnegative(),
})
export type RouteTotals = z.infer<typeof RouteTotalsSchema>

export const LegSchema = RouteTotalsSchema.extend({ source: LegSourceSchema })
export type Leg = z.infer<typeof LegSchema>

/** POST /route/legs 的响应：legs.length = points.length - 1 */
export const LegsResponseSchema = z.object({ legs: z.array(LegSchema) })
export type LegsResponse = z.infer<typeof LegsResponseSchema>

/** POST /route/path uses the same ordered adjacent-pair input as /route/legs. */
export const PathBodySchema = LegsBodySchema
export type PathBody = z.infer<typeof PathBodySchema>

const PathPointSchema = LatLngSchema.refine(
  (point) =>
    point.lat === Number(point.lat.toFixed(6)) && point.lng === Number(point.lng.toFixed(6)),
  "path coordinates must use at most six decimal places",
)
const RoutePathSchema = z.array(PathPointSchema).min(2).max(API_LIMITS.pathGeometryPointsMax)
const StepGeometrySchema = RouteTotalsSchema.extend({ path: RoutePathSchema })

/** Each step owns its geometry: adjacent steps need not meet at the same coordinate. */
export const TransitStepSchema = z.discriminatedUnion("kind", [
  StepGeometrySchema.extend({ kind: z.literal("walk") }),
  StepGeometrySchema.extend({
    kind: z.literal("ride"),
    vehicle: z.enum(["BUS", "SUBWAY", "RAIL"]),
    title: z.string().trim().min(1),
    color: z
      .string()
      .regex(/^#[\da-f]{6}$/i)
      .optional(),
    stationCount: z.number().int().nonnegative().optional(),
    fromStation: z.string().trim().min(1).optional(),
    toStation: z.string().trim().min(1).optional(),
  }),
])
export type TransitStep = z.infer<typeof TransitStepSchema>

const PathGeometrySchema = RouteTotalsSchema.extend({
  path: RoutePathSchema,
  transitSteps: z
    .array(TransitStepSchema)
    .min(1)
    .refine(
      (steps) =>
        steps.reduce((sum, step) => sum + step.path.length, 0) <= API_LIMITS.pathGeometryPointsMax,
      "combined step geometry exceeds the point budget",
    )
    .optional(),
  fetchedAt: z.number().nonnegative(),
  expiresAt: z.number().nonnegative(),
})

/** Geometry and totals are one planning result; unavailable legs never contain fake roads. */
export const PathLegSchema = z
  .discriminatedUnion("geometrySource", [
    PathGeometrySchema.extend({ geometrySource: z.literal("road"), source: z.literal("road") }),
    PathGeometrySchema.extend({
      geometrySource: z.literal("mock"),
      source: z.literal("estimate"),
    }),
    RouteTotalsSchema.extend({
      geometrySource: z.literal("unavailable"),
      path: z.null(),
      transitSteps: z.never().optional(),
      source: LegSourceSchema,
      reason: z.enum(["quota", "no_route", "upstream"]),
    }),
  ])
  .refine(
    (leg) => leg.geometrySource === "unavailable" || leg.fetchedAt < leg.expiresAt,
    "fetchedAt must precede expiresAt",
  )
export type PathLeg = z.infer<typeof PathLegSchema>

/** One item for every adjacent directed pair, including unavailable items. */
export const PathResponseSchema = z.object({
  legs: z
    .array(PathLegSchema)
    .min(1)
    .max(API_LIMITS.legsPointsMax - 1),
})
export type PathResponse = z.infer<typeof PathResponseSchema>

/** POST /route/optimize：当前顺序的 3–40 个点，id 不能重复 */
export const OptimizeBodySchema = z.object({
  mode: TravelModeSchema,
  points: z
    .array(LatLngSchema.extend({ id: z.string().min(1) }))
    .min(API_LIMITS.optimizePointsMin)
    .max(API_LIMITS.optimizePointsMax)
    .refine(
      (points) => new Set(points.map((point) => point.id)).size === points.length,
      "point ids must be unique",
    ),
  lockStart: z.boolean(),
  lockEnd: z.boolean(),
})
export type OptimizeBody = z.infer<typeof OptimizeBodySchema>

export const OptimizeResponseSchema = z.object({
  order: z.array(z.string()),
  before: RouteTotalsSchema,
  after: RouteTotalsSchema,
  improved: z.boolean(),
  source: LegSourceSchema,
})
export type OptimizeResponse = z.infer<typeof OptimizeResponseSchema>

// ── 错误 ──

/** 所有接口的错误响应 */
export const ErrorBodySchema = z.object({
  error: z.object({
    code: z.enum(ERROR_CODES),
    message: z.string(),
  }),
})
export type ErrorBody = z.infer<typeof ErrorBodySchema>
