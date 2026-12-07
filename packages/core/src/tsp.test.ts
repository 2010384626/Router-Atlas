import { describe, expect, it, vi } from "vitest"
import { type SolveOrderInput, type SolveOrderResult, solveOrder } from "./tsp"

const locks = [
  { lockStart: false, lockEnd: false },
  { lockStart: true, lockEnd: false },
  { lockStart: false, lockEnd: true },
  { lockStart: true, lockEnd: true },
]

function identity(n: number): number[] {
  return Array.from({ length: n }, (_, i) => i)
}

function total(order: number[], cost: number[][]): number {
  return order.slice(1).reduce((sum, point, i) => sum + cost[order[i]][point], 0)
}

function seededMatrix(n: number, seed: number): number[][] {
  let state = seed >>> 0
  return Array.from({ length: n }, (_, from) =>
    Array.from({ length: n }, (_, to) => {
      state = (Math.imul(state, 1_664_525) + 1_013_904_223) >>> 0
      return from === to ? 0 : state % 1_001
    }),
  )
}

function bruteForce(input: SolveOrderInput): number {
  const { n, cost, lockStart, lockEnd } = input
  if (n < 2) return 0
  const free = identity(n).filter((point) => {
    return !(lockStart && point === 0) && !(lockEnd && point === n - 1)
  })
  const order = lockStart ? [0] : []
  const visited = new Set<number>()
  let best = Number.POSITIVE_INFINITY
  const visit = () => {
    if (visited.size === free.length) {
      const completed = lockEnd ? [...order, n - 1] : order
      best = Math.min(best, total(completed, cost))
      return
    }
    for (const point of free) {
      if (visited.has(point)) continue
      visited.add(point)
      order.push(point)
      visit()
      order.pop()
      visited.delete(point)
    }
  }
  visit()
  return best
}

function expectValid(input: SolveOrderInput, result: SolveOrderResult): void {
  expect([...result.order].sort((a, b) => a - b)).toEqual(identity(input.n))
  expect(result.total).toBe(total(result.order, input.cost))
  expect(result.total).toBeLessThanOrEqual(total(identity(input.n), input.cost))
  if (input.n && input.lockStart) expect(result.order[0]).toBe(0)
  if (input.n && input.lockEnd) expect(result.order.at(-1)).toBe(input.n - 1)
}

/** Enumerate neighbours independently, recomputing complete directed path costs. */
function expectConverged(input: SolveOrderInput, result: SolveOrderResult): void {
  const { n, cost, lockStart, lockEnd } = input
  const first = lockStart ? 1 : 0
  const end = n - (lockEnd ? 1 : 0)
  for (let left = first; left < end; left++) {
    for (let right = left + 1; right < end; right++) {
      const neighbor = [
        ...result.order.slice(0, left),
        ...result.order.slice(left, right + 1).reverse(),
        ...result.order.slice(right + 1),
      ]
      expect(total(neighbor, cost)).toBeGreaterThanOrEqual(result.total)
    }
    for (let length = 1; length <= 3 && left + length <= end; length++) {
      const remaining = result.order.filter((_, i) => i < left || i >= left + length)
      for (let insert = first; insert <= remaining.length - (lockEnd ? 1 : 0); insert++) {
        const neighbor = [...remaining]
        neighbor.splice(insert, 0, ...result.order.slice(left, left + length))
        expect(total(neighbor, cost)).toBeGreaterThanOrEqual(result.total)
      }
    }
  }
}

