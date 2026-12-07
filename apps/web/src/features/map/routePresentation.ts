import { dur } from "@/lib/motion"
import type { MapAdapter, RouteSpec } from "./adapters/types"
import { sameRoutes } from "./routeEquality"

/** Keep hover, camera and status renders from cancelling a 700ms order preview. */
export class RoutePresentation {
  private routes: RouteSpec[] = []
  private preview: object | null = null
  private startedAt = 0

  constructor(
    private adapter: MapAdapter,
    private now = () => performance.now(),
  ) {}

  update(
    routes: RouteSpec[],
    options: {
      preview: object | null
      oldPreview: () => RouteSpec[]
      revealLastSegment?: string
      reduced: boolean
    },
  ) {
    const newPreview = options.preview !== this.preview
    if (!newPreview && sameRoutes(routes, this.routes)) return
    this.routes = routes
    this.preview = options.preview
    if (options.preview && !options.reduced) {
      if (newPreview) {
        this.startedAt = this.now()
        // Both ends are explicitly schematic. Never morph returned road coordinates.
        this.adapter.setRoutes(options.oldPreview())
      }
      const remaining = Math.max(0, dur.route * 1000 - (this.now() - this.startedAt))
      void this.adapter.animateRoutesTo(routes, { duration: remaining })
    } else {
      // Cancels an in-flight preview immediately on remote change, Escape or commit.
      this.adapter.setRoutes(routes, { revealLastSegment: options.revealLastSegment })
    }
  }
}
