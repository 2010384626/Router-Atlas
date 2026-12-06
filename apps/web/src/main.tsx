import "@fontsource-variable/geist/wght.css"
import "./styles/globals.css"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Providers } from "./app/providers"
import { AppRouter } from "./app/router"
import { initI18n } from "./lib/i18n"
import { initTheme } from "./lib/theme"

initTheme()
initI18n()

const root = document.getElementById("root")
if (!root) throw new Error("#root element is missing")

createRoot(root).render(
  <StrictMode>
    <Providers>
      <AppRouter />
    </Providers>
  </StrictMode>,
)
