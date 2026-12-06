/**
 * 静态界面用的示例行程（M1 的 /dev/kit 与静态编辑器）。地点名称、地址、备注属于"用户内容 / 地图数据"，
 * 不走语言文件；本目录被文案检查排除（PLAN.md §10.4）。坐标为 GCJ-02 的近似值。
 */

export type DemoTravelMode = "driving" | "walking" | "bicycling"

export interface DemoStop {
  id: string
  name: string
  address: string
  note?: string
  lat: number
  lng: number
  category?: string
}

export interface DemoLeg {
  durationS: number
  distanceM: number
  /** 估算值（文字前加"≈"） */
  estimate?: boolean
}

export interface DemoDay {
  id: string
  /** 每日色号 0–7 */
  color: number
  /** 用户给这一天起的名字；为空时显示 "Day N" */
  title?: string
  /** YYYY-MM-DD */
  date?: string
  mode: DemoTravelMode
  lockStart?: boolean
  lockEnd?: boolean
  collapsed?: boolean
  stops: DemoStop[]
  /** legs[i] 是 stops[i] → stops[i+1] */
  legs: DemoLeg[]
}

export interface DemoUser {
  id: string
  name: string
  /** 协作者色号 0–7 */
  color: number
}

export interface DemoTrip {
  id: string
  title: string
  regionName: string
  days: DemoDay[]
  pool: DemoStop[]
  me: DemoUser
  peers: DemoUser[]
  /** 他人选中的站点 → 选中者 */
  peerSelections: Record<string, string>
  /** 他人正在拖拽的站点 → 拖拽者 */
  peerDragging: Record<string, string>
  /** 当前选中（并展开）的站点 */
  selectedStopId: string
}

export const demoTrip: DemoTrip = {
  id: "demo",
  title: "成都三日",
  regionName: "成都",
  me: { id: "u-me", name: "旅行者4821", color: 4 },
  peers: [
    { id: "u-lin", name: "林夕", color: 6 },
    { id: "u-zhou", name: "周周", color: 2 },
  ],
  peerSelections: { "s-chunxi": "u-lin" },
  peerDragging: {},
  selectedStopId: "s-renmin",
  days: [
    {
      id: "d1",
      color: 0,
      date: "2026-12-12",
      mode: "walking",
      lockStart: true,
      stops: [
        {
          id: "s-kuanzhai",
          name: "宽窄巷子",
          address: "青羊区长顺街附近宽窄巷子",
          lat: 30.669624,
          lng: 104.059227,
          category: "景点",
        },
        {
          id: "s-renmin",
          name: "人民公园",
          address: "成都市青羊区少城路 12 号",
          note: "鹤鸣茶社喝盖碗茶，靠湖的位置要早点去占。",
          lat: 30.658841,
          lng: 104.061812,
          category: "公园",
        },
        {
          id: "s-tianfu",
          name: "天府广场",
          address: "青羊区人民南路一段天府广场",
          lat: 30.657502,
          lng: 104.065934,
          category: "地标",
        },
        {
          id: "s-chunxi",
          name: "春熙路",
          address: "锦江区春熙路步行街",
          note: "晚饭在这边解决",
          lat: 30.656712,
          lng: 104.081205,
          category: "购物",
        },
      ],
      legs: [
        { durationS: 780, distanceM: 1000 },
        { durationS: 720, distanceM: 900 },
        { durationS: 1080, distanceM: 1400 },
      ],
    },
    {
      id: "d2",
      color: 1,
      date: "2026-12-13",
      mode: "driving",
      collapsed: true,
      stops: [
        {
          id: "s-dufu",
          name: "杜甫草堂",
          address: "青羊区青华路杜甫草堂",
          lat: 30.660006,
          lng: 104.028506,
          category: "景点",
        },
        {
          id: "s-qingyang",
          name: "青羊宫",
          address: "青羊区一环路西二段青羊宫",
          lat: 30.662514,
          lng: 104.042807,
          category: "景点",
        },
        {
          id: "s-wuhou",
          name: "武侯祠",
          address: "武侯区武侯祠大街武侯祠",
          lat: 30.646412,
          lng: 104.048011,
          category: "景点",
        },
        {
          id: "s-yulin",
          name: "玉林路",
          address: "武侯区玉林路",
          lat: 30.633008,
          lng: 104.058013,
          category: "街区",
        },
      ],
      legs: [
        { durationS: 540, distanceM: 2100 },
        { durationS: 660, distanceM: 2600 },
        { durationS: 600, distanceM: 2400, estimate: true },
      ],
    },
    {
      id: "d3",
      color: 2,
      title: "东边慢慢逛",
      mode: "bicycling",
      collapsed: true,
      stops: [
        {
          id: "s-wenshu",
          name: "文殊院",
          address: "青羊区文殊院街文殊院",
          lat: 30.674713,
          lng: 104.072615,
          category: "景点",
        },
        {
          id: "s-wangping",
          name: "望平街",
          address: "成华区望平街",
          lat: 30.662016,
          lng: 104.095018,
          category: "街区",
        },
        {
          id: "s-dongjiao",
          name: "东郊记忆",
          address: "成华区建设南支路东郊记忆",
          lat: 30.669817,
          lng: 104.126519,
          category: "文创园",
        },
      ],
      legs: [
        { durationS: 1020, distanceM: 3600 },
        { durationS: 1260, distanceM: 4300 },
      ],
    },
  ],
  pool: [
    {
      id: "s-jiuyan",
      name: "九眼桥",
      address: "锦江区九眼桥",
      lat: 30.642021,
      lng: 104.088022,
      category: "地标",
    },
    {
      id: "s-wangjiang",
      name: "望江楼公园",
      address: "武侯区望江路望江楼公园",
      lat: 30.633023,
      lng: 104.089024,
      category: "公园",
    },
    {
      id: "s-jianshe",
      name: "建设路小吃街",
      address: "成华区建设路",
      lat: 30.673025,
      lng: 104.105026,
      category: "美食",
    },
  ],
}

/** 搜索结果的示例（SearchBar 静态展示用） */
export const demoSearchResults: DemoStop[] = [
  {
    id: "r-kuanzhai",
    name: "宽窄巷子",
    address: "青羊区长顺街附近宽窄巷子",
    lat: 30.669624,
    lng: 104.059227,
    category: "景点",
  },
  {
    id: "r-kuanzhai-metro",
    name: "宽窄巷子(地铁站)",
    address: "地铁4号线",
    lat: 30.666828,
    lng: 104.057129,
    category: "地铁站",
  },
  {
    id: "r-kuanzhai-parking",
    name: "宽窄巷子停车场",
    address: "青羊区同仁路",
    lat: 30.668231,
    lng: 104.054532,
    category: "停车场",
  },
]
