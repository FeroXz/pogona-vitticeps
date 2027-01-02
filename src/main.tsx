import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import "./index.css"
import App from "./App"
import { readLocation } from "./lib/paths"
import { resolveRoute } from "./lib/navigation"

const root = document.getElementById("root")!
const current = readLocation(location)
let lang = current.lang
if (!lang) {
  try { lang = localStorage.getItem("pogona-lang") === "en" ? "en" : "de" }
  catch { lang = "de" }
}
const route = resolveRoute(current.hash)
const app = <StrictMode><App initialHash={current.hash} lang={lang} /></StrictMode>
// Personal records and deep links are client-only. Never hydrate them from a different snapshot.
if (root.dataset.chapter === route.chapter[0] && root.dataset.lang === lang &&
    route.page.id !== "meine-tiere" && !route.detail && !document.documentElement.classList.contains("dark")) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
