export interface SolveOrderInput {
  n: number
  /** Directed, finite, nonnegative costs. The diagonal is not used. */
  cost: number[][]
  lockStart: boolean
  lockEnd: boolean
}

export interface SolveOrderResult {
  order: number[]
  total: number
}

const EXACT_LIMIT = 13
const MAX_POINTS = 40
const IMPROVEMENT_RATIO = 0.995

function validateInput({ n, cost, lockStart, lockEnd }: SolveOrderInput): void {
  if (!Number.isInteger(n) || n < 0 || n > MAX_POINTS) {
    throw new RangeError("n must be an integer between 0 and 40")
  }
  if (typeof lockStart !== "boolean" || typeof lockEnd !== "boolean") {
    throw new TypeError("Endpoint locks must be booleans")
  }
  if (!Array.isArray(cost) || cost.length !== n) {
    throw new RangeError("The cost matrix must have n rows")
  }
  for (const row of cost) {
    if (!Array.isArray(row) || row.length !== n) {
      throw new RangeError("Every cost matrix row must have n entries")
    }
    for (const value of row) {
      if (!Number.isFinite(value) || value < 0) {
        throw new RangeError("Costs must be finite nonnegative numbers")
      }
    }
  }
}

function pathCost(order: number[], cost: number[][]): number {
  let total = 0
  for (let i = 1; i < order.length; i++) {
    total += cost[order[i - 1]][order[i]]
  }
  return total
}

/** All unlocked starts share one DP: singleton states have cost zero. */
function heldKarp({ n, cost, lockStart, lockEnd }: SolveOrderInput): number[] {
  const states = 1 << n
  const full = states - 1
  const totals = new Float64Array(states * n).fill(Number.POSITIVE_INFINITY)
  const parents = new Int8Array(states * n).fill(-1)
  const endBit = 1 << (n - 1)

  for (let start = 0; start < n; start++) {
    if (lockStart && start !== 0) continue
    if (lockEnd && start === n - 1) continue
    totals[(1 << start) * n + start] = 0
  }

  for (let mask = 1; mask < states; mask++) {
    if (lockStart && !(mask & 1)) continue
    // A locked end is added only on the final transition.
    if (lockEnd && mask & endBit && mask !== full) continue
    for (let last = 0; last < n; last++) {
      const total = totals[mask * n + last]
      if (!Number.isFinite(total)) continue
      for (let next = 0; next < n; next++) {
        const bit = 1 << next
        if (mask & bit) continue
        const nextMask = mask | bit
        if (lockEnd && next === n - 1 && nextMask !== full) continue
        const index = nextMask * n + next
        const candidate = total + cost[last][next]
        if (candidate < totals[index]) {
          totals[index] = candidate
          parents[index] = last
        }
      }
    }
  }

  let last = n - 1
  if (!lockEnd) {
    last = 0
    for (let end = 1; end < n; end++) {
      if (totals[full * n + end] < totals[full * n + last]) last = end
    }
  }
  const order = new Array<number>(n)
  let mask = full
  for (let i = n - 1; i >= 0; i--) {
    order[i] = last
    const previous = parents[mask * n + last]
    mask ^= 1 << last
    last = previous
  }
  return order
}

function nearestNeighbor(start: number, { n, cost, lockEnd }: SolveOrderInput): number[] {
  const visited = new Uint8Array(n)
  const order = [start]
  visited[start] = 1
  while (order.length < n) {
    const last = order[order.length - 1]
    let next = -1
    let best = Number.POSITIVE_INFINITY
    for (let candidate = 0; candidate < n; candidate++) {
      if (visited[candidate]) continue
      if (lockEnd && candidate === n - 1 && order.length < n - 1) continue
      if (cost[last][candidate] < best) {
        best = cost[last][candidate]
        next = candidate
      }
    }
    order.push(next)
    visited[next] = 1
  }
  return order
}

function reverseSegment(order: number[], first: number, last: number): number[] {
  const candidate = order.slice()
  for (let left = first, right = last; left < right; left++, right--) {
    ;[candidate[left], candidate[right]] = [candidate[right], candidate[left]]
  }
  return candidate
}

function relocateSegment(order: number[], first: number, length: number, gap: number): number[] {
  const candidate = order.slice()
  const segment = candidate.splice(first, length)
  candidate.splice(gap > first ? gap - length : gap, 0, ...segment)
  return candidate
}

