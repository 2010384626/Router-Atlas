import { QueryClientProvider } from "@tanstack/react-query"
import { MotionConfig } from "motion/react"
import type { ReactNode } from "react"
import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"
import { queryClient, useMe } from "@/lib/query"

/**
 * 全局 Provider。
 * - MotionConfig reducedMotion="user"：系统开启"减少动态效果"时，motion 去掉位移和缩放，只保留透明度。
 * - TooltipProvider：全站提示共用 400ms 的悬停延迟（DESIGN.md §4.7），相邻提示连续出现时不再等待。
 * - Toaster：全局 Toast 容器。
 * - QueryClientProvider: server state; GuestIdentity initializes the browser session.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <GuestIdentity />
      <MotionConfig reducedMotion="user">
        <TooltipProvider>
          {children}
          <Toaster />
        </TooltipProvider>
      </MotionConfig>
    </QueryClientProvider>
  )
}

function GuestIdentity() {
  useMe()
  return null
}
