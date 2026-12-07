import { createBrowserRouter, type RouteObject } from "react-router"
import { RouterProvider } from "react-router/dom"
import { LinkEntryPage } from "@/features/collab/LinkEntryPage"
import { HomeRoute } from "./routes/home"
import { NotFoundRoute } from "./routes/not-found"
import { TripRoute } from "./routes/trip"

/** 路由（PLAN.md §10.1）。/dev/kit 只在开发环境注册，生产构建里连同代码一起被移除。 */
const devRoutes: RouteObject[] = import.meta.env.DEV
  ? [
      {
        path: "/dev/kit",
        HydrateFallback: RouteFallback,
        lazy: async () => {
          const { DevKitRoute } = await import("./routes/dev-kit")
          return { Component: DevKitRoute }
        },
      },
    ]
  : []

/** 懒加载路由加载期间的占位：只铺底色，避免闪白。 */
function RouteFallback() {
  return <div className="min-h-dvh bg-bg" />
}

const router = createBrowserRouter([
  { path: "/", Component: HomeRoute },
  { path: "/trip/:tripId", Component: TripRoute },
  { path: "/join/:token", element: <LinkEntryPage kind="join" /> },
  { path: "/transfer/:token", element: <LinkEntryPage kind="transfer" /> },
  ...devRoutes,
  { path: "*", Component: NotFoundRoute },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
