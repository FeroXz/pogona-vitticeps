import { useState } from "react"
import { profiles, groups, type Profile } from "@/data/morphs"
import { useLanguage } from "@/i18n/language-provider"

function find(name?: string) {
  return name ? profiles.find(p => p.name === name) ?? null : null
}

export function MorphTraitsTable() {
  const { isDe, lang } = useLanguage()
  const [first, setFirst] = useState("")
  const [second, setSecond] = useState("")
  const k = lang === "de" ? 0 : 1

  const a = find(first)
  const b = find(second)
  const rowLabels = isDe ? ["Gruppe", "Modell", "Aussehen", "Genetik", "Beispiel"] : ["Group", "Model", "Look", "Genetics", "Example"]
  const traitKeys = ["group", "model", "look", "genetics", "example"] as const

  const cell = (p: Profile | null, key: (typeof traitKeys)[number]) => {
    if (!p) return "—"
    return key === "group" ? groups[p.group][k] : p[key][k]
  }

  return (
    <section id="morph-traits" className="scroll-mt-24 mt-2">
      <p className="folio-kicker mb-3">
        {isDe ? "Vergleich zweier Morphen" : "Comparison of two morphs"}
      </p>
      <h3 className="font-serif text-display-sm mb-6">
        {isDe ? "Merkmals-Tabelle" : "Traits table"}
      </h3>
      <div className="flex gap-4 flex-wrap">
        <select value={first} onChange={e => setFirst(e.target.value)} aria-label={isDe ? "Morph A wählen" : "Choose morph A"} className="min-w-[200px] rounded-lg border border-foreground/25 bg-surface px-2 py-2 text-base sm:text-body-sm">
          <option value="">{isDe ? "Morph A wählen" : "Morph A"}</option>
          {profiles.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
        </select>
        <select value={second} onChange={e => setSecond(e.target.value)} aria-label={isDe ? "Morph B wählen" : "Choose morph B"} className="min-w-[200px] rounded-lg border border-foreground/25 bg-surface px-2 py-2 text-base sm:text-body-sm">
          <option value="">{isDe ? "Morph B wählen" : "Morph B"}</option>
          {profiles.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
        </select>
      </div>
      {!a && !b ? (
        <p className="mt-6 text-body text-muted-foreground">
          {isDe
            ? "Wähle zwei Morphen, um ihre Merkmale gegenüberzustellen."
            : "Choose two morphs to compare their traits."}
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="mobile-rows w-full min-w-[520px] table-fixed text-left [overflow-wrap:anywhere]">
            <caption className="sr-only">
              {isDe ? "Vergleich der Merkmale von zwei ausgewählten Morphen" : "Comparison of traits of two selected morphs"}
            </caption>
            <thead>
              <tr>
                <th className="w-1/5 min-w-[120px] p-4 border-b border-border bg-surface-warm font-serif text-heading-md">{isDe ? "Merkmal" : "Trait"}</th>
                <th className="w-2/5 min-w-[160px] p-4 border-b border-border bg-surface-warm font-serif text-heading-md">{a ? a.name : "—"}</th>
                <th className="w-2/5 min-w-[160px] p-4 border-b border-border bg-surface-warm font-serif text-heading-md">{b ? b.name : "—"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {rowLabels.map((label, i) => (
                <tr key={label}>
                  <th scope="row" className="p-4 font-serif text-heading-md align-top">{label}</th>
                  <td data-label={a?.name ?? "A"} className="p-4 text-body-sm align-top">{cell(a, traitKeys[i])}</td>
                  <td data-label={b?.name ?? "B"} className="p-4 text-body-sm align-top">{cell(b, traitKeys[i])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
