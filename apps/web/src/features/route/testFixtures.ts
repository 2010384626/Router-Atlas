import type { Day, LatLng, PathLeg, Stop, TravelMode, TripSnapshot } from "@route-atlas/core"
import type { RouteUi } from "./model"

export const pointA = { lat: 30.66, lng: 104.06 }
export const pointB = { lat: 30.67, lng: 104.07 }
export const pointC = { lat: 30.68, lng: 104.08 }
export const idleUi: RouteUi = {
  activeDayId: null,
  focusedDayId: null,
  dragPreview: null,
  optimizePreview: null,
}

export function stop(id: string, point: LatLng, dayId = "one"): Stop {
  return {
    id,
    ...point,
    dayId,
    rank: id,
    name: id,
    address: "",
    poiId: "",
    poiSource: "",
    category: "",
    note: "",
    createdBy: "user",
    createdAt: 1,
  }
}
export function day(
  id = "one",
  points = [pointA, pointB, pointC],
  mode: TravelMode = "driving",
): Day {
  return {
    id,
    rank: id,
    title: "",
    date: "",
    color: 0,
    mode,
    lockStart: false,
    lockEnd: false,
    stops: points.map((point, i) => stop(`${id}-${i}`, point, id)),
  }
}
export function trip(days: Day[] = [day()]): TripSnapshot {
  return {
    meta: {
      schemaVersion: 1,
      title: "Trip",
      regionName: "City",
      regionLat: 30.66,
      regionLng: 104.06,
      createdAt: 1,
    },
    days,
    pool: [],
    stopCount: days.reduce((n, day) => n + day.stops.length, 0),
  }
}
export function road(from: LatLng, to: LatLng, now = Date.now(), durationS = 60): PathLeg {
  return {
    geometrySource: "road",
    source: "road",
    path: [from, { lat: from.lat, lng: to.lng }, to],
    distanceM: 500,
    durationS,
    fetchedAt: now - 1,
    expiresAt: now + 900_000,
  }
}
export function response(points: LatLng[], now = Date.now()) {
  return { legs: points.slice(1).map((to, i) => road(points[i] ?? to, to, now)) }
}
