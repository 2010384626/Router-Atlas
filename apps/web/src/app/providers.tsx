import { QueryClientProvider } from "@tanstack/react-query"
import { MotionConfig } from "motion/react"
import { Fragment, type ReactNode, useEffect, useState } from "react"
import { onSessionChange } from "@/features/auth/sessionSignal"
import { queryClient, useMe } from "@/lib/query"

export function Providers({ children }: { children: ReactNode }) {
  const [sessionEpoch, setSessionEpoch] = useState(0)
  useEffect(
    () =>
      onSessionChange(() => {
        // Commit a focused editor draft before unmounting. A changed cookie (or a restored page)
        // must not keep an old open transfer QR, trip dialog or WebSocket alive in this tab.
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
        void queryClient.resetQueries()
        setSessionEpoch((epoch) => epoch + 1)
      }),
    [],
  )
  return (
    <QueryClientProvider client={queryClient}>
      <GuestIdentity />
      <MotionConfig reducedMotion="user">
        <Fragment key={sessionEpoch}>{children}</Fragment>
      </MotionConfig>
    </QueryClientProvider>
  )
}

function GuestIdentity() {
  useMe()
  return null
}
