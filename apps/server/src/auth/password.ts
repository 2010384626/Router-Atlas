import { randomBytes, scrypt, timingSafeEqual } from "node:crypto"

const SALT_BYTES = 16
const KEY_BYTES = 64
// Parameters are part of the stored `scrypt` format; a future change needs a new tag.
const options = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 }
const encoded = /^scrypt\$([0-9a-f]{32})\$([0-9a-f]{128})$/
const dummySalt = randomBytes(SALT_BYTES)
const dummyKey = randomBytes(KEY_BYTES)

function derive(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, KEY_BYTES, options, (error, key) => {
      if (error) reject(error)
      else resolve(key)
    })
  })
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(SALT_BYTES)
  const key = await derive(password, salt)
  return `scrypt$${salt.toString("hex")}$${key.toString("hex")}`
}

/** A miss, including a malformed stored hash, still does one full KDF and comparison. */
export async function verifyPassword(password: string, stored?: string | null): Promise<boolean> {
  const match = encoded.exec(stored ?? "")
  const salt = match ? Buffer.from(match[1], "hex") : dummySalt
  const expected = match ? Buffer.from(match[2], "hex") : dummyKey
  const equal = timingSafeEqual(await derive(password, salt), expected)
  return equal && match !== null
}
