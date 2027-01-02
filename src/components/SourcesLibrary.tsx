import { useMemo, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { sources } from "@/data/sources"
import { references as morphRefs } from "@/data/morphs"
import { useLanguage } from "@/i18n/language-provider"

type Category = "all" | "research" | "care" | "plants" | "morphs" | "legal"

interface SourceItem {
  id: string
  label: string
  url: string
  category: Exclude<Category, "all">
}

const categoryMap: Partial<Record<keyof typeof sources, Exclude<Category, "all">>> = {
  handling: "research",
  boldness: "research",
  activity: "research",
  regions: "research",
  embryo: "research",
  capture: "research",
  sight: "research",
  cognition: "research",
  choice: "research",
  enrichment: "research",
  tracking: "research",
  wildDiet: "research",
  learning: "research",
  sleep: "research",
  teeth: "research",
  genetics: "research",
  colour: "research",
  nutritionReview: "research",
  uvbD3: "research",
  feederNutrients2002: "research",
  feederNutrients2013: "research",
  feederNutrients2015: "research",
  enclosureDesign: "research",
  incubationCognition: "research",
  sexDevelopment: "research",
  wildPlants: "plants",
  indoorPlants: "plants",
  lookalikes: "plants",
  avoid: "plants",
  onions: "plants",
  greens: "plants",
  law: "legal",
  welfare: "legal",
  rspca: "care",
  emergency: "care",
  problems: "care",
  intake: "care",
  quarantine: "care",
  museum: "care",
  food: "care",
  housing: "care",
  vet: "care",
  rest: "care",
  hygiene: "care",
}

export function SourcesLibrary() {
  const { isDe } = useLanguage()
  const [filter, setFilter] = useState<Category>("all")

  const allSources = useMemo<SourceItem[]>(() => {
    const seen = new Set<string>()
    const list: SourceItem[] = []

    for (const [key, [label, url]] of Object.entries(sources)) {
      if (seen.has(url)) continue
      seen.add(url)
      list.push({
        id: `src-${key}`,
        label,
        url,
        category: categoryMap[key as keyof typeof sources] ?? "care",
      })
    }

    for (const [key, [label, url]] of Object.entries(morphRefs)) {
      if (seen.has(url)) continue
      seen.add(url)
      list.push({
        id: `morph-${key}`,
        label,
        url,
        category: "morphs",
      })
    }

    return list.sort((a, b) => a.label.localeCompare(b.label))
  }, [])

  const visible = filter === "all" ? allSources : allSources.filter((s) => s.category === filter)

  const categories: { id: Category; label: string }[] = [
    { id: "all", label: isDe ? "Alle" : "All" },
    { id: "research", label: isDe ? "Studien" : "Research" },
    { id: "care", label: isDe ? "Haltung & Medizin" : "Care & vet" },
    { id: "plants", label: isDe ? "Pflanzen & Futter" : "Plants & diet" },
    { id: "morphs", label: isDe ? "Genetik & Morphen" : "Genetics & morphs" },
    { id: "legal", label: isDe ? "Recht & Tierschutz" : "Legal & welfare" },
  ]

  const catLabel = (cat: Exclude<Category, "all">) =>
    categories.find((c) => c.id === cat)?.label ?? cat

  return (
    <section id="sources" className="editorial-section scroll-mt-16 bg-surface-warm/60">
      <div className="editorial-container">
        <header className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-8">
          <div className="lg:col-span-7">
            <p className="folio-kicker mb-3">{isDe ? "Quellen & Nachweise" : "References"}</p>
            <h2 className="font-serif text-display-md text-foreground font-normal">
              {isDe ? "Quellenbibliothek" : "Sources Library"}
            </h2>
          </div>
          <p className="lg:col-span-5 text-body text-muted-foreground max-w-[46ch]">
            {isDe
              ? "Alle verlinkten Studien, Fachstellen, Giftpflanzen-Übersichten und Rechtstexte gebündelt an einem Ort."
              : "All cited studies, veterinary guides, toxic plant references and legal texts gathered in one place."}
          </p>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div role="group" aria-label={isDe ? "Quellen filtern" : "Filter sources"} className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
                className="rounded-full border border-foreground/25 px-3.5 py-1.5 text-body-sm hover:border-foreground aria-pressed:bg-foreground aria-pressed:text-background transition-colors"
              >
                {c.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] text-muted-foreground tabular" role="status">
            {visible.length} / {allSources.length}
          </span>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 border-t border-border pt-4">
          {visible.map((s) => (
            <li key={s.id} className="border-b border-border/60 pb-3 flex flex-col justify-between gap-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                {catLabel(s.category)}
              </span>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-baseline gap-1 text-body-sm text-foreground hover:text-accent transition-colors leading-snug"
              >
                <span className="underline underline-offset-4 decoration-border hover:decoration-accent">{s.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
