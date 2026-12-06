import { type DemoStop, demoSearchResults, demoTrip } from "@/dev/fixtures/demoTrip"
import type { AddTarget } from "./AddTargetMenu"

/**
 * M1 静态界面的演示数据，全部从夹具派生：地点名称属于地图数据，不进语言文件，也不写死在组件里。
 * 仅用于没有 binding 的 /dev/kit 分支；真实页面使用 GeoClient，不读取这些数据。
 */

/** 静态搜索结果 */
export const demoResults: DemoStop[] = demoSearchResults

/** "有结果"演示的搜索词：第一个结果名称的前两个字 */
export const demoQuery = demoSearchResults[0].name.slice(0, 2)

/** "无结果"演示的搜索词：行程里一个不在搜索结果中的地名 */
export const demoMissQuery = demoTrip.days[1].stops[3].name

/** 添加目标：各天 + 待安排 */
export const demoTargets: AddTarget[] = [
  ...demoTrip.days.map(
    (day, index): AddTarget => ({
      kind: "day",
      id: day.id,
      n: index + 1,
      color: day.color,
      title: day.title,
    }),
  ),
  { kind: "pool", id: "pool" },
]

/** 默认添加目标（"活动的天"，PLAN.md §10.2）。静态演示固定为 Day 2，与 DESIGN.md §4.5 的示例一致 */
export const demoDefaultTargetId = demoTrip.days[1].id

/** 地图点选弹层的演示地点 */
export const demoClickedPlace = {
  name: demoTrip.pool[0].name,
  address: demoTrip.pool[0].address,
}

export interface DemoBatchRow {
  id: string
  /** 粘贴进来的一行原始文字 */
  raw: string
  /** 匹配到的候选，第一个是默认选中项；空数组表示没找到 */
  candidates: DemoStop[]
}

const [day1, day2] = demoTrip.days

/** 批量导入的演示行：一行有多个候选、一行没找到（行程标题被当成地名粘了进来） */
export const demoBatchRows: DemoBatchRow[] = [
  { id: "b1", raw: demoQuery, candidates: demoSearchResults },
  { id: "b2", raw: day1.stops[1].name, candidates: [day1.stops[1]] },
  { id: "b3", raw: day1.stops[3].name, candidates: [day1.stops[3]] },
  { id: "b4", raw: demoTrip.title, candidates: [] },
  { id: "b5", raw: day2.stops[2].name, candidates: [day2.stops[2]] },
  { id: "b6", raw: demoTrip.pool[0].name, candidates: [demoTrip.pool[0]] },
  { id: "b7", raw: demoTrip.pool[1].name, candidates: [demoTrip.pool[1]] },
]
