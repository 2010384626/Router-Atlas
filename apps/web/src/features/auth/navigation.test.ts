import { describe, expect, it } from "vitest"
import { authHref, safeAuthNext } from "./navigation"

describe("auth return destination", () => {
  it.each(["/", "/#my-trips", "/trip/abc-123?tab=day#stop", "/trip/abc/go?day=x%2Fy"])(
    "preserves %s",
    (path) => {
      expect(safeAuthNext(path)).toBe(path)
    },
  )
  it.each([
    null,
    "",
    "trip/id",
    "https://other.test/",
    "//other.test",
    "/\\other.test",
    "/\t/other.test",
    "/a/..//other.test",
    "/%2fother.test",
    "/%255Cother.test",
    "/auth",
    "/AUTH/?mode=login",
    "/x/../%61uth?next=/",
    "/%zz",
  ])("falls back home for %s", (input) => {
    expect(safeAuthNext(input)).toBe("/")
  })
  it("encodes query and fragment inside next without promoting them to auth parameters", () => {
    const href = authHref({
      pathname: "/trip/a",
      search: "?q=x%26y&mode=register",
      hash: "#places",
    })
    const url = new URL(href, "https://local.test")
    expect(url.pathname).toBe("/auth")
    expect([...url.searchParams]).toEqual([["next", "/trip/a?q=x%26y&mode=register#places"]])
    expect(url.hash).toBe("")
  })
})
