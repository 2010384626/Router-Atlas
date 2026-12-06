import type { Me } from "@route-atlas/core"
import { QueryClient, useQuery } from "@tanstack/react-query"
import { api, onGuest } from "./api"

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false, refetchOnWindowFocus: false },
    mutations: { retry: false },
  },
})

onGuest((me) => {
  const previous = queryClient.getQueryData<Me>(["me"])
  queryClient.setQueryData(["me"], me)
  if (previous && previous.id !== me.id) {
    // Reset removes old data immediately and refetches active queries under the new identity.
    // IndexedDB documents remain local; access still has to pass the trip-detail request.
    void queryClient.resetQueries({
      predicate: (query) => ["trips", "trip", "local-trip"].includes(String(query.queryKey[0])),
    })
  }
})

export function useMe() {
  return useQuery({
    queryKey: ["me"],
    queryFn: ({ signal }) => api<Me>("/me", { signal }),
    staleTime: Infinity,
  })
}
