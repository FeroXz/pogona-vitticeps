import { useMemo, useState } from "react"
import { Search, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { getDietData, limitedGreens, plantWarningGroups } from "@/data/diet"
import { useLanguage } from "@/i18n/language-provider"

type Status = "safe" | "limit" | "unsafe" | "insect-staple" | "insect-treat"
type Filter = "all" | "safe" | "limit" | "unsafe" | "insects"

interface FoodEntry {
  id: string
  name: string
  status: Status
  group: string
  reason: string
}

export function FoodQuickCheck({ initial = "" }: { initial?: string }) {
  const { lang, isDe } = useLanguage()
  const [query, setQuery] = useState(initial)
  const [filter, setFilter] = useState<Filter>("all")

  const entries = useMemo<FoodEntry[]>(() => {
    const { plantFoods, animalFoods, toxicFoods } = getDietData(lang)
    const list: FoodEntry[] = []

    for (const item of plantFoods) {
      list.push({
        id: `plant-${item}`,
        name: item,
        status: "safe",
        group: isDe ? "Blattgrün & Pflanzen" : "Leafy greens & plants",
        reason: isDe ? "Als Teil einer abwechslungsreichen Pflanzenschale geeignet." : "Suitable as part of a varied plant bowl.",
      })
    }

    list.push({
      id: "limited-greens",
      name: limitedGreens[lang][0],
      status: "limit",
      group: isDe ? "Oxalatreiches Blattgrün" : "High-oxalate greens",
      reason: limitedGreens[lang][1],
    })

    for (const group of plantWarningGroups) {
      for (const item of group.items) {
        const [name, reason] = item[lang]
        list.push({
          id: `warn-${item.de[0]}`,
          name,
          status: "unsafe",
          group: group[lang],
          reason,
        })
      }
    }

    for (const item of toxicFoods) {
      list.push({
        id: `toxic-${item}`,
        name: item,
        status: "unsafe",
        group: isDe ? "Weitere ungeeignete Lebensmittel" : "Other foods to avoid",
        reason: isDe ? "Nicht verfüttern." : "Do not feed.",
      })
    }

    for (const item of animalFoods) {
      list.push({
        id: `animal-${item.name}`,
        name: item.name,
        status: item.staple ? "insect-staple" : "insect-treat",
        group: isDe ? "Futterinsekten" : "Feeder insects",
        reason: item.notes,
      })
    }

    return list
  }, [lang, isDe])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return entries.filter((entry) => {
      const matchesFilter =
        filter === "all" ||
        (filter === "insects" ? entry.status.startsWith("insect") : entry.status === filter)
      if (!matchesFilter) return false
      if (!term) return true
      return (
        entry.name.toLowerCase().includes(term) ||
        entry.group.toLowerCase().includes(term) ||
        entry.reason.toLowerCase().includes(term)
      )
    })
  }, [entries, filter, query])

  const filterButtons: { id: Filter; label: string }[] = [
    { id: "all", label: isDe ? "Alle" : "All" },
    { id: "safe", label: isDe ? "Geeignet" : "Suitable" },
    { id: "limit", label: isDe ? "Nur selten" : "Sparingly" },
    { id: "unsafe", label: isDe ? "Nicht verfüttern" : "Do not feed" },
    { id: "insects", label: isDe ? "Futterinsekten" : "Feeders" },
  ]

  const badgeFor = (status: Status) => {
    switch (status) {
      case "safe":
        return <Badge variant="spinifex">{isDe ? "Geeignet" : "Suitable"}</Badge>
      case "insect-staple":
        return <Badge variant="spinifex">{isDe ? "Grundfutter" : "Staple"}</Badge>
      case "limit":
        return <Badge variant="ochre">{isDe ? "Nur selten" : "Sparingly"}</Badge>
      case "insect-treat":
        return <Badge variant="ochre">{isDe ? "Leckerli" : "Treat"}</Badge>
      case "unsafe":
        return <Badge variant="terracotta">{isDe ? "Nicht verfüttern" : "Do not feed"}</Badge>
    }
  }

  return (
    <div id="food-check" className="border border-border rounded-2xl bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
        <div>
          <p className="folio-kicker mb-1">{isDe ? "Schnellcheck" : "Quick check"}</p>
          <h3 className="font-serif text-heading-lg text-foreground">
            {isDe ? "Futter- & Giftpflanzen-Suche" : "Food & toxic plant lookup"}
          </h3>
        </div>
        <span className="font-mono text-[11px] text-muted-foreground tabular" role="status">
          {filtered.length} / {entries.length} {isDe ? "Einträge" : "entries"}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" strokeWidth={1.75} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isDe ? "z. B. Löwenzahn, Avocado, Spinat, Dubia …" : "e.g. Dandelion, avocado, spinach, dubia …"}
            aria-label={isDe ? "Futter oder Pflanze suchen" : "Search food or plant"}
            className="w-full rounded-lg border border-foreground/25 bg-background pl-9 pr-9 py-2.5 text-base sm:text-body-sm text-foreground focus-visible:outline-accent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={isDe ? "Suche leeren" : "Clear search"}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div role="group" aria-label={isDe ? "Kategorie filtern" : "Filter category"} className="flex flex-wrap gap-2 mb-5">
        {filterButtons.map((btn) => (
          <button
            key={btn.id}
            type="button"
            aria-pressed={filter === btn.id}
            onClick={() => setFilter(btn.id)}
            className="rounded-full border border-foreground/25 px-3.5 py-1.5 text-body-sm hover:border-foreground aria-pressed:bg-foreground aria-pressed:text-background transition-colors"
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="max-h-[340px] overflow-y-auto divide-y divide-border/70 pr-1">
        {filtered.length === 0 ? (
          <p className="py-6 text-center text-body-sm text-muted-foreground">
            {isDe
              ? "Kein Treffer. Prüfe die Schreibweise oder nutze eine sichere Pflanzenbestimmung vor dem Verfüttern."
              : "No match. Check spelling or positively identify any plant before feeding."}
          </p>
        ) : (
          filtered.slice(0, 40).map((entry) => (
            <div key={entry.id} className="py-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-serif text-[1.05rem] text-foreground leading-snug">{entry.name}</p>
                <p className="text-caption text-muted-foreground mt-0.5 leading-snug">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] mr-2">{entry.group}</span>
                  {entry.reason}
                </p>
              </div>
              <div className="shrink-0">{badgeFor(entry.status)}</div>
            </div>
          ))
        )}
        {filtered.length > 40 && (
          <p className="py-3 text-center text-caption text-muted-foreground">
            {isDe
              ? `Zeige die ersten 40 von ${filtered.length} Treffern – Suche verfeinern.`
              : `Showing first 40 of ${filtered.length} matches – refine your search.`}
          </p>
        )}
      </div>
    </div>
  )
}
