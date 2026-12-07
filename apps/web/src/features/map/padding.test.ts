import { afterEach, describe, expect, it, vi } from "vitest"
import type { MapAdapter } from "./adapters/types"
import { observeMapPadding } from "./padding"

afterEach(() => vi.unstubAllGlobals())

function fixture() {
  let moving = false
  let liveHeight = 438.88
  const callbacks: (() => void)[] = []
  const frames = new Map<number, FrameRequestCallback>()
  let nextFrame = 0
  class Observer {
    constructor(callback: () => void) {
      callbacks.push(callback)
    }
    observe = vi.fn()
    disconnect = vi.fn()
  }
  vi.stubGlobal("ResizeObserver", Observer)
  vi.stubGlobal("MutationObserver", Observer)
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    const id = ++nextFrame
    frames.set(id, callback)
    return id
  })
  vi.stubGlobal("cancelAnimationFrame", (id: number) => frames.delete(id))
  const bounds = (top: number, bottom: number) => ({
    left: 0,
    right: 390,
    top,
    bottom,
    width: 390,
    height: bottom - top,
  })
  const drawer = {
    dataset: { testid: "mobile-drawer", settledHeight: String(liveHeight) },
    getBoundingClientRect: () => bounds(844 - liveHeight, 844),
  }
  const top = {
    dataset: { testid: "editor-mobile-top" },
    getBoundingClientRect: () => bounds(0, 56),
  }
  const shell = {
    dataset: { layout: "mobile" },
    querySelector: () => (moving ? drawer : null),
    querySelectorAll: () => [drawer, top],
    dispatchEvent: vi.fn(),
  }
  const probe = {
    style: {},
    getBoundingClientRect: () => bounds(56, 844 - liveHeight),
    remove: vi.fn(),
  }
  vi.stubGlobal("document", { createElement: () => probe })
  const host = {
    closest: () => shell,
    append: vi.fn(),
    getBoundingClientRect: () => bounds(0, 844),
  }
  const adapter = { setPadding: vi.fn() }
  const onChange = vi.fn()
  const dispose = observeMapPadding(
    host as unknown as HTMLElement,
    adapter as unknown as MapAdapter,
    onChange,
  )
  const flush = () => {
    const batch = [...frames.values()]
    frames.clear()
    for (const frame of batch) frame(0)
  }
  const resize = () => callbacks[0]?.()
  const mutate = () => callbacks[1]?.()
  return {
    adapter,
    onChange,
    dispose,
    probe,
    shell,
    flush,
    resize,
    mutate,
    move(height: number) {
      moving = true
      liveHeight = height
      resize()
      mutate()
    },
    settle(height: number) {
      moving = false
      liveHeight = height
      drawer.dataset.settledHeight = String(height)
      resize()
      mutate()
    },
  }
}

describe("settled mobile map padding", () => {
  it("ignores every drag/spring frame, then publishes one rounded padding update", () => {
    const f = fixture()
    f.flush()
    expect(f.adapter.setPadding).toHaveBeenCalledTimes(1)
    expect(f.adapter.setPadding).toHaveBeenLastCalledWith({
      top: 56,
      right: 0,
      bottom: 439,
      left: 0,
    })
    for (const height of [420, 350, 260, 170, 125, 120.4]) {
      f.move(height)
      f.flush()
    }
    expect(f.adapter.setPadding).toHaveBeenCalledTimes(1)
    f.settle(120)
    f.flush()
    expect(f.adapter.setPadding).toHaveBeenCalledTimes(2)
    expect(f.adapter.setPadding).toHaveBeenLastCalledWith({
      top: 56,
      right: 0,
      bottom: 120,
      left: 0,
    })
    expect(f.onChange).toHaveBeenCalledTimes(2)
    expect(f.shell.dispatchEvent).toHaveBeenCalledTimes(2)
    f.dispose()
  })

  it("does not republish the same point after a cancelled gesture", () => {
    const f = fixture()
    f.flush()
    f.move(500)
    f.flush()
    f.settle(438.88)
    f.flush()
    expect(f.adapter.setPadding).toHaveBeenCalledTimes(1)
    f.dispose()
  })

  it("suppresses an already queued update when a gesture starts and cleans up", () => {
    const f = fixture()
    f.resize()
    f.move(220)
    f.flush()
    expect(f.adapter.setPadding).toHaveBeenCalledTimes(1)
    f.settle(120)
    f.dispose()
    f.flush()
    expect(f.adapter.setPadding).toHaveBeenCalledTimes(1)
    expect(f.probe.remove).toHaveBeenCalledOnce()
  })
})
