import { lookup } from "node:dns/promises"
import { isIP, SocketAddress } from "node:net"
import { getConnInfo } from "@hono/node-server/conninfo"
import type { Context } from "hono"
import type { AppEnv } from "./types"

function canonicalIp(value: string | undefined): string | undefined {
  if (!value) return undefined
  const family = isIP(value)
  if (family === 4) return value
  if (family !== 6 || value.includes("%")) return undefined
  // In particular, IPv4 and its IPv4-mapped IPv6 representation share one bucket.
  const address = new SocketAddress({ address: value, family: "ipv6" }).address
  const mapped = address.slice("::ffff:".length)
  return address.startsWith("::ffff:") && isIP(mapped) === 4 ? mapped : address
}

/** Trust one configured proxy peer and one IP it overwrites, never an arbitrary header chain. */
export function createClientIpResolver(proxy: string | undefined, now: () => number) {
  const literal = canonicalIp(proxy)
  let peers: Promise<Set<string>> | undefined
  let expiresAt = 0
  return async (c: Context<AppEnv>): Promise<string> => {
    // app.request() in tests has no Node bindings. Unknown peers share a conservative bucket.
    const peer = c.env?.incoming ? canonicalIp(getConnInfo(c).remote.address) : undefined
    if (!peer) return "unknown-peer"
    const forwarded = canonicalIp(c.req.header("x-forwarded-for"))
    if (!proxy || !forwarded) return peer
    if (literal) return peer === literal ? forwarded : peer
    // Docker service IPs may change after recreation. Resolve only the operator's DNS name,
    // coalesce concurrent queries, and fall back to the actual socket on resolution failure.
    if (!peers || now() >= expiresAt) {
      expiresAt = now() + 30_000
      peers = lookup(proxy, { all: true })
        .then((addresses) => new Set(addresses.map(({ address }) => canonicalIp(address) ?? "")))
        .catch(() => new Set<string>())
    }
    return (await peers).has(peer) ? forwarded : peer
  }
}
