import { QueryClientProvider } from "@tanstack/react-query"
import { MotionConfig } from "motion/react"
import type { ReactNode } from "react"
import { queryClient, useMe } from "@/lib/query"

/**
 * 全局 Provider。
 * - MotionConfig reducedMotion="user"：系统开启"减少动态效果"时，motion 去掉位移和缩放，只保留透明度。
 * - TooltipProvider/Toaster live in the editor/dev-kit and interactive home chunks.
 *   The empty landing page has no tooltip or toast to display.
 * - QueryClientProvider: server state; GuestIdentity initializes the browser session.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <GuestIdentity />
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </QueryClientProvider>
  )
}

function GuestIdentity() {
  useMe()
  return null
}
