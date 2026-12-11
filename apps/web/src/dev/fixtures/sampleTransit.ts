import type { PathLeg, TransitStep } from "@route-atlas/core"

// Sample connections for the component kit, not directions or a live timetable.
const start = { lat: 30.669624, lng: 104.059227 }
const metro = { lat: 30.666828, lng: 104.054532 }
const change = { lat: 30.657502, lng: 104.065934 }
const busStop = { lat: 30.6574, lng: 104.0671 }
const alight = { lat: 30.6563, lng: 104.0805 }
const end = { lat: 30.656712, lng: 104.081205 }

function sampleLeg(transitSteps: TransitStep[]): PathLeg {
  return {
    geometrySource: "mock",
    source: "estimate",
    path: transitSteps.flatMap((step) => step.path),
    durationS: transitSteps.reduce((sum, step) => sum + step.durationS, 0),
    distanceM: transitSteps.reduce((sum, step) => sum + step.distanceM, 0),
    fetchedAt: 0,
    expiresAt: 900_000,
    transitSteps,
  }
}

export const sampleTransitLeg = sampleLeg([
  { kind: "walk", path: [start, metro], distanceM: 240, durationS: 180 },
  {
    kind: "ride",
    vehicle: "SUBWAY",
    title: "地铁2号线",
    color: "#E87824",
    fromStation: "通惠门",
    toStation: "天府广场",
    stationCount: 2,
    path: [metro, change],
    distanceM: 1900,
    durationS: 300,
  },
  { kind: "walk", path: [change, busStop], distanceM: 80, durationS: 60 },
  {
    kind: "ride",
    vehicle: "BUS",
    title: "43路",
    fromStation: "天府广场东",
    toStation: "春熙路南口",
    stationCount: 3,
    path: [busStop, alight],
    distanceM: 1500,
    durationS: 420,
  },
  { kind: "walk", path: [alight, end], distanceM: 160, durationS: 120 },
])

export const sampleDirectWalk = sampleLeg([
  { kind: "walk", path: [end, change], distanceM: 1600, durationS: 1200 },
])
