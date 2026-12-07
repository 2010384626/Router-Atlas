import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"
import { TripPage } from "@/features/trip/TripPage"

/** The editor and its document/collaboration dependencies are loaded only on this route. */
export function TripRoute() {
  return (
    <TooltipProvider>
      <TripPage />
      <Toaster />
    </TooltipProvider>
  )
}