/** Best improvement over directed 2-opt and orientation-preserving Or-opt (1–3 points). */
function improve(initial: number[], input: SolveOrderInput): SolveOrderResult {
  const { n, cost, lockStart, lockEnd } = input
  const lower = lockStart ? 1 : 0
  const upper = n - (lockEnd ? 1 : 0)
  let order = initial
  let total = pathCost(order, cost)
  // An overflowing greedy seed cannot displace the finite input-order seed.
  if (!Number.isFinite(total)) return { order, total }

  while (true) {
    let bestOrder = order
    let bestTotal = total

    for (let first = lower; first < upper - 1; first++) {
      let forward = 0
      let backward = 0
      for (let last = first + 1; last < upper; last++) {
        // Include EVERY reversed internal arc, not just the two boundary arcs.
        forward += cost[order[last - 1]][order[last]]
        backward += cost[order[last]][order[last - 1]]
        let removed = forward
        let added = backward
        if (first > 0) {
          removed += cost[order[first - 1]][order[first]]
          added += cost[order[first - 1]][order[last]]
        }
        if (last + 1 < n) {
          removed += cost[order[last]][order[last + 1]]
          added += cost[order[first]][order[last + 1]]
        }
        if (added - removed < bestTotal - total) {
          const candidate = reverseSegment(order, first, last)
          const candidateTotal = pathCost(candidate, cost)
          // Recompute before accepting: accumulated floating-point deltas must not cycle.
          if (candidateTotal < bestTotal) {
            bestOrder = candidate
            bestTotal = candidateTotal
          }
        }
      }
    }

    for (let length = 1; length <= 3; length++) {
      for (let first = lower; first + length <= upper; first++) {
        const end = first + length
        const before = first > 0 ? order[first - 1] : -1
        const after = end < n ? order[end] : -1
        const head = order[first]
        const tail = order[end - 1]
        for (let gap = lower; gap <= upper; gap++) {
          // Gaps refer to the original order; adjacent/internal insertions are no-ops.
          if (gap >= first && gap <= end) continue
          const left = gap > 0 ? order[gap - 1] : -1
          const right = gap < n ? order[gap] : -1
          const removed =
            (before < 0 ? 0 : cost[before][head]) +
            (after < 0 ? 0 : cost[tail][after]) +
            (left < 0 || right < 0 ? 0 : cost[left][right])
          const added =
            (before < 0 || after < 0 ? 0 : cost[before][after]) +
            (left < 0 ? 0 : cost[left][head]) +
            (right < 0 ? 0 : cost[tail][right])
          if (added - removed < bestTotal - total) {
            const candidate = relocateSegment(order, first, length, gap)
            const candidateTotal = pathCost(candidate, cost)
            if (candidateTotal < bestTotal) {
              bestOrder = candidate
              bestTotal = candidateTotal
            }
          }
        }
      }
    }

    if (bestOrder === order) return { order, total }
    order = bestOrder
    total = bestTotal
  }
}

function heuristic(input: SolveOrderInput, original: number[]): number[] {
  // Keep a manually good input as an extra seed, as well as every allowed greedy start.
  let best = improve(original, input)
  for (let start = 0; start < input.n && best.total > 0; start++) {
    if (input.lockStart && start !== 0) continue
    if (input.lockEnd && start === input.n - 1) continue
    const candidate = improve(nearestNeighbor(start, input), input)
    if (candidate.total < best.total) best = candidate
  }
  return best.order
}

/**
 * PLAN §7.2: open directed path; 0 and n−1 are the optional fixed endpoints.
 * Exact through 13 points, deterministic multi-start local search through 40.
 * Returns the input order unless the saving is strictly greater than 0.5%.
 * Invalid matrices and unrepresentable input-order totals throw; no input is mutated.
 */
export function solveOrder(input: SolveOrderInput): SolveOrderResult {
  validateInput(input)
  const original = Array.from({ length: input.n }, (_, i) => i)
  const before = pathCost(original, input.cost)
  if (!Number.isFinite(before)) {
    throw new RangeError("The input-order total must be finite")
  }
  if (input.n < 2 || before === 0) return { order: original, total: before }

  const order = input.n <= EXACT_LIMIT ? heldKarp(input) : heuristic(input, original)
  const total = pathCost(order, input.cost)
  return total < before * IMPROVEMENT_RATIO ? { order, total } : { order: original, total: before }
}
