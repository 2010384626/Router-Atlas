import { lazy, Suspense, useState } from "react"
import { useTranslation } from "react-i18next"
import { Link, useLocation } from "react-router"
import { AccountTrigger } from "@/features/auth/AccountTrigger"
import { authHref } from "@/features/auth/navigation"
import { useMe } from "@/lib/query"

// Do not load menus, forms or collaboration code on the Portal until explicitly requested.
const AccountMenu = lazy(() => import("@/features/auth/AccountMenu"))

export function HomeIdentity({
  onTransfer,
  onInteract,
}: {
  onTransfer: () => void
  onInteract: () => void
}) {
  const { t } = useTranslation()
  const me = useMe().data
  const location = useLocation()
  const [requested, setRequested] = useState(false)
  if (!me?.username || me.isGuest)
    return (
      <Link
        to={authHref(location)}
        className="portal-link portal-sign-in"
        data-testid="home-sign-in"
      >
        {t("home.signIn")}
      </Link>
    )
  const open = () => {
    setRequested(true)
    onInteract()
  }
  const trigger = (
    <AccountTrigger
      me={me}
      variant="portal"
      aria-expanded={false}
      onClick={open}
      onKeyDown={(event) => {
        if (event.key === "ArrowUp" || event.key === "ArrowDown") {
          event.preventDefault()
          open()
        }
      }}
    />
  )
  return requested ? (
    <Suspense fallback={trigger}>
      <AccountMenu me={me} variant="portal" onTransfer={onTransfer} initiallyOpen />
    </Suspense>
  ) : (
    trigger
  )
}
