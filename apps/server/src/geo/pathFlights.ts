import type { AvailablePathLeg } from "./cache"
import { abortable, abortError } from "./scheduler"

interface Flight {
  controller: AbortController
  subscribers: number
  promise: Promise<AvailablePathLeg>
  settled: boolean
}

/** Cancellation releases only a subscription, not another collaborator's shared request. */
export class PathFlights {
  private readonly flights = new Map<string, Flight>()

  subscribe(
    key: string,
    load: (signal: AbortSignal) => Promise<AvailablePathLeg>,
    signal: AbortSignal,
  ): Promise<AvailablePathLeg> {
    if (signal.aborted) return Promise.reject(abortError())
    let flight = this.flights.get(key)
    if (!flight) {
      const controller = new AbortController()
      flight = {
        controller,
        subscribers: 0,
        settled: false,
        promise: Promise.resolve().then(() => load(controller.signal)),
      }
      const created = flight
      this.flights.set(key, created)
      // Both handlers settle cleanup, including when every subscriber has gone away.
      void created.promise.then(
        () => this.finish(key, created),
        () => this.finish(key, created),
      )
    }
    flight.subscribers++
    const subscribed = flight
    return abortable(subscribed.promise, signal).finally(() => {
      subscribed.subscribers--
      if (!subscribed.subscribers && !subscribed.settled) {
        subscribed.controller.abort()
        if (this.flights.get(key) === subscribed) this.flights.delete(key)
      }
    })
  }

  private finish(key: string, flight: Flight): void {
    flight.settled = true
    if (this.flights.get(key) === flight) this.flights.delete(key)
  }
}