describe("solveOrder validation and boundary cases", () => {
  it("handles empty and singleton paths for all endpoint locks without using the diagonal", () => {
    for (const flags of locks) {
      expect(solveOrder({ n: 0, cost: [], ...flags })).toEqual({ order: [], total: 0 })
      expect(solveOrder({ n: 1, cost: [[99]], ...flags })).toEqual({ order: [0], total: 0 })
    }
  })

  it("finds a two-point open path without adding a return edge", () => {
    const cost = [
      [80, 9],
      [2, 70],
    ]
    expect(solveOrder({ n: 2, cost, ...locks[0] })).toEqual({ order: [1, 0], total: 2 })
    for (const flags of locks.slice(1)) {
      expect(solveOrder({ n: 2, cost, ...flags })).toEqual({ order: [0, 1], total: 9 })
    }
  })

  it("rejects invalid sizes, including values that would explode the DP state space", () => {
    for (const n of [-1, 0.5, 41, 100, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => solveOrder({ n, cost: [], ...locks[0] })).toThrow(RangeError)
    }
  })

  it("rejects non-square and sparse matrices, including empty and singleton input", () => {
    const sparse = new Array<number[]>(2)
    sparse[0] = [0, 1]
    for (const cost of [[], [[0]], [[0, 1]], [[0, 1], [1]], sparse]) {
      expect(() => solveOrder({ n: 2, cost, ...locks[0] })).toThrow(RangeError)
    }
    expect(() => solveOrder({ n: 0, cost: [[0]], ...locks[0] })).toThrow(RangeError)
    expect(() => solveOrder({ n: 1, cost: [new Array<number>(1)], ...locks[0] })).toThrow(
      RangeError,
    )
  })

  it("rejects non-finite, negative and nonnumeric cells, including the diagonal", () => {
    for (const invalid of [
      -1,
      Number.NaN,
      Number.POSITIVE_INFINITY,
      Number.NEGATIVE_INFINITY,
      "1",
    ]) {
      const cell = invalid as number
      expect(() => solveOrder({ n: 1, cost: [[cell]], ...locks[0] })).toThrow(RangeError)
      expect(() =>
        solveOrder({
          n: 2,
          cost: [
            [0, cell],
            [1, 0],
          ],
          ...locks[0],
        }),
      ).toThrow(RangeError)
    }
  })

  it("rejects nonarray matrices and rows passed through an untyped boundary", () => {
    for (const invalid of [null, undefined, {}, "", 0]) {
      expect(() =>
        solveOrder({ n: 0, cost: invalid as unknown as number[][], ...locks[0] }),
      ).toThrow(RangeError)
      expect(() =>
        solveOrder({ n: 1, cost: [invalid] as unknown as number[][], ...locks[0] }),
      ).toThrow(RangeError)
    }
  })

  it("rejects nonboolean locks on either endpoint", () => {
    for (const invalid of [0, 1, "false", "true", null, undefined]) {
      const flag = invalid as unknown as boolean
      expect(() => solveOrder({ n: 0, cost: [], lockStart: flag, lockEnd: false })).toThrow(
        TypeError,
      )
      expect(() => solveOrder({ n: 0, cost: [], lockStart: false, lockEnd: flag })).toThrow(
        TypeError,
      )
    }
  })

  it("rejects input-order totals that cannot be represented as finite numbers", () => {
    const cost = Array.from({ length: 3 }, () => Array<number>(3).fill(Number.MAX_VALUE))
    expect(() => solveOrder({ n: 3, cost, ...locks[0] })).toThrow(RangeError)
  })

  it("keeps a finite path when unused arcs and greedy seeds overflow", () => {
    for (const n of [13, 14, 40]) {
      const cost = Array.from({ length: n }, () => Array<number>(n).fill(Number.MAX_VALUE))
      for (let i = 1; i < n; i++) cost[i - 1][i] = 10
      cost[0][2] = 0
      cost[2][4] = 0
      // Greedy 0→2→4→…→(n−1)→1→3 overflows, but the input path is valid.
      const greedy = [0, 2, ...identity(n).slice(4), 1, 3]
      expect(total(greedy, cost)).toBe(Number.POSITIVE_INFINITY)
      for (const flags of locks) {
        const input = { n, cost, ...flags }
        const result = solveOrder(input)
        expectValid(input, result)
        expect(result).toEqual({ order: identity(n), total: 10 * (n - 1) })
      }
    }
  })

  it("preserves the exact objective across finite extreme cost scales", () => {
    for (const unit of [Number.MIN_VALUE, 1e-200, 1e200, Number.MAX_VALUE / 32]) {
      const cost = [
        [0, unit * 4, unit],
        [unit * 4, 0, unit * 4],
        [unit * 4, unit, 0],
      ]
      const input = { n: 3, cost, ...locks[0] }
      const result = solveOrder(input)
      expectValid(input, result)
      expect(result).toEqual({ order: [0, 2, 1], total: unit * 2 })
    }
  })

  it("keeps the input order for tied costs and zero-cost paths", () => {
    for (const n of [3, 13, 14, 40]) {
      for (const value of [0, 20]) {
        const cost = Array.from({ length: n }, () => Array<number>(n).fill(value))
        for (const flags of locks) {
          expect(solveOrder({ n, cost, ...flags })).toEqual({
            order: identity(n),
            total: value * (n - 1),
          })
        }
      }
    }
  })
})

