import { renderToString } from "react-dom/server"
import App from "./App"
import type { Chapter } from "./lib/navigation"
import type { Lang } from "./lib/paths"
export { metadata } from "./lib/metadata"
export { base, origin, chapterPath, routes } from "./lib/paths"

export function render(id: Chapter, lang: Lang) {
  return renderToString(<App initialHash={"#" + id} lang={lang} />)
}
