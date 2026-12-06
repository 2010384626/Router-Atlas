import { resolve } from "node:path"

// Both src/ and the production dist/ live directly inside apps/server.
export const SERVER_DIRECTORY = resolve(import.meta.dirname, "..")
export const WORKSPACE_DIRECTORY = resolve(SERVER_DIRECTORY, "../..")
