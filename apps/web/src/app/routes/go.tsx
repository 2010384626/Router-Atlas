import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"
import { GoPage } from "@/features/go/GoPage"

/** A separate lazy route: execution mode does not mount or download a map adapter. */
export function GoRoute() {
  return (
    <TooltipProvider>
      <GoPage />
      <Toaster />
    </TooltipProvider>
  )
}