describe("solveOrder exact directed paths", () => {
  for (const flags of locks) {
    it(`matches brute force through eight points (${JSON.stringify(flags)})`, () => {
      for (let n = 0; n <= 8; n++) {
        for (const seed of [1, 7, 42, 1009, 20261207]) {
          const cost = seededMatrix(n, seed)
          const input = { n, cost, ...flags }
          const optimum = bruteForce(input)
          const before = total(identity(n), cost)
          const result = solveOrder(input)
          expectValid(input, result)
          expect(result.total).toBe(optimum < before * 0.995 ? optimum : before)
          if (optimum >= before * 0.995) expect(result.order).toEqual(identity(n))
        }
      }
    })
  }

  it("treats exactly 0.5% saved as unchanged; only a larger saving reorders", () => {
    for (const after of [999, 995, 994.999]) {
      const cost = [
        [0, 1_000],
        [after, 0],
      ]
      const result = solveOrder({ n: 2, cost, ...locks[0] })
      expect(result).toEqual(
        after < 995 ? { order: [1, 0], total: after } : { order: [0, 1], total: 1_000 },
      )
    }
  })

  it("handles noninteger directed costs without rounding the objective", () => {
    const cost = [
      [0, 8.01, 0.15, 3.49],
      [0.01, 0, 3.35, 0.19],
      [1.31, 0.12, 0, 0.3],
      [3.05, 5.9, 0.24, 0],
    ]
    for (const flags of locks) {
      const input = { n: cost.length, cost, ...flags }
      const result = solveOrder(input)
      expectValid(input, result)
      expect(result.total).toBeCloseTo(bruteForce(input), 12)
    }
  })

  it("uses exact search at thirteen points and reserves either locked endpoint", () => {
    for (const flags of locks) {
      const n = 13
      const target = identity(n)
        .filter((i) => !(flags.lockStart && i === 0) && !(flags.lockEnd && i === n - 1))
        .reverse()
      if (flags.lockStart) target.unshift(0)
      if (flags.lockEnd) target.push(n - 1)
      const cost = Array.from({ length: n }, () => Array<number>(n).fill(1_000))
      for (let i = 1; i < n; i++) cost[target[i - 1]][target[i]] = 1
      expect(solveOrder({ n, cost, ...flags })).toEqual({ order: target, total: n - 1 })
    }
  })
})

