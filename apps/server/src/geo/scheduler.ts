/** Routes of every mode and every user share this process-level start/concurrency budget. */
interface Job {
  run(): void
  reject(reason: unknown): void
  signal?: AbortSignal
  onAbort(): void
}

export function abortError(): Error {
  return new DOMException("Route subscription cancelled", "AbortError")
}

/** Also settles tests/custom providers which ignore AbortSignal, without accepting late values. */
export function abortable<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    const onAbort = () => reject(abortError())
    signal.addEventListener("abort", onAbort, { once: true })
    promise.then(resolve, reject).finally(() => signal.removeEventListener("abort", onAbort))
    if (signal.aborted) onAbort()
  })
}

export class RouteScheduler {
  private readonly queue: Job[] = []
  private active = 0
  private nextStart = 0
  private timer?: ReturnType<typeof setTimeout>

  constructor(
    private readonly qps = 1,
    private readonly concurrency = 2,
  ) {}

  run<T>(task: () => Promise<T>, signal?: AbortSignal): Promise<T> {
    if (signal?.aborted) return Promise.reject(abortError())
    return new Promise<T>((resolve, reject) => {
      const job: Job = {
        signal,
        reject,
        onAbort: () => {
          const index = this.queue.indexOf(job)
          if (index !== -1) this.queue.splice(index, 1)
          reject(abortError())
          this.pump()
        },
        run: () => {
          Promise.resolve()
            .then(task)
            .then(resolve, reject)
            .finally(() => {
              this.active--
              this.pump()
            })
        },
      }
      signal?.addEventListener("abort", job.onAbort, { once: true })
      this.queue.push(job)
      this.pump()
    })
  }

  private pump(): void {
    if (this.timer) clearTimeout(this.timer)
    this.timer = undefined
    if (!this.queue.length || this.active >= this.concurrency) return
    const delay = this.nextStart - Date.now()
    if (delay > 0) {
      this.timer = setTimeout(() => this.pump(), delay)
      return
    }
    const job = this.queue.shift()
    if (!job) return
    job.signal?.removeEventListener("abort", job.onAbort)
    if (job.signal?.aborted) {
      job.reject(abortError())
      this.pump()
      return
    }
    this.active++
    this.nextStart = Date.now() + Math.ceil(1000 / this.qps)
    job.run()
    this.pump()
  }
}

let shared: RouteScheduler | undefined

/** Production creates one GeoService; multiple app instances must not multiply upstream QPS. */
export function sharedRouteScheduler(qps: number, concurrency: number): RouteScheduler {
  shared ??= new RouteScheduler(qps, concurrency)
  return shared
}
