import { cn } from "@/lib/utils"

/**
 * 地图占位（M1，还没有接地图）：铺满父元素（父元素需要 position: relative / absolute）。
 * 底色 --map-land，加一层很淡的网格（--map-grid），再画几块水域、绿地和几条道路，
 * 让浮在上面的毛玻璃控件看起来就像浮在地图上。颜色全部取自 DESIGN.md §4.1 的底图令牌，
 * 切主题时自动跟着变。纯装饰，对读屏软件隐藏。
 */
export function MapPlaceholder({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      data-testid="map-placeholder"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden bg-map-land", className)}
      style={{
        backgroundImage:
          "linear-gradient(var(--map-grid) 1px, transparent 1px), linear-gradient(90deg, var(--map-grid) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        backgroundPosition: "center",
      }}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* 绿地 */}
        <g className="fill-(--map-green)">
          <path d="M300 352q58-46 140-30t124 52q34 44-6 88t-120 50q-86 4-138-38t-34-84q8-26 34-38z" />
          <path d="M884 210q44-38 104-30t78 46q16 40-26 64t-102 20q-58-6-74-38t20-62z" />
          <path d="M1120 716q70-48 170-36t146 60q38 52-8 94t-150 42q-104-4-156-48t-2-112z" />
          <path d="M150 820q50-40 118-32t88 44q14 40-36 62t-112 14q-62-10-76-42t18-46z" />
          <path d="M1380 120q52-34 116-22t72 48q6 36-44 56t-108 6q-50-16-58-44t22-44z" />
        </g>
        {/* 河流与湖 */}
        <g className="stroke-(--map-water)" fill="none" strokeLinecap="round">
          <path
            d="M-60 650C260 560 520 720 820 610S1320 420 1660 480"
            strokeWidth="26"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M1060-40C1000 200 1130 360 1092 516"
            strokeWidth="14"
            vectorEffect="non-scaling-stroke"
          />
        </g>
        <g className="fill-(--map-water)">
          <path d="M392 404q34-22 76-14t40 32q-6 26-48 32t-64-14q-18-20-4-36z" />
          <path d="M1250 764q44-24 96-14t52 38q-8 30-62 36t-82-18q-20-26-4-42z" />
        </g>
        {/* 道路：先画描边色的宽线，再画路面色的窄线 */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g className="stroke-(--map-main-case)" strokeWidth="10">
            <path d="M-40 360C400 330 900 400 1640 318" vectorEffect="non-scaling-stroke" />
            <path d="M760-40C736 300 806 650 772 1040" vectorEffect="non-scaling-stroke" />
            <ellipse cx="790" cy="500" rx="520" ry="360" vectorEffect="non-scaling-stroke" />
          </g>
          <g className="stroke-(--map-main)" strokeWidth="7">
            <path d="M-40 360C400 330 900 400 1640 318" vectorEffect="non-scaling-stroke" />
            <path d="M760-40C736 300 806 650 772 1040" vectorEffect="non-scaling-stroke" />
            <ellipse cx="790" cy="500" rx="520" ry="360" vectorEffect="non-scaling-stroke" />
          </g>
          <g className="stroke-(--map-road-case)" strokeWidth="6">
            <path d="M120-40L1480 1040" vectorEffect="non-scaling-stroke" />
            <path d="M-40 840C420 760 1100 860 1640 720" vectorEffect="non-scaling-stroke" />
            <path d="M1300-40C1240 300 1340 700 1260 1040" vectorEffect="non-scaling-stroke" />
          </g>
          <g className="stroke-(--map-road)" strokeWidth="4">
            <path d="M120-40L1480 1040" vectorEffect="non-scaling-stroke" />
            <path d="M-40 840C420 760 1100 860 1640 720" vectorEffect="non-scaling-stroke" />
            <path d="M1300-40C1240 300 1340 700 1260 1040" vectorEffect="non-scaling-stroke" />
          </g>
        </g>
      </svg>
    </div>
  )
}
