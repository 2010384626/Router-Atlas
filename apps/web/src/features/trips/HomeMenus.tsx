import type { TripListItem } from "@route-atlas/core"
import { useMutation } from "@tanstack/react-query"
import { Copy, Ellipsis, LogOut, Pencil, Smartphone, Trash2 } from "lucide-react"
import { useId } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { IconButton } from "@/components/ui/icon-button"
import { notify } from "@/components/ui/toaster"
import { errorCode } from "@/lib/api"
import { duplicateTrip } from "./queries"
import type { TripMenuAction } from "./TripCard"

export function TripCardMenu({
  trip,
  onAction,
}: {
  trip: TripListItem
  onAction: (kind: TripMenuAction, trip: TripListItem) => void
}) {
  const { t } = useTranslation()
  const triggerId = useId()
  const navigate = useNavigate()
  const duplicate = useMutation({
    mutationFn: duplicateTrip,
    onSuccess: (id) => navigate(`/trip/${id}`),
    onError: (error) => notify.message(t(`errors.${errorCode(error)}`)),
  })
  return (
    <DropdownMenu defaultOpen defaultTriggerId={triggerId}>
      <DropdownMenuTrigger
        id={triggerId}
        render={
          <IconButton
            data-testid="trip-card-menu"
            label={t("a11y.moreActions")}
            disabled={duplicate.isPending}
          />
        }
      >
        <Ellipsis />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {trip.role === "owner" && (
          <DropdownMenuItem
            data-testid="trip-menu-rename"
            icon={<Pencil />}
            onClick={() => onAction("rename", trip)}
          >
            {t("home.tripMenu.rename")}
          </DropdownMenuItem>
        )}
        <DropdownMenuItem
          data-testid="trip-menu-duplicate"
          icon={<Copy />}
          disabled={duplicate.isPending}
          onClick={() => duplicate.mutate(trip.id)}
        >
          {t("home.tripMenu.duplicate")}
        </DropdownMenuItem>
        <DropdownMenuItem
          data-testid="trip-menu-remove"
          variant="danger"
          icon={trip.role === "owner" ? <Trash2 /> : <LogOut />}
          onClick={() => onAction(trip.role === "owner" ? "delete" : "leave", trip)}
        >
          {t(trip.role === "owner" ? "home.tripMenu.delete" : "home.tripMenu.leave")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function HomeMoreMenu({ onTransfer }: { onTransfer: () => void }) {
  const { t } = useTranslation()
  const triggerId = useId()
  return (
    <DropdownMenu defaultOpen defaultTriggerId={triggerId}>
      <DropdownMenuTrigger
        id={triggerId}
        render={<IconButton label={t("a11y.moreActions")} data-testid="home-more" />}
      >
        <Ellipsis />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          icon={<Smartphone />}
          data-testid="home-menu-continue-on-phone"
          onClick={onTransfer}
        >
          {t("common.continueOnPhone")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
