import { pages } from "@/lib/navigation"
import { useLayoutEffect, useMemo, useRef, useState } from "react"
import { Search, X, ArrowRight } from "lucide-react"
import { behaviors } from "@/data/behavior"
import { getBiologyData } from "@/data/biology"
import { getDietData, limitedGreens, plantWarningGroups } from "@/data/diet"
import { profiles } from "@/data/morphs"
import { useLanguage } from "@/i18n/language-provider"

const keywords: Record<string, [string, string]> = {
  "care-log": ["Gewicht · Backup · CSV · Import & Export", "Weight · Backup · CSV · Import & export"],
  lighting: ["LED · UVB · Photoperiode", "LED · UVB · Photoperiod"],
  climate: ["Temperatur & Luftfeuchtigkeit", "Temperature & humidity"],
  biology: ["Organe & Embryonalentwicklung", "Organs & embryo development"],
  planner: ["Grundriss & Maße", "Floor plan & dimensions"],
  sitter: ["Wochenplan & Futterplan", "Weekly feeding plan"],
  diet: ["Futter & Giftpflanzen", "Food & toxic plants"],
  conditions: ["Symptome & Vorbeugung", "Symptoms & prevention"],
  sources: ["Literatur & DOI", "References & DOI"],
  tools: ["Kauf & Einzug", "Purchase & arrival"],
  brumation: ["Jahreskalender", "Seasonal calendar"],
}

interface SearchItem {
  id: string
  category: string
  title: string
  snippet: string
  href: string
}

interface GlobalSearchProps {
  open: boolean
  onClose: () => void
  onNavigate: (href: string) => void
}

export function GlobalSearch({ open, onClose, onNavigate }: GlobalSearchProps) {
  const { lang, isDe } = useLanguage()
  const [query, setQuery] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClose = () => {
    setQuery("")
    onClose()
  }

  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const element = dialog.current
    if (!element || !open) return
    const opener = document.activeElement
    element.showModal()
    inputRef.current?.focus()
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      element.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
      document.body.style.overflow = previous
    }
  }, [open])

  const index = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = []
    const k = lang === "de" ? 0 : 1

    for (const page of pages) {
      for (const [id, de, en] of page.chapters) {
        items.push({ id: "sec-" + id, title: isDe ? de : en, category: page[lang],
          snippet: keywords[id]?.[k] ?? page[lang], href: "#" + id })
      }
    }

    for (const p of profiles) {
      items.push({
        id: `morph-${p.name}`,
        category: "Morph",
        title: p.name,
        snippet: p.look[k].slice(0, 110) + "…",
        href: "#morphs?item=" + encodeURIComponent(p.name),
      })
    }

    for (const b of behaviors) {
      items.push({
        id: `beh-${b.de[0]}`,
        category: isDe ? "Verhalten" : "Behavior",
        title: b[lang][0],
        snippet: b[lang][1],
        href: "#behavior?item=" + behaviors.indexOf(b),
      })
    }

    const { plantFoods, animalFoods, toxicFoods } = getDietData(lang)
    for (const f of plantFoods) {
      items.push({
        id: `food-${f}`,
        category: isDe ? "Futter" : "Food",
        title: f,
        snippet: isDe ? "Geeignete Pflanzennahrung" : "Suitable plant matter",
        href: "#diet",
      })
    }
    for (const a of animalFoods) {
      items.push({
        id: `ins-${a.name}`,
        category: isDe ? "Futterinsekt" : "Feeder",
        title: a.name,
        snippet: a.notes,
        href: "#diet",
      })
    }
    items.push({
      id: "lim-greens",
      category: isDe ? "Nur selten" : "Sparingly",
      title: limitedGreens[lang][0],
      snippet: limitedGreens[lang][1].slice(0, 110) + "…",
      href: "#diet",
    })
    for (const g of plantWarningGroups) {
      for (const w of g.items) {
        items.push({
          id: `warn-${w.de[0]}`,
          category: isDe ? "Giftig / Meiden" : "Unsafe plant",
          title: w[lang][0],
          snippet: w[lang][1].slice(0, 110) + "…",
          href: "#diet",
        })
      }
    }
    for (const t of toxicFoods) {
      items.push({
        id: `tox-${t}`,
        category: isDe ? "Meiden" : "Avoid",
        title: t,
        snippet: isDe ? "Nicht verfüttern" : "Do not feed",
        href: "#diet",
      })
    }

    const { healthIssues } = getBiologyData(lang)
    for (const h of healthIssues) {
      items.push({
        id: `hlth-${h.name}`,
        category: isDe ? "Gesundheit" : "Health",
        title: h.name,
        snippet: h.signs,
        href: "#conditions?item=" + healthIssues.indexOf(h),
      })
    }

    return items.map(item => item.href === "#diet" && !item.id.startsWith("sec-")
      ? { ...item, href: "#diet?item=" + encodeURIComponent(item.title) } : item)
  }, [lang, isDe])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return index.slice(0, 12)
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(term) ||
          item.snippet.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term)
      )
      .sort((a, b) => Number(b.title.toLowerCase().startsWith(term)) - Number(a.title.toLowerCase().startsWith(term)))
  }, [index, query])

  if (!open) return null

  return (
    <dialog
      ref={dialog}
      onCancel={e => { e.preventDefault(); handleClose() }}
      onKeyDown={e => {
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "Enter") return
        const buttons = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>("li button"))
        if (!buttons.length) return
        const i = buttons.indexOf(document.activeElement as HTMLButtonElement)
        if (e.key === "Enter") {
          if (e.target === inputRef.current) { e.preventDefault(); buttons[0].click() }
          return
        }
        e.preventDefault()
        if (i === 0 && e.key === "ArrowUp") inputRef.current?.focus()
        else buttons[i < 0 && e.key === "ArrowUp" ? buttons.length - 1 : (i + (e.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length].focus()
      }}
      className="fixed inset-0 m-0 w-full max-w-none h-dvh max-h-none text-foreground z-[200] flex items-start justify-center bg-black/55 backdrop-blur-[2px] p-4 pt-[10vh]"
      role="dialog"
      aria-modal="true"
      aria-label={isDe ? "Globale Suche" : "Global search"}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose()
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl border border-border bg-surface shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-5 w-5 text-muted-foreground shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <input
            ref={inputRef}
            aria-label={isDe ? "Suchbegriff" : "Search query"}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isDe ? "Suche nach Themen, Morphen, Futter, Giftpflanzen, Krankheiten …" : "Search sections, morphs, foods, toxic plants, health …"}
            className="min-w-0 flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label={isDe ? "Suche schließen" : "Close search"}
            className="rounded-full p-1.5 text-muted-foreground hover:text-foreground hover:bg-surface-warm"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul className="max-h-[60vh] overflow-y-auto divide-y divide-border/60">
          {results.length === 0 ? (
            <li className="px-5 py-8 text-center text-body-sm text-muted-foreground">
              {isDe ? "Keine Treffer gefunden." : "No results found."}
            </li>
          ) : (
            results.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate(item.href)
                    handleClose()
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-surface-warm/80 transition-colors flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                        {item.category}
                      </span>
                      <span className="font-serif text-[1.05rem] text-foreground truncate">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-caption text-muted-foreground truncate mt-0.5">{item.snippet}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground bg-surface-warm/50">
          <span>{isDe ? "Esc zum Schließen" : "Esc to close"}</span>
          <span role="status">{results.length} {isDe ? "Ergebnisse" : "results"}</span>
        </div>
      </div>
    </dialog>
  )
}