describe("solveOrder deterministic heuristic", () => {
  for (const flags of locks) {
    it(`returns a no-worse permutation and reaches both neighbourhoods' local optimum (${JSON.stringify(flags)})`, () => {
      for (const n of [14, 25, 40]) {
        for (const seed of [7, 42, 20261207]) {
          const input = { n, cost: seededMatrix(n, seed), ...flags }
          const result = solveOrder(input)
          expectValid(input, result)
          expect(result.total).toBeLessThan(total(identity(n), input.cost) * 0.995)
          expectConverged(input, result)
        }
      }
    })
  }

  it("does not mutate matrices and returns identical results for repeated calls", () => {
    for (const n of [8, 13, 14, 40]) {
      const cost = seededMatrix(n, 20261207)
      const copy = cost.map((row) => [...row])
      for (const row of cost) Object.freeze(row)
      Object.freeze(cost)
      for (const flags of locks) {
        const input = { n, cost, ...flags }
        Object.freeze(input)
        expect(solveOrder(input)).toEqual(solveOrder(input))
      }
      expect(cost).toEqual(copy)
    }
  })

  it("never consults random numbers in either solver branch", () => {
    const random = vi.spyOn(Math, "random").mockImplementation(() => {
      throw new Error("The solver must not use random numbers")
    })
    try {
      for (const n of [8, 13, 14, 40]) {
        for (const flags of locks) {
          const input = { n, cost: seededMatrix(n, 42), ...flags }
          expectValid(input, solveOrder(input))
        }
      }
      expect(random).not.toHaveBeenCalled()
    } finally {
      random.mockRestore()
    }
  })

  it("handles asymmetric 2-opt: cheaper boundary arcs can conceal costly reversed internal arcs", () => {
    const n = 14
    const cost = Array.from({ length: n }, () => Array<number>(n).fill(10_000))
    for (let i = 0; i < n; i++) cost[i][i] = 0
    for (let i = 0; i < n - 1; i++) cost[i][i + 1] = 10
    // A symmetric delta would claim reversing 1..4 saves 18, but 4→3→2→1 is costly.
    cost[0][4] = 1
    cost[1][5] = 1
    const reversed = [0, 4, 3, 2, 1, ...identity(n).slice(5)]
    expect(cost[0][4] + cost[1][5]).toBeLessThan(cost[0][1] + cost[4][5])
    expect(total(reversed, cost)).toBeGreaterThan(total(identity(n), cost))
    const input = { n, cost, lockStart: true, lockEnd: true }
    const result = solveOrder(input)
    expect(result).toEqual({ order: identity(n), total: 130 })
    expectConverged(input, result)
  })

  it("finds a directed reversal whose internal saving outweighs more expensive boundaries", () => {
    const n = 14
    const cost = Array.from({ length: n }, () => Array<number>(n).fill(10_000))
    for (let i = 0; i < n - 1; i++) cost[i][i + 1] = 100
    for (let i = 2; i <= 6; i++) cost[i][i - 1] = 1
    cost[0][6] = 101
    cost[1][7] = 101
    const target = [0, 6, 5, 4, 3, 2, 1, ...identity(n).slice(7)]
    // The greedy seed is the original order. Boundary-only 2-opt misses this move.
    expect(cost[0][6] + cost[1][7]).toBeGreaterThan(cost[0][1] + cost[6][7])
    const input = { n, cost, lockStart: true, lockEnd: true }
    const result = solveOrder(input)
    expect(result).toEqual({ order: target, total: 807 })
    expectConverged(input, result)
  })

  it("applies the 0.5% threshold on the heuristic branch too", () => {
    const n = 14
    const target = [0, 2, 1, ...identity(n).slice(3)]
    for (const saving of [0.1, 0.5, 3]) {
      const cost = Array.from({ length: n }, () => Array<number>(n).fill(1_000))
      for (let i = 1; i < n; i++) cost[i - 1][i] = 100
      for (let i = 1; i < n; i++) cost[target[i - 1]][target[i]] = 100 - saving
      const before = total(identity(n), cost)
      const optimum = total(target, cost)
      const result = solveOrder({ n, cost, lockStart: true, lockEnd: true })
      expect(result).toEqual(
        optimum < before * 0.995
          ? { order: target, total: optimum }
          : { order: identity(n), total: before },
      )
    }
  })

  it("solves forty directed points within one second for every lock combination", () => {
    const n = 40
    const cost = seededMatrix(n, 123456789)
    for (const flags of locks) {
      const input = { n, cost, ...flags }
      const started = Date.now()
      const result = solveOrder(input)
      const elapsed = Date.now() - started
      expect(elapsed).toBeLessThan(1_000)
      expectValid(input, result)
    }
  })
})
