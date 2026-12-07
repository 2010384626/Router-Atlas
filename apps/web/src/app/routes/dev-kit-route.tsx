import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"
import { DevKitRoute } from "./dev-kit"

export function DevKitWithProviders() {
  return (
    <TooltipProvider>
      <DevKitRoute />
      <Toaster />
    </TooltipProvider>
  )
}
