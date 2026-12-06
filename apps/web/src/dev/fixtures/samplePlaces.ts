import type { Place } from "@route-atlas/core"

/**
 * M2 本地演示行程的夹具（PLAN.md §11 M2）：目的地城市与"加入示例站点"用的 6 个地方。
 * 地点名称、地址属于地图数据，不走语言文件；本目录被文案检查排除（PLAN.md §10.4）。
 * 坐标为 GCJ-02 的近似值，6 位小数；source 用 "mock"（与 M3 的 mock 地理服务一致）。
 * 6 个点刻意散在市中心的不同方向，顺序不是最顺的：M3 的地图与 M6 的智能排序都能看出差别。
 */

/** 本地演示行程的目的地（行程 meta 的 regionName / regionLat / regionLng） */
export const sampleRegion = {
  name: "成都",
  lat: 30.657502,
  lng: 104.065934,
} as const

/** "加入示例站点"一次加入的 6 个地方 */
export const samplePlaces: readonly Place[] = [
  {
    id: "mock-kuanzhai",
    name: "宽窄巷子",
    address: "青羊区长顺街附近宽窄巷子",
    lat: 30.669624,
    lng: 104.059227,
    category: "景点",
    source: "mock",
  },
  {
    id: "mock-chunxi",
    name: "春熙路",
    address: "锦江区春熙路步行街",
    lat: 30.656712,
    lng: 104.081205,
    category: "购物",
    source: "mock",
  },
  {
    id: "mock-dufu",
    name: "杜甫草堂",
    address: "青羊区青华路杜甫草堂",
    lat: 30.660006,
    lng: 104.028506,
    category: "景点",
    source: "mock",
  },
  {
    id: "mock-renmin",
    name: "人民公园",
    address: "成都市青羊区少城路 12 号",
    lat: 30.658841,
    lng: 104.061812,
    category: "公园",
    source: "mock",
  },
  {
    id: "mock-wuhou",
    name: "武侯祠",
    address: "武侯区武侯祠大街武侯祠",
    lat: 30.646412,
    lng: 104.048011,
    category: "景点",
    source: "mock",
  },
  {
    id: "mock-wenshu",
    name: "文殊院",
    address: "青羊区文殊院街文殊院",
    lat: 30.674713,
    lng: 104.072615,
    category: "景点",
    source: "mock",
  },
]
