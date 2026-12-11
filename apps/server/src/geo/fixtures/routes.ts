// Synthetic responses in the documented Tencent format; no live key/request is used.
export const A = { lat: 30.663519, lng: 104.053628 }
export const B = { lat: 30.641741, lng: 104.049256 }
export const C = { lat: 30.657315, lng: 104.065846 }
export const D = { lat: 30.662115, lng: 104.075946 }
export const routePolyline = [30.66342, 104.05375, 750, -230, 0, 590, -500, 110]
export const routePath = [
  { lat: 30.66342, lng: 104.05375 },
  { lat: 30.66417, lng: 104.05352 },
  { lat: 30.66417, lng: 104.05411 },
  { lat: 30.66367, lng: 104.05422 },
]
export const routeResponse = {
  status: 0,
  result: { routes: [{ distance: 1234.5, duration: 2.25, polyline: routePolyline }] },
}

// Official transit structure (§20.6). Snapped step endpoints deliberately do not coincide.
export const transitWalk = {
  mode: "WALKING",
  distance: 113,
  duration: 1.5,
  polyline: [30.65, 104.05, -100, 200],
}
export const transitLine = {
  vehicle: "SUBWAY",
  title: "8号线",
  distance: 2020,
  duration: 6.25,
  line_color: "#00847f",
  station_count: 3,
  geton: { title: "西门站", location: A },
  getoff: { title: "东门站", location: B },
  destination: { title: "终点站" },
  polyline: [30.648, 104.055, -100, 0, 0, 900],
}
export const transitRide = {
  mode: "TRANSIT",
  lines: [transitLine, { title: "备用线路" }],
}
export const transitPlan = {
  distance: 2250, // Authoritative plan total; step distances may be rounded independently.
  duration: 18.5, // Includes waiting; do not replace this with the sum of step times.
  steps: [
    transitWalk,
    transitRide,
    { mode: "WALKING", distance: 115, duration: 1.75, polyline: [30.646, 104.058, 0, -150] },
  ],
}
