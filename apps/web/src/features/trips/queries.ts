import type { CreateTripResponse, TripDetail, TripListItem } from "@route-atlas/core"
import { useQuery } from "@tanstack/react-query"
import { api } from "@/lib/api"
import { queryClient } from "@/lib/query"
import { copyLocalTrip } from "./localTrips"

export function useTrips() {
  return useQuery({
    queryKey: ["trips"],
    queryFn: ({ signal }) => api<TripListItem[]>("/trips", { signal }),
  })
}

export function useTripDetail(id: string) {
  return useQuery({
    queryKey: ["trip", id],
    queryFn: ({ signal }) => api<TripDetail>(`/trips/${id}`, { signal }),
  })
}

export async function renameTrip(id: string, title: string) {
  await api(`/trips/${id}`, { method: "PATCH", body: JSON.stringify({ title }) })
  queryClient.setQueryData<TripDetail>(["trip", id], (old) => (old ? { ...old, title } : old))
  await queryClient.invalidateQueries({ queryKey: ["trips"] })
}

export async function duplicateTrip(id: string) {
  const result = await api<CreateTripResponse>(`/trips/${id}/duplicate`, { method: "POST" })
  await copyLocalTrip(id, result.id)
  await queryClient.invalidateQueries({ queryKey: ["trips"] })
  return result.id
}
