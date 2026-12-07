import { beforeEach, describe, expect, it } from "vitest"
import { drawerHeights, drawerKeySnap, drawerSnapAt, shouldDragDrawer } from "./editorLayout"
import { useTripUi } from "./uiStore"

describe("mobile drawer geometry", () => {
  it.each([640, 844, 1024])("uses the container height (%i), not the global viewport", (height) => {
    expect(drawerHeights(height)).toEqual({
      collapsed: 120,
      half: height * 0.52,
      full: height - 56,
    })
  })

  it("keeps the summary above the bottom safe area and leaves the top bar unobscured", () => {
    expect(drawerHeights(844, 47, 34)).toEqual({ collapsed: 154, half: 438.88, full: 741 })
  })

  it("keeps snap points ordered even in a short embedded preview", () => {
    expect(drawerHeights(100)).toEqual({ collapsed: 44, half: 44, full: 44 })
    expect(drawerHeights(0)).toEqual({ collapsed: 0, half: 0, full: 0 })
  })

  const heights = drawerHeights(844)
  it.each([
    [140, "collapsed"],
    [400, "half"],
    [720, "full"],
    [-50, "collapsed"],
    [900, "full"],
  ] as const)("a slow release at %i selects %s", (height, snap) => {
    expect(drawerSnapAt(height, 0, heights)).toBe(snap)
  })

  it("uses the next point in the direction of a velocity strictly above 500px/s", () => {
    expect(drawerSnapAt(450, 500, heights)).toBe("half")
    expect(drawerSnapAt(450, 501, heights)).toBe("full")
    expect(drawerSnapAt(400, -500, heights)).toBe("half")
    expect(drawerSnapAt(400, -501, heights)).toBe("collapsed")
    expect(drawerSnapAt(120, 700, heights)).toBe("half")
    expect(drawerSnapAt(788, -700, heights)).toBe("half")
    expect(drawerSnapAt(788, 700, heights)).toBe("full")
    expect(drawerSnapAt(120, -700, heights)).toBe("collapsed")
  })

  it("offers the same three points through the keyboard", () => {
    expect(drawerKeySnap("half", "ArrowUp")).toBe("full")
    expect(drawerKeySnap("half", "ArrowDown")).toBe("collapsed")
    expect(drawerKeySnap("collapsed", "ArrowDown")).toBe("collapsed")
    expect(drawerKeySnap("full", "ArrowUp")).toBe("full")
    expect(drawerKeySnap("half", "Home")).toBe("collapsed")
    expect(drawerKeySnap("half", "End")).toBe("full")
    expect(drawerKeySnap("half", "Tab")).toBeNull()
  })

  it("expands a half-height sheet before content scrolling", () => {
    expect(shouldDragDrawer("half", 0, -50)).toBe(true)
    expect(shouldDragDrawer("half", 300, -50)).toBe(true)
  })

  it("only shrinks full height after the list reaches the top and pulls down", () => {
    expect(shouldDragDrawer("full", 20, 50)).toBe(false)
    expect(shouldDragDrawer("full", 0, -50)).toBe(false)
    expect(shouldDragDrawer("full", 0, 50)).toBe(true)
    expect(shouldDragDrawer("full", -8, 50)).toBe(true)
  })
})

describe("mobile drawer UI state", () => {
  beforeEach(() => useTripUi.getState().reset())
  it("is local-only and resets between trips without changing selection", () => {
    const ui = useTripUi.getState()
    ui.selectStop("place")
    ui.setDrawerSnap("full")
    expect(useTripUi.getState().selectedStopId).toBe("place")
    expect(useTripUi.getState().drawerSnap).toBe("full")
    ui.reset()
    expect(useTripUi.getState().drawerSnap).toBe("half")
    expect(useTripUi.getState().selectedStopId).toBeNull()
  })
})
