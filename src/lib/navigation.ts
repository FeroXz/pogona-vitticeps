export const pages = [
  { id: "overview", de: "Startseite", en: "Home", chapters: [
    ["hero", "Startseite", "Home"], ["directory", "Inhalt", "Contents"],
  ] },
  { id: "artenportrait", de: "Artenportrait", en: "Species", chapters: [
    ["taxonomy", "Steckbrief", "Facts"], ["habitat", "Lebensraum", "Habitat"],
    ["biology", "Anatomie", "Anatomy"], ["behavior", "Verhalten", "Behavior"],
    ["routine", "Tagesablauf", "Daily activity"],
  ] },
  { id: "ernaehrung", de: "Ernährung", en: "Diet", chapters: [
    ["diet", "Futtercheck", "Food lookup"], ["plants", "Futterpflanzen", "Greens"],
    ["insects", "Futterinsekten", "Feeders"], ["unsafe-plants", "Giftpflanzen", "Toxic plants"],
    ["supplements", "Vitamine & Kalzium", "Supplements"], ["feeding", "Futter nach Alter", "Life stages"],
    ["compare", "Futtervergleich", "Food comparison"],
  ] },
  { id: "haltung", de: "Haltung", en: "Husbandry", chapters: [
    ["care", "Terrarium", "Enclosure"], ["lighting", "Licht & UVB", "Light & UVB"],
    ["climate", "Klima", "Climate"], ["substrate", "Bodengrund", "Substrate"],
    ["brumation", "Winterruhe", "Brumation"], ["standards", "Praxis & Recht", "Care standards"],
  ] },
  { id: "gesundheit", de: "Gesundheit", en: "Health", chapters: [
    ["health", "Warnzeichen", "Warning signs"], ["emergency", "Notfallkarte", "Emergency"],
    ["conditions", "Krankheiten", "Conditions"], ["arrival", "Einzug & Quarantäne", "Quarantine"],
    ["hygiene", "Hygiene", "Hygiene"],
  ] },
  { id: "genetik", de: "Genetik", en: "Genetics", chapters: [
    ["genetics", "Genetik-Rechner", "Calculator"], ["morphs", "Morphenlexikon", "Morphs"],
    ["inheritance", "Kreuzungsschema", "Punnett square"], ["morph-traits", "Merkmale", "Traits"],
    ["sexing", "Geschlecht", "Sexing"], ["reproduction", "Fortpflanzung", "Breeding"],
  ] },
  { id: "meine-tiere", de: "Meine Bartagamen", en: "My dragons", chapters: [
    ["care-log", "Profile & Protokoll", "Profiles & log"], ["dashboard", "Tier-Dashboard", "Dashboard"],
    ["planner", "Terrarienplaner", "Planner"], ["lampen", "Lampen & Wartung", "Lamps & maintenance"],
    ["sitter", "Urlaubsblatt", "Sitter sheet"], ["tools", "Checklisten", "Checklists"],
  ] },
  { id: "wissen", de: "Wissen", en: "Research", chapters: [
    ["sources", "Quellen & Studien", "Sources"], ["notes", "Feldnotizen", "Field notes"],
    ["conservation", "Artenschutz", "Conservation"], ["glossary", "Glossar", "Glossary"],
    ["quiz", "Quiz", "Quiz"], ["favorites", "Favoriten", "Favorites"],
  ] },
] as const
export type PageId = typeof pages[number]["id"]
export type Chapter = typeof pages[number]["chapters"][number][0]
const aliases = new Map([["naturgeschichte", "habitat"], ["praxis", "tools"], ["learn", "quiz"],
  ["food-check", "diet"], ["floor-plan", "planner"], ["checklists", "tools"], ["genetic-results", "genetics"]])

export function resolveRoute(hash: string) {
  const [path, query] = hash.replace(/^#\/?/, "").split("?")
  const [route, anchor] = path.split("#")
  const detail = new URLSearchParams(query).get("item") ?? ""
  const key = anchor || route
  const requested = key === "biology" && detail ? "conditions" : aliases.get(key) ?? key
  const page = pages.find(p => p.chapters.some(([id]) => id === requested))
    ?? pages.find(p => p.id === route) ?? pages[0]
  const chapter = page.chapters.find(([id]) => id === requested) ?? page.chapters[0]
  const base = page.id === "overview" ? "#/" : "#/" + page.id
  const target = key === "genetic-results" ? key : chapter[0]
  const href = base + (target === page.chapters[0][0] ? "" : "#" + target) +
    (detail ? "?item=" + encodeURIComponent(detail) : "")
  return { page, chapter, detail, href, target }
}
