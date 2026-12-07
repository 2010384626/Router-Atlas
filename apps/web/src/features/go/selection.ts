import type { TripSnapshot } from "@route-atlas/core"

/** Only an absent parameter defaults to Day 1. An empty/invalid explicit selection stays missing. */
export function selectGoDay(snapshot: TripSnapshot, requestedDay: string | null) {
  const dayId = requestedDay ?? snapshot.days[0]?.id
  const index = snapshot.days.findIndex((day) => day.id === dayId)
  return { day: snapshot.days[index] ?? null, number: index + 1 }
}
