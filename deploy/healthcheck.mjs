const port = Number.parseInt(process.env.PORT ?? "8787", 10)
const controller = new AbortController()
const timer = setTimeout(() => controller.abort(), 4000)
try {
  const response = await fetch(`http://127.0.0.1:${port}/api/health`, { signal: controller.signal })
  if (!response.ok) throw new Error(`health endpoint returned HTTP ${response.status}`)
  const body = await response.json()
  if (body?.ok !== true) throw new Error("health endpoint did not report ok")
} catch (error) {
  console.error(`[healthcheck] ${error instanceof Error ? error.message : "request failed"}`)
  process.exitCode = 1
} finally {
  clearTimeout(timer)
}
