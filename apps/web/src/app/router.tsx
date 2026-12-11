import { lazy, Suspense } from "react"
import { BrowserRouter, Route, Routes, useLocation } from "react-router"
import { HomeRoute } from "./routes/home"
import { NotFoundRoute } from "./routes/not-found"
import { RouteErrorBoundary, RouteLoading } from "./routes/route-state"

const AuthRoute = lazy(() => import("@/features/auth/AuthPage"))
const TripRoute = lazy(() =>
  import("./routes/trip").then((module) => ({ default: module.TripRoute })),
)
const GoRoute = lazy(() => import("./routes/go").then((module) => ({ default: module.GoRoute })))
const JoinRoute = lazy(() =>
  import("./routes/link-entry").then((module) => ({ default: module.JoinRoute })),
)
const TransferRoute = lazy(() =>
  import("./routes/link-entry").then((module) => ({ default: module.TransferRoute })),
)
// Both the route and the import disappear from production; no runtime feature flag/download.
const DevKitRoute = import.meta.env.DEV
  ? lazy(() =>
      import("./routes/dev-kit-route").then((module) => ({ default: module.DevKitWithProviders })),
    )
  : null

/** No route uses data-router loaders/actions: keep the history router's smaller declarative API. */
export function AppRouter() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

function AppRoutes() {
  const location = useLocation()
  return (
    <RouteErrorBoundary key={location.pathname}>
      <Suspense fallback={<RouteLoading />}>
        <Routes>
          <Route path="/" element={<HomeRoute />} />
          <Route path="/auth" element={<AuthRoute />} />
          <Route path="/trip/:tripId" element={<TripRoute />} />
          <Route path="/trip/:tripId/go" element={<GoRoute />} />
          <Route path="/join/:token" element={<JoinRoute />} />
          <Route path="/transfer/:token" element={<TransferRoute />} />
          {DevKitRoute && <Route path="/dev/kit" element={<DevKitRoute />} />}
          <Route path="*" element={<NotFoundRoute />} />
        </Routes>
      </Suspense>
    </RouteErrorBoundary>
  )
}
