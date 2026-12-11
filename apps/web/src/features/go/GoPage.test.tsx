import type { Me, TripDetail } from "@route-atlas/core"
import { createInstance } from "i18next"
import { renderToStaticMarkup } from "react-dom/server"
import { I18nextProvider } from "react-i18next"
import { MemoryRouter, Route, Routes } from "react-router"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ApiError } from "@/lib/api"
import { en } from "@/locales/en"
import { GoPage } from "./GoPage"

const state = vi.hoisted(() => ({
  detail: {
    data: undefined as TripDetail | undefined,
    error: null as unknown,
    refetch: vi.fn(),
  },
  me: { data: undefined as Me | undefined, error: null as unknown, refetch: vi.fn() },
  openDocument: vi.fn(() => ({ status: "loading", doc: null })),
  detailQuery: vi.fn(),
}))
vi.mock("@/features/trips/queries", () => ({
  useTripDetail: (id: string) => {
    state.detailQuery(id)
    return state.detail
  },
}))
vi.mock("@/lib/query", () => ({ useMe: () => state.me }))
vi.mock("@/components/ui/toaster", () => ({ notify: { message: vi.fn(), success: vi.fn() } }))
vi.mock("@/features/trip/useTripDoc", () => ({ useTripDoc: state.openDocument }))

beforeEach(() => {
  state.detail.data = undefined
  state.detail.error = null
  state.me.data = undefined
  state.me.error = null
  state.openDocument.mockClear()
  state.detailQuery.mockClear()
})

async function render() {
  const instance = createInstance()
  await instance.init({ lng: "en", resources: { en: { translation: en } }, initAsync: false })
  return renderToStaticMarkup(
    <I18nextProvider i18n={instance}>
      <MemoryRouter initialEntries={["/trip/authorized/go?day=selected"]}>
        <TooltipProvider>
          <Routes>
            <Route path="/trip/:tripId/go" element={<GoPage />} />
          </Routes>
        </TooltipProvider>
      </MemoryRouter>
    </I18nextProvider>,
  )
}
function authorize(role: TripDetail["role"] = "viewer") {
  state.detail.data = { id: "authorized", title: "Trip", role, initialState: "AA==" }
  state.me.data = { id: "person", nickname: "Traveler", color: 0, isGuest: true, username: null }
}

describe("GoPage membership boundary", () => {
  it("resolves route identity but does not open local data before membership and user arrive", async () => {
    const markup = await render()
    expect(state.detailQuery).toHaveBeenCalledWith("authorized")
    expect(state.openDocument).not.toHaveBeenCalled()
    expect(markup).toContain('data-testid="go-loading"')
    authorize()
    state.me.data = undefined
    await render()
    expect(state.openDocument).not.toHaveBeenCalled()
  })

  it("removes cached content for NOT_FOUND and other authorization failures", async () => {
    authorize()
    state.detail.error = new ApiError("NOT_FOUND", 404)
    expect(await render()).toContain('data-testid="trip-not-found"')
    expect(state.openDocument).not.toHaveBeenCalled()
    state.detail.error = new ApiError("FORBIDDEN", 403)
    expect(await render()).toContain(en.errors.FORBIDDEN)
    expect(state.openDocument).not.toHaveBeenCalled()
  })

  it.each(["owner", "editor", "viewer"] as const)(
    "opens an authorized %s with the same isolated document policy as TripPage",
    async (role) => {
      authorize(role)
      expect(await render()).toContain('data-testid="go-loading"')
      expect(state.openDocument).toHaveBeenCalledWith("authorized", {
        initialState: "AA==",
        readOnly: role === "viewer",
      })
    },
  )

  it("keeps already authorized data through a network error, but never invents cold-offline access", async () => {
    state.detail.error = new ApiError("NETWORK")
    expect(await render()).toContain(en.errors.NETWORK)
    expect(state.openDocument).not.toHaveBeenCalled()
    authorize()
    expect(await render()).toContain('data-testid="go-loading"')
    expect(state.openDocument).toHaveBeenCalledTimes(1)
  })
})
