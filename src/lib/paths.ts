import { pages, resolveRoute, type Chapter } from "./navigation"

export const base = "/pogona-vitticeps/"
export const origin = "https://feroxz.github.io"
export type Lang = "de" | "en"
const sections: Record<string, string> = {
  artenportrait: "species", ernaehrung: "diet", haltung: "husbandry",
  gesundheit: "health", genetik: "genetics", "meine-tiere": "my-dragons", wissen: "research",
}
const slugs: Record<Chapter, string> = {
  hero: "", directory: "", taxonomy: "steckbrief", habitat: "lebensraum", biology: "anatomie",
  behavior: "verhalten", routine: "tagesablauf", diet: "futtercheck", plants: "futterpflanzen",
  insects: "futterinsekten", "unsafe-plants": "giftpflanzen", supplements: "vitamine-kalzium",
  feeding: "futter-nach-alter", care: "terrarium", lighting: "beleuchtung", climate: "klima",
  substrate: "bodengrund", brumation: "winterruhe", standards: "praxis-recht", health: "warnzeichen",
  emergency: "notfallkarte", conditions: "krankheiten", arrival: "quarantaene", hygiene: "hygiene",
  genetics: "rechner", morphs: "morphenlexikon", inheritance: "kreuzungsschema",
  "morph-traits": "merkmale", sexing: "geschlecht", reproduction: "fortpflanzung",
  "care-log": "pflegeprotokoll", planner: "terrarienplaner", sitter: "urlaubsblatt", tools: "checklisten",
  sources: "quellen", notes: "feldnotizen", conservation: "artenschutz", glossary: "glossar", quiz: "quiz",
  compare: "futtervergleich", dashboard: "tier-dashboard", lampen: "lampen", favorites: "favoriten",
}

const englishSlugs: Partial<Record<Chapter, string>> = {
  taxonomy: "facts", diet: "food-lookup", care: "enclosure", health: "warning-signs",
  genetics: "calculator", biology: "anatomy", feeding: "life-stages", arrival: "quarantine",
  compare: "food-comparison", dashboard: "dashboard", lampen: "lamps", favorites: "favorites",
}

export const routes = pages.flatMap(page => page.chapters.map(([id]) => id)).filter(id => id !== "directory")
export function chapterPath(id: Chapter, lang: Lang) {
  const { page } = resolveRoute("#" + id)
  const root = base + lang + "/"
  if (page.id === "overview") return root
  return root + (lang === "de" ? page.id + "/" + slugs[id] : sections[page.id] + "/" + (englishSlugs[id] ?? id)) + "/"
}

const paths = new Map<string, { id: Chapter, lang: Lang }>()
for (const lang of ["de", "en"] as const) {
  for (const id of routes) paths.set(chapterPath(id, lang), { id, lang })
}

export function linkTo(hash: string, lang: Lang) {
  const { chapter, detail, target } = resolveRoute(hash)
  return chapterPath(chapter[0], lang) + (detail ? "?item=" + encodeURIComponent(detail) : "") +
    (target === "directory" || target === "genetic-results" ? "#" + target : "")
}

export function readLocation(url: Pick<Location, "pathname" | "search" | "hash">) {
  const path = url.pathname.replace(/index\.html$/, "").replace(/\/?$/, "/")
  const current = paths.get(path)
  const hash = url.hash && url.hash !== "#main-content" ? url.hash :
    "#" + (current?.id ?? "hero") + url.search
  return { hash, lang: current?.lang }
}
