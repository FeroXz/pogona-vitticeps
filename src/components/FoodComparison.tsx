"use client"

import { useLanguage } from "@/i18n/language-provider"
import { useState } from "react"

interface FoodComparisonItem {
  name: string
  role: string
  suitability: "staple" | "occasional" | "treat" | "avoid"
  notes: string
  warnings: string[]
}

interface FoodGroup {
  id: "plants" | "insects"
  labelDe: string
  labelEn: string
  items: FoodComparisonItem[]
}

const plantComparisons: Record<string, FoodComparisonItem> = {
  "Löwenzahn (Blatt & Blüte)": {
    name: "Löwenzahn (Blatt & Blüte)",
    role: "Grundfutter",
    suitability: "staple",
    notes: "Hoher Kalziumgehalt, gut verdaulich, ganzjährig geeignet.",
    warnings: [],
  },
  "Endivie / Frisée": {
    name: "Endivie / Frisée",
    role: "Grundfutter",
    suitability: "staple",
    notes: "Klassisches Blattgrün, geringer Oxalatgehalt, gut als Basis.",
    warnings: [],
  },
  "Chicorée / Radicchio": {
    name: "Chicorée / Radicchio",
    role: "Grundfutter / Beilage",
    suitability: "staple",
    notes: "Bitterstoffe fördern die Verdauung, sollte im Wechsel angeboten werden.",
    warnings: [],
  },
  "Rucola": {
    name: "Rucola",
    role: "Beilage",
    suitability: "occasional",
    notes: "Pikant, gehört nicht zur täglichen Basis.",
    warnings: ["Enthält Goitrogene – nicht täglich füttern."],
  },
  "Senfblätter": {
    name: "Senfblätter",
    role: "Beilage",
    suitability: "occasional",
    notes: "Würzig, nur gelegentlich aufgrund der Scharfstoffe.",
    warnings: ["Goitrogene können die Schilddrüse beeinflussen – nur gelegentlich."],
  },
  "Spinat, Mangold und Rote-Bete-Blätter": {
    name: "Spinat, Mangold und Rote-Bete-Blätter",
    role: "Selten",
    suitability: "occasional",
    notes: "Nur selten und in kleinen Mengen aufgrund der Oxalate.",
    warnings: ["Hoher Oxalatgehalt bindet Kalzium – nur selten anbieten."],
  },
  "Eisbergsalat (nährstoffarm, kein Grundfutter)": {
    name: "Eisbergsalat (nährstoffarm, kein Grundfutter)",
    role: "Nicht geeignet",
    suitability: "avoid",
    notes: "Überwiegend Wasser, kaum Nährstoffe, kann Durchfall verursachen.",
    warnings: ["Nährstoffarm, kein Grundfutter, kann Durchfall verursachen."],
  },
  "Avocado": {
    name: "Avocado",
    role: "Giftig",
    suitability: "avoid",
    notes: "Auch das Fruchtfleisch ist ungeeignet.",
    warnings: ["Giftig für Bartagamen – niemals füttern."],
  },
}

const insectComparisons: Record<string, FoodComparisonItem> = {
  "Argentinische Waldschabe (Dubia)": {
    name: "Argentinische Waldschabe (Dubia)",
    role: "Grundfutter",
    suitability: "staple",
    notes: "Ideales Grundfutter, leicht anzufüttern, gutes Ca:P-Verhältnis.",
    warnings: [],
  },
  "Grillen / Heimchen": {
    name: "Grillen / Heimchen",
    role: "Grundfutter",
    suitability: "staple",
    notes: "24 h vor Fütterung gut anfüttern (Gut-Loading).",
    warnings: [],
  },
  "Schwarze Soldatenfliegenlarven": {
    name: "Schwarze Soldatenfliegenlarven",
    role: "Grundfutter",
    suitability: "staple",
    notes: "Exzellentes Ca:P-Verhältnis, ohne Bestäubung.",
    warnings: [],
  },
  "Seidenraupen": {
    name: "Seidenraupen",
    role: "Grundfutter / Leckerli",
    suitability: "staple",
    notes: "Weicher Körper, hoher Feuchtigkeitsgehalt.",
    warnings: [],
  },
  "Zophobas (Schwarzkäferlarven)": {
    name: "Zophobas (Schwarzkäferlarven)",
    role: "Leckerli",
    suitability: "treat",
    notes: "Stark begrenzen – fettreich, hartes Chitin.",
    warnings: ["Hoher Fettgehalt, hartes Chitin – nur gelegentlich."],
  },
  "Mehlwürmer": {
    name: "Mehlwürmer",
    role: "Nicht für Jungtiere",
    suitability: "treat",
    notes: "Für Jungtiere meiden – Verstopfungsrisiko.",
    warnings: ["Hartes Chitin, Verstopfungsrisiko bei Jungtieren."],
  },
  "Wachsmaden": {
    name: "Wachsmaden",
    role: "Seltenes Leckerli",
    suitability: "treat",
    notes: "Seltenes Leckerli – sehr hoher Fettgehalt.",
    warnings: ["Sehr hoher Fettgehalt – nur gelegentlich."],
  },
}

