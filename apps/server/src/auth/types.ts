import type { HttpBindings } from "@hono/node-server"
import type { Identity } from "./identity"

export type AppEnv = {
  Bindings: Partial<HttpBindings>
  Variables: { identity: Identity }
}
