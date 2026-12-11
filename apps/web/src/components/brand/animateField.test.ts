import { afterEach, describe, expect, it, vi } from "vitest"
import { mountField } from "./animateField"
import { CYCLE_MS, SCAN_MS } from "./lineField"

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function fixture(reduced = false) {
  let now = 0
  vi.spyOn(performance, "now").mockImplementation(() => now)
  let id = 0
  const frames = new Map<number, FrameRequestCallback>()
  const timers = new Map<number, { run(): void; delay: number }>()
  let resize = () => {}
  let intersect = (_entries: { isIntersecting: boolean }[]) => {}
  const stopResize = vi.fn()
  const stopVisibility = vi.fn()
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: () => void) {
        resize = callback
      }
      observe() {}
      disconnect = stopResize
    },
  )
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: typeof intersect) {
        intersect = callback
      }
      observe() {}
      disconnect = stopVisibility
    },
  )
  const doc = Object.assign(new EventTarget(), { hidden: false })
  const media = Object.assign(new EventTarget(), { matches: reduced })
  const win = Object.assign(new EventTarget(), {
    devicePixelRatio: 4,
    matchMedia: () => media,
    setTimeout: (run: () => void, delay: number) => {
      timers.set(++id, { run, delay })
      return id
    },
    clearTimeout: (handle: number) => timers.delete(handle),
    requestAnimationFrame: (fn: FrameRequestCallback) => {
      frames.set(++id, fn)
      return id
    },
    cancelAnimationFrame: (handle: number) => frames.delete(handle),
  })
  vi.stubGlobal("window", win)
  vi.stubGlobal("document", doc)
  const widths: number[] = []
  const fillOps: string[] = []
  vi.stubGlobal(
    "Path2D",
    class {
      ellipse() {}
    },
  )
  const ctx = {
    setTransform: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(() => {
      ctx.globalCompositeOperation = "source-over"
    }),
    clip: vi.fn(),
    stroke: vi.fn(),
    fill: vi.fn(() => {
      fillOps.push(ctx.globalCompositeOperation)
    }),
    clearRect: vi.fn(() => {
      widths.length = 0
    }),
    fillRect: (_x: number, _y: number, width: number) => widths.push(width),
    fillStyle: "",
    globalCompositeOperation: "source-over",
  }
  const canvas = Object.assign(new EventTarget(), {
    dataset: {},
    width: 0,
    height: 0,
    getContext: () => ctx,
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 64 }),
  })
  const field = mountField(canvas as unknown as HTMLCanvasElement, 64)
  if (!field) throw new Error("Missing test context")
  return {
    canvas,
    ctx,
    field,
    doc,
    media,
    win,
    widths,
    fillOps,
    frames,
    timers,
    resize,
    stopResize,
    stopVisibility,
    view: (visible: boolean) => intersect([{ isIntersecting: visible }]),
    frame: (time: number) => {
      now = time
      const batch = [...frames.values()]
      frames.clear()
      for (const f of batch) f(now)
    },
    wakeTimer: () => {
      const batch = [...timers.values()]
      timers.clear()
      for (const job of batch) job.run()
    },
    pointer: (type: string) =>
      canvas.dispatchEvent(
        Object.assign(new Event(type), {
          clientX: 32,
          clientY: 20,
          pointerType: "mouse",
          button: 0,
        }),
      ),
  }
}

describe("the line-field painter", () => {
  it("paints offscreen once, centers the undistorted master and caps DPR at three", () => {
    const f = fixture(true)
    expect([f.canvas.width, f.canvas.height]).toEqual([300, 192])
    expect(f.ctx.setTransform).toHaveBeenCalledWith(3, 0, 0, 3, 54, 0)
    // Boundary cells contribute on both sides of the vector orbit; the star is punched hollow
    // and filled with subtle background hairlines clipped to STAR_PATH.
    expect(f.widths.length).toBeGreaterThanOrEqual(29 * 13)
    expect(f.ctx.fill).toHaveBeenCalledTimes(2)
    expect(f.fillOps).toEqual(["destination-out", "destination-out"])
    expect(f.ctx.clip).toHaveBeenCalledTimes(2)
    expect(f.ctx.clearRect).toHaveBeenCalledTimes(1)
    f.view(true)
    f.pointer("pointerdown")
    expect(f.frames.size + f.timers.size).toBe(0)
    expect(f.ctx.clearRect).toHaveBeenCalledTimes(1)
    f.win.devicePixelRatio = 2
    f.resize()
    expect([f.canvas.width, f.canvas.height]).toEqual([200, 128])
    f.resize()
    expect(f.ctx.clearRect).toHaveBeenCalledTimes(2)
    f.field.destroy()
  })

  it("sleeps through the rest, wakes for the next sweep and interrupts a rest for pointer input", () => {
    const f = fixture()
    const baseline = [...f.widths]
    f.view(true)
    f.frame(SCAN_MS / 2)
    expect(f.widths).not.toEqual(baseline)
    f.frame(SCAN_MS)
    expect(f.widths).toEqual(baseline)
    expect(f.frames.size).toBe(0)
    expect([...f.timers.values()].map((timer) => timer.delay)).toEqual([1250])
    f.wakeTimer()
    expect(f.frames.size).toBe(1)
    f.frame(CYCLE_MS + SCAN_MS)
    expect(f.timers.size).toBe(1)
    f.pointer("pointermove")
    f.pointer("pointermove")
    expect(f.timers.size).toBe(0)
    expect(f.frames.size).toBe(1)
    for (let i = 1; i <= 8; i++) f.frame(CYCLE_MS + SCAN_MS + i * 16)
    expect(f.widths).not.toEqual(baseline)
    const hover = [...f.widths]
    f.pointer("pointerdown")
    f.frame(CYCLE_MS + SCAN_MS + 256)
    expect(f.widths).not.toEqual(hover)
    f.field.destroy()
    expect(f.frames.size + f.timers.size).toBe(0)
  })

  it("parks RAF/alarms offscreen, in a background tab or behind the curtain; live reduction restores the static frame", () => {
    const f = fixture()
    const baseline = [...f.widths]
    f.view(true)
    f.frame(SCAN_MS)
    f.view(false)
    expect(f.timers.size + f.frames.size).toBe(0)
    f.view(true)
    expect(f.frames.size).toBe(1)
    f.doc.hidden = true
    f.doc.dispatchEvent(new Event("visibilitychange"))
    expect(f.frames.size).toBe(0)
    f.doc.hidden = false
    f.doc.dispatchEvent(new Event("visibilitychange"))
    f.field.setCovered(true)
    expect(f.frames.size).toBe(0)
    f.field.setCovered(false)
    f.frame(SCAN_MS + SCAN_MS / 2)
    expect(f.widths).not.toEqual(baseline)
    f.media.matches = true
    f.media.dispatchEvent(new Event("change"))
    expect(f.widths).toEqual(baseline)
    expect(f.frames.size + f.timers.size).toBe(0)
    f.field.destroy()
    expect(f.stopResize).toHaveBeenCalledOnce()
    expect(f.stopVisibility).toHaveBeenCalledOnce()
    const paints = f.ctx.clearRect.mock.calls.length
    f.media.dispatchEvent(new Event("change"))
    f.pointer("pointerdown")
    f.view(true)
    f.resize()
    expect(f.ctx.clearRect).toHaveBeenCalledTimes(paints)
    expect(f.frames.size + f.timers.size).toBe(0)
  })
})
