import { useState } from "react"
import { profiles, type Profile } from "@/data/morphs"
import { useLanguage } from "@/i18n/language-provider"

function find(name?: string) {
  return name ? profiles.find(p => p.name === name) ?? null : null
}

function traitRow(label: string, a: Profile | null, b: Profile | null, pick: (p: Profile) => string) {
  return (
    <tr>
      <th className="p-4 font-serif text-heading-md">{label}</th>
      <td className="p-4 text-body-sm">{a ? pick(a) : "—"}</td>
      <td className="p-4 text-body-sm">{b ? pick(b) : "—"}</td>
    </tr>
  )
}

export function MorphTraitsTable() {
  const { isDe, lang } = useLanguage()
  const [first, setFirst] = useState("")
  const [second, setSecond] = useState("")

  const a = find(first)
  const b = find(second)
  const pick = (p: Profile, key: "model" | "look" | "genetics" | "example") =>
    p[key][lang === "de" ? 0 : 1]

  return (
    <section id="morph-traits" className="scroll-mt-24 mt-14 pt-9 border-t border-foreground/25">
      <p className="folio-kicker mb-3">
        {isDe ? "Vergleich zweier Morphen" : "Comparison of two morphs"}
      </p>
      <h3 className="font-serif text-display-sm mb-6">
        {isDe ? "Merkmats-Tabelle" : "Traits table"}
      </h3>
      <div className="flex gap-4 flex-wrap">
        <select value={first} onChange={e => setFirst(e.target.value)} className="min-w-[200px] rounded-lg border border-foreground/25 bg-surface px-2 py-2 text-base sm:text-body-sm">
          <option value="">{isDe ? "Morph A wählen" : "Morph A"}</option>
          {profiles.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
        </select>
        <select value={second} onChange={e => setSecond(e.target.value)} className="min-w-[200px] rounded-lg border border-foreground/25 bg-surface px-2 py-2 text-base sm:text-body-sm">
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
          <table className="w-full table-fixed text-left">
            <caption className="sr-only">
              {isDe ? "Vergleich der Merkmale von zwei ausgewählten Morphen" : "Comparison of traits of two selected morphs"}
            </caption>
            <thead>
              <tr>
                <th className="w-1/4 min-w-[140px] p-4 border-b border-border bg-surface-warm font-serif text-heading-md">Merkmal / Trait</th>
                <th className="w-1/4 min-w-[140px] p-4 border-b border-border bg-surface-warm font-serif text-heading-md">{a ? a.name : "—"}</th>
                <th className="w-1/4 min-w-[140px] p-4 border-b border-border bg-surface-warm font-serif text-heading-md">{b ? b.name : "—"}</th>
              </tr>
            </thead>
            <tbody>
              {traitRow("Gruppe", a, b, () => (a || b) ? (a ?? b)!.group : "—")}
              {traitRow("Modell", a, b, (p) => pick(p, "model"))}
              {traitRow("Aussehen", a, b, (p) => pick(p, "look"))}
              {traitRow("Genetik", a, b, (p) => pick(p, "genetics"))}
              {traitRow("Beispiel", a, b, (p) => pick(p, "example"))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