export function FoodComparison() {
  const { isDe } = useLanguage()

  const groups: FoodGroup[] = [
    {
      id: "plants",
      labelDe: "Pflanzenfutter",
      labelEn: "Plant foods",
      items: Object.values(plantComparisons),
    },
    {
      id: "insects",
      labelDe: "Futterinsekten",
      labelEn: "Feeder insects",
      items: Object.values(insectComparisons),
    },
  ]

  const [groupId, setGroupId] = useState<"plants" | "insects">("plants")
  const [foodA, setFoodA] = useState<string | undefined>()
  const [foodB, setFoodB] = useState<string | undefined>()

  const group = groups.find(g => g.id === groupId)
  const items = group?.items ?? []
  const itemA = foodA ? items.find(i => i.name === foodA) : undefined
  const itemB = foodB ? items.find(i => i.name === foodB) : undefined

  const suitabilityLabel = (s: FoodComparisonItem["suitability"]): string => {
    const labels: Record<FoodComparisonItem["suitability"], string> = {
      staple: isDe ? "Grundfutter" : "Staple",
      occasional: isDe ? "Gelegentlich" : "Occasional",
      treat: isDe ? "Leckerli" : "Treat",
      avoid: isDe ? "Vermeiden" : "Avoid",
    }
    return labels[s]
  }

  const suitabilityColor = (s: FoodComparisonItem["suitability"]) => {
    switch (s) {
      case "staple": return "text-forest"
      case "occasional": return "text-ochre"
      case "treat": return "text-ochre"
      case "avoid": return "text-accent"
    }
  }

  return (
    <section className="editorial-container py-8 space-y-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
        <h3 className="font-serif text-heading-lg text-foreground">
          {isDe ? "Zwei Futtermittel vergleichen" : "Compare two foods"}
        </h3>
        <p className="font-mono text-[11px] text-muted-foreground tabular">
          {isDe ? "Eignung und Warnhinweise gegenüberstellen" : "Compare suitability and warnings"}
        </p>
      </div>
      <p className="text-body text-muted-foreground leading-relaxed max-w-[70ch]">
        {isDe
          ? "Wähle eine Futterkategorie und zwei Futtermittel aus. Die Gegenüberstellung zeigt Eignung, Rolle im Speiseplan und Warnhinweise wie Oxalate, Fett oder Chitin."
          : "Choose a food category and two foods. The comparison shows suitability, role in the diet and warnings such as oxalates, fat or chitin."}
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <label className="font-serif text-heading-sm text-foreground block">
            {isDe ? "Kategorie" : "Category"}
          </label>
          <div role="group" aria-label={isDe ? "Futterkategorie wählen" : "Choose food category"}
            className="flex flex-wrap gap-2">
            {groups.map(g => (
              <button
                key={g.id}
                type="button"
                aria-pressed={groupId === g.id}
                onClick={() => { setGroupId(g.id); setFoodA(undefined); setFoodB(undefined) }}
                className={`rounded-full border px-3 py-1.5 text-body-sm transition-colors ${groupId === g.id
                  ? "border-foreground bg-foreground text-background" : "border-foreground/25 text-muted-foreground hover:border-foreground"}`}>
                {isDe ? g.labelDe : g.labelEn}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="font-serif text-heading-sm text-foreground block">
            {isDe ? "Futtermittel A" : "Food A"}
          </label>
          <select value={foodA ?? ""} onChange={e => setFoodA(e.target.value || undefined)}
            className="w-full rounded-lg border border-foreground/25 bg-surface px-3 py-2 text-body-sm">
            <option value="" disabled>{isDe ? "Futtermittel A wählen" : "Choose food A"}</option>
            {items.map(item => (
              <option key={item.name} value={item.name}>{item.name}</option>
            ))}
          </select>
        </div>

        <div className="space-y-3">
          <label className="font-serif text-heading-sm text-foreground block">
            {isDe ? "Futtermittel B" : "Food B"}
          </label>
          <select value={foodB ?? ""} onChange={e => setFoodB(e.target.value || undefined)}
            className="w-full rounded-lg border border-foreground/25 bg-surface px-3 py-2 text-body-sm">
            <option value="" disabled>{isDe ? "Futtermittel B wählen" : "Choose food B"}</option>
            {items.map(item => (
              <option key={item.name} value={item.name}>{item.name}</option>
            ))}
          </select>
        </div>
      </div>

      {itemA && itemB && (
        <div className="mt-8 border border-border rounded-xl bg-surface p-5 sm:p-6">
          <div className="flex flex-wrap justify-between items-baseline gap-4 mb-5 border-b border-border/60 pb-3">
            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">{isDe ? "Futtermittel A" : "Food A"}</p>
              <h4 className="font-serif text-heading-lg text-foreground">{itemA.name}</h4>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-meta font-mono text-[11px] uppercase tracking-[0.1em]">
              <span>↔</span>
              <span className="text-muted-foreground">{isDe ? "gegenüberstellen" : "compare"}</span>
            </div>
            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">{isDe ? "Futtermittel B" : "Food B"}</p>
              <h4 className="font-serif text-heading-lg text-foreground">{itemB.name}</h4>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 rounded-lg border border-border/60 bg-surface-warm/40">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-1">{isDe ? "Rolle" : "Role"}</p>
                <p className="font-serif text-heading-sm text-foreground">{itemA.role}</p>
              </div>
              <div className="p-4 rounded-lg border border-border/60 bg-surface-warm/40">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-1">{isDe ? "Eignung" : "Suitability"}</p>
                <p className={`font-mono text-data-sm font-medium tabular ${suitabilityColor(itemA.suitability)}`}>
                  {suitabilityLabel(itemA.suitability)}
                </p>
              </div>
              <div className="p-4 rounded-lg border border-border/60 bg-surface-warm/40">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-1">{isDe ? "Hinweise" : "Notes"}</p>
                <p className="text-body-sm text-foreground/90 leading-relaxed">{itemA.notes}</p>
              </div>
              {itemA.warnings.length > 0 && (
                <div className="p-4 rounded-lg border border-accent/40 bg-accent/5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent mb-1">{isDe ? "Warnhinweise" : "Warnings"}</p>
                  <ul className="list-disc list-inside text-body-sm text-accent/90 space-y-1">
                    {itemA.warnings.map((w, i) => <li key={i}>{w}</li>)}
                  </ul>
                </div>
              )}
            </div>
            <div className="space-y-4">
              <div className="p-4 rounded-lg border border-border/60 bg-surface-warm/40">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-1">{isDe ? "Rolle" : "Role"}</p>
                <p className="font-serif text-heading-sm text-foreground">{itemB.role}</p>
              </div>
              <div className="p-4 rounded-lg border border-border/60 bg-surface-warm/40">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-1">{isDe ? "Eignung" : "Suitability"}</p>
                <p className={`font-mono text-data-sm font-medium tabular ${suitabilityColor(itemB.suitability)}`}>
                  {suitabilityLabel(itemB.suitability)}
                </p>
              </div>
              <div className="p-4 rounded-lg border border-border/60 bg-surface-warm/40">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-1">{isDe ? "Hinweise" : "Notes"}</p>
                <p className="text-body-sm text-foreground/90 leading-relaxed">{itemB.notes}</p>
              </div>
              {itemB.warnings.length > 0 && (
                <div className="p-4 rounded-lg border border-accent/40 bg-accent/5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent mb-1">{isDe ? "Warnhinweise" : "Warnings"}</p>
                  <ul className="list-disc list-inside text-body-sm text-accent/90 space-y-1">
                    {itemB.warnings.map((w, i) => <li key={i}>{w}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-border/60">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-2">
              {isDe ? "Empfehlung" : "Recommendation"}
            </p>
            <p className="text-body-sm text-foreground leading-relaxed max-w-[64ch]">
              {isDe
                ? `${itemA.name} und ${itemB.name} lassen sich im Speiseplan kombinieren, wenn beide als Grundfutter oder gelegentliche Beilage geeignet sind. Achte auf Abwechslung und beobachte, wie dein Tier die einzelnen Blätter oder Insekten annimmt.`
                : `${itemA.name} and ${itemB.name} can be combined in the diet if both are suitable as staples or occasional items. Aim for variety and observe how your dragon accepts each food.`}
            </p>
          </div>
        </div>
      )}

      {!itemA || !itemB ? (
        <p className="mt-6 text-caption text-muted-foreground text-center max-w-[60ch] mx-auto leading-relaxed">
          {isDe
            ? "Wähle zwei Futtermittel aus derselben Kategorie, um sie direkt gegenüberzustellen."
            : "Choose two foods from the same category to compare them directly."}
        </p>
      ) : null}
    </section>
  )
}
