import { dur, spring } from "@/lib/motion"
import { MARK } from "./geometry"
import { CYCLE_MS, type Preset, SCAN_MS } from "./lineField"
import { createFieldPainter } from "./paintField"

function axis(value: number) {
  return { value, target: value, velocity: 0 }
}

function advance(a: ReturnType<typeof axis>, dt: number) {
  const { stiffness, damping } = spring.smooth
  a.velocity += ((a.target - a.value) * stiffness - a.velocity * damping) * dt
  a.value += a.velocity * dt
  if (Math.abs(a.value - a.target) < 0.001 && Math.abs(a.velocity) < 0.01) {
    a.value = a.target
    a.velocity = 0
  }
  return a.value !== a.target || a.velocity !== 0
}

/** One imperative painter per canvas. React never renders a frame or subscribes to the pointer. */
export function mountField(canvas: HTMLCanvasElement, preset: Preset) {
  const ctx = canvas.getContext("2d")
  if (!ctx) {
    canvas.dataset.unavailable = ""
    return null
  }
  delete canvas.dataset.unavailable
  const paint = createFieldPainter(ctx, preset)

  const media = window.matchMedia("(prefers-reduced-motion: reduce)")
  const events = new AbortController()
  const options = { signal: events.signal }
  let inView = false
  let covered = false
  let running = false
  let disposed = false
  let side = 0
  let epoch = 0
  let last: number | null = null
  let raf: number | null = null
  let alarm: number | null = null
  const x = axis(MARK.center)
  const y = axis(MARK.center)
  const strength = axis(0)
  let ring: { x: number; y: number; start: number } | null = null

  function cancelPending() {
    if (raf !== null) window.cancelAnimationFrame(raf)
    if (alarm !== null) window.clearTimeout(alarm)
    raf = null
    alarm = null
  }

  function wake() {
    if (!running) return
    if (alarm !== null) window.clearTimeout(alarm)
    alarm = null
    if (raf === null) raf = window.requestAnimationFrame(frame)
  }

  function frame(now: number) {
    raf = null
    if (!running) return
    const dt = Math.min(1 / 30, Math.max(0, (now - (last ?? now - 16)) / 1000))
    last = now
    const phase = Math.max(0, now - epoch) % CYCLE_MS
    const scan = phase < SCAN_MS ? phase / SCAN_MS : null
    const movingX = advance(x, dt)
    const movingY = advance(y, dt)
    const fading = advance(strength, dt)
    const lens = strength.value > 0 ? { x: x.value, y: y.value, strength: strength.value } : null
    const progress = ring ? Math.max(0, (now - ring.start) / (dur.route * 1000)) : 1
    if (progress >= 1) ring = null
    paint(scan, lens, ring && { x: ring.x, y: ring.y, progress })
    if (scan !== null || movingX || movingY || fading || ring) wake()
    else {
      // Actually sleep in the 1.25 s rest, even when a settled pointer remains on the canvas.
      // A new pointer event can wake immediately; at most one timeout OR one RAF is outstanding.
      alarm = window.setTimeout(wake, CYCLE_MS - phase)
    }
  }

  function reconcile() {
    const active = !disposed && inView && !document.hidden && !media.matches && !covered && side > 0
    if (active === running) return
    running = active
    cancelPending()
    last = null
    ring = null
    Object.assign(strength, axis(0))
    Object.assign(x, axis(MARK.center))
    Object.assign(y, axis(MARK.center))
    if (active) {
      epoch = performance.now()
      wake()
    }
  }

  function resize() {
    if (disposed) return
    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 3)
    const width = Math.round(rect.width * dpr)
    const height = Math.round(rect.height * dpr)
    if (side > 0 && canvas.width === width && canvas.height === height) return
    canvas.width = width
    canvas.height = height
    side = Math.min(width, height)
    if (side > 0) {
      const scale = side / MARK.size
      ctx?.setTransform(scale, 0, 0, scale, (width - side) / 2, (height - side) / 2)
      // A complete static first frame, including offscreen specimens in full-page screenshots.
      paint(null)
    }
    reconcile()
  }

  function track(event: PointerEvent) {
    if (!running) return
    const rect = canvas.getBoundingClientRect()
    const edge = Math.min(rect.width, rect.height)
    if (edge === 0) return
    x.target = ((event.clientX - rect.left - (rect.width - edge) / 2) * MARK.size) / edge
    y.target = ((event.clientY - rect.top - (rect.height - edge) / 2) * MARK.size) / edge
    strength.target = 1
    wake()
  }

  function leave() {
    if (!running) return
    strength.target = 0
    wake()
  }

  const visibility = new IntersectionObserver((entries) => {
    inView = entries.at(-1)?.isIntersecting ?? false
    reconcile()
  })
  const dimensions = new ResizeObserver(resize)
  resize()
  dimensions.observe(canvas)
  visibility.observe(canvas)
  document.addEventListener("visibilitychange", reconcile, options)
  window.addEventListener("resize", resize, options)
  media.addEventListener(
    "change",
    () => {
      reconcile()
      if (media.matches && side > 0) paint(null)
    },
    options,
  )
  canvas.addEventListener("pointerenter", track, options)
  canvas.addEventListener("pointermove", track, options)
  canvas.addEventListener("pointerleave", leave, options)
  canvas.addEventListener("pointercancel", leave, options)
  canvas.addEventListener(
    "pointerup",
    (event) => {
      if (event.pointerType === "touch") leave()
    },
    options,
  )
  canvas.addEventListener(
    "pointerdown",
    (event) => {
      if (!running || event.button !== 0) return
      track(event)
      ring = { x: x.target, y: y.target, start: performance.now() }
    },
    options,
  )

  return {
    setCovered(value: boolean) {
      covered = value
      reconcile()
    },
    destroy() {
      disposed = true
      reconcile()
      events.abort()
      dimensions.disconnect()
      visibility.disconnect()
    },
  }
}
