export type FavoriteKind = "morph" | "chapter" | "food"

export interface FavoriteEntry {
  kind: FavoriteKind
  key: string
  label: string
  lang: "de" | "en"
}

const STORAGE_KEY = "pogona-favorites-v1"

function load(): FavoriteEntry[] {
  if (typeof localStorage === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((e): e is FavoriteEntry =>
      e && typeof e === "object" &&
      (e.kind === "morph" || e.kind === "chapter" || e.kind === "food") &&
      typeof e.key === "string" && !!e.key &&
      typeof e.label === "string" && !!e.label &&
      (e.lang === "de" || e.lang === "en"))
  } catch {
    return []
  }
}

function save(entries: FavoriteEntry[]) {
  if (typeof localStorage === "undefined") return
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(entries)) } catch { /* ignore */ }
}

let cached: FavoriteEntry[] | null = null

export function getFavorites(): FavoriteEntry[] {
  if (cached === null) cached = load()
  return cached
}

export function isFavorite(kind: FavoriteKind, key: string): boolean {
  return getFavorites().some((e) => e.kind === kind && e.key === key)
}

export function toggleFavorite(kind: FavoriteKind, key: string, label: string, lang: "de" | "en"): boolean {
  const current = getFavorites()
  const index = current.findIndex((e) => e.kind === kind && e.key === key)
  let added = false
  if (index >= 0) {
    current.splice(index, 1)
  } else {
    current.push({ kind, key, label, lang })
    added = true
  }
  save(current)
  cached = current
  // Notify other tabs/windows
  try { window.dispatchEvent(new Event("pogona-favorites-changed")) } catch { /* ignore */ }
  return added
}

export function clearFavorites() {
  save([])
  cached = []
  try { window.dispatchEvent(new Event("pogona-favorites-changed")) } catch { /* ignore */ }
}
