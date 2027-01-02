import { linkTo } from "@/lib/paths"
import { MorphComparison } from "./MorphComparison"
import { MorphTraitsTable } from "./MorphTraitsTable"
import { FavoriteButton } from "./FavoriteButton"
import { useState } from "react"
import { useLanguage } from "@/i18n/language-provider"
import { basics, groups, profiles, references, type Profile } from "@/data/morphs"

const field = "w-full min-w-0 rounded-lg border border-foreground/25 bg-surface px-3 py-2.5 text-base text-foreground"
const pairNames = ["HH", "Hh", "hh"] as const

function PunnettSquare() {
  const { isDe: de, lang } = useLanguage()
  const [parents, setParents] = useState<[number, number]>([1, 1])
  const names = de ? ["Frei", "Het Hypo", "Hypo"] : ["Clear", "Het Hypo", "Hypo"]
  const a = [...pairNames[parents[0]]], b = [...pairNames[parents[1]]]
  const grid = a.map(x => b.map(y => Number(x === "h") + Number(y === "h")))
  const counts = names.map((_, i) => grid.flat().filter(n => n === i).length)
  const nonVisual = counts[0] + counts[1]
  const format = new Intl.NumberFormat(lang, { style: "percent", maximumFractionDigits: 2 }).format
  return (
    <section id="inheritance" className="scroll-mt-24 mt-14 pt-9 border-t border-foreground/25">
      <p className="folio-kicker mb-3">{de ? "Vererbung ausprobieren" : "Explore inheritance"}</p>
      <h3 className="font-serif text-display-sm mb-6">{de ? "Wie wird Hypo vererbt?" : "How is Hypo inherited?"}</h3>
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-14">
        <div className="min-w-0">
          <div className="grid grid-cols-2 gap-3">
            {parents.map((value, i) => (
              <label key={i} className="min-w-0 text-body-sm">
                {de ? ["Männchen · Zeilen", "Weibchen · Spalten"][i] : ["Male · rows", "Female · columns"][i]}
                <select className={field + " mt-2"} value={value}
                  onChange={event => {
                    const next: [number, number] = [...parents]
                    next[i] = Number(event.target.value)
                    setParents(next)
                  }}>
                  {names.map((name, j) => <option value={j} key={j}>{pairNames[j]} · {name}</option>)}
                </select>
              </label>
            ))}
          </div>
          <table className="w-full table-fixed text-center mt-5 border-separate border-spacing-1">
            <caption className="sr-only">{de ? "Kreuzungsschema für Hypo" : "Hypo Punnett square"}</caption>
            <thead><tr>
              <td className="w-10">×</td>
              {b.map((y, j) => <th scope="col" key={j} className="font-mono py-2">{y}</th>)}
            </tr></thead>
            <tbody>{a.map((x, i) => <tr key={i}>
              <th scope="row" className="font-mono">{x}</th>
              {grid[i].map((n, j) => (
                <td key={j} className={"rounded-lg p-3 " + ["bg-surface-card", "bg-forest/10 text-forest", "bg-accent text-accent-foreground"][n]}>
                  <strong className="font-serif text-2xl">{pairNames[n]}</strong>
                  <span className="block text-body-sm">{names[n]}</span>
                </td>
              ))}
            </tr>)}</tbody>
          </table>
          <div aria-live="polite" className="mt-4">
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-body-sm">
              {names.map((name, i) => <span key={i}>{name} <strong>{format(counts[i] / 4)}</strong></span>)}
            </div>
            <p className="mt-4 text-body-sm leading-relaxed border-l-2 border-accent pl-4">
              {nonVisual === 0
                ? (de ? "Alle vier Felder zeigen Hypo. Es gibt keine Gruppe ohne sichtbares Hypo." : "All four cells show Hypo. There is no non-visual group.")
                : de ? `In ${nonVisual} von 4 Feldern ist Hypo unsichtbar. Davon entfallen ${counts[1]} auf Hh. Die Trägerchance in dieser Gruppe beträgt ${format(counts[1] / nonVisual)}.`
                  : `Of the ${nonVisual} cells without visual Hypo, ${counts[1]} show Hh. The carrier chance in this group is ${format(counts[1] / nonVisual)}.`}
            </p>
          </div>
        </div>
        <div className="space-y-5 text-body leading-relaxed">
          <p>{de ? "Jedes Jungtier erhält an diesem Genort eine Variante von jedem Elternteil. H steht hier für die Ausgangsform und h für Hypo. Die vier Felder zeigen gleich wahrscheinliche Möglichkeiten für ein einziges Jungtier. Vier Eier können also auch viermal dasselbe Ergebnis liefern."
            : "At this locus each offspring inherits one allele from each parent. H represents the reference allele and h represents Hypo. The four cells show equally likely possibilities for a single offspring. Four eggs could therefore all give the same result."}</p>
          <h4 className="font-serif text-heading-lg">{de ? "Warum steht dort 66⅔ % poss. het?" : "Why does a label say 66⅔% poss. het?"}</h4>
          <p>{de ? "Bei Hh × Hh sind zwei von vier Feldern Träger. Sobald ein Jungtier sicher als nicht sichtbar Hypo erkannt wurde, fällt das Feld hh weg. Von den drei übrigen Feldern sind zwei Hh. Für dieses Jungtier gilt damit eine Trägerchance von zwei Dritteln."
            : "In Hh × Hh, two of four cells are carriers. Once an offspring is reliably identified as non-visual for Hypo, the hh cell is excluded. Two of the three remaining cells are Hh, giving that individual a two-thirds chance of being a carrier."}</p>
          <p>{de ? "Ändere ein Elternteil von Hh auf HH. Jetzt ist kein Jungtier sichtbar Hypo und die Hälfte der Felder zeigt Hh. Das erklärt die Angabe 50 % poss. het. Beide Prozentangaben beschreiben die Unsicherheit über den Genotyp eines Tieres."
            : "Change the cross to Hh × HH. No offspring show Hypo and half the cells are Hh. That explains 50% poss. het. Both percentages describe uncertainty about an individual’s genotype."}</p>
          <button type="button" className="btn btn-outline" onClick={() => setParents([1, 1])}>{de ? "Zurück zu Hh × Hh" : "Reset to Hh × Hh"}</button>
        </div>
      </div>
    </section>
  )
}

export function MorphGuide({ guide, chapter }: { chapter: string, guide: { name: string, key: string } }) {
  const { isDe: de, lang } = useLanguage()
  const k = de ? 0 : 1
  return (
    <section id="morphs" className="editorial-section scroll-mt-16" aria-labelledby={chapter === "morphs" ? "guide-title" : undefined}>
      <div className="editorial-container">
        {chapter === "morphs" && <>
        <p className="folio-kicker mb-3">{de ? "02c · Genetik verstehen" : "02c · Understanding genetics"}</p>
        <h2 id="guide-title" className="font-serif text-display-md">{de ? "Morphenlexikon" : "Morph guide"}</h2>
        <p className="mt-4 max-w-[72ch] text-body text-muted-foreground">
          {de ? "Vergleiche Beschuppung, Pigmentierung und Zeichnung. Die Profile unterscheiden wissenschaftliche Befunde, Züchtermodelle und Handelsnamen. Eine sichere Genotypbestimmung allein anhand von Fotos ist oft unmöglich."
            : "Compare scalation, pigmentation and pattern. The profiles distinguish research findings, breeder models and trade names. Photos alone often cannot establish an animal’s genotype."}
        </p>
        <div className="mt-6 flex flex-wrap gap-5 text-body-sm underline underline-offset-4">
          <a href={linkTo("#inheritance", lang)}>{de ? "Zum interaktiven Kreuzungsschema" : "Explore the Punnett square"}</a>
          <a href={linkTo("#genetics", lang)}>{de ? "Zum Genetik-Rechner" : "Go to calculator"}</a>
        </div>
        <ProfileBrowser key={guide.key} initial={guide.name} />
        </>}
        {chapter === "morph-traits" && <MorphTraitsTable />}
        {chapter === "inheritance" && <><PunnettSquare />

        <h3 className="font-serif text-display-sm mt-14 mb-6">{de ? "Grundbegriffe der Genetik" : "Genetics essentials"}</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-9 gap-y-7">
          {basics.map(item => <article key={item[0]} className="border-t border-border pt-4">
            <h4 className="font-serif text-heading-lg mb-2">{item[k]}</h4>
            <p className="text-body-sm leading-relaxed text-muted-foreground">{item[k + 2]}</p>
          </article>)}
        </div>
        <div className="mt-6 flex flex-wrap gap-4 text-body-sm underline underline-offset-4">
          <a href="https://www.genome.gov/genetics-glossary/homozygous">NHGRI · Homozygous</a>
          <a href="https://www.genome.gov/genetics-glossary/Polygenic-Trait">NHGRI · Polygenic Trait</a>
          <a href={references.colour[1]}>{references.colour[0]}</a>
        </div>
        </>}
      </div>
    </section>
  )
}

function ProfileBrowser({ initial }: { initial: string }) {
  const { isDe: de } = useLanguage()
  const k = de ? 0 : 1
  const [query, setQuery] = useState("")
  const [group, setGroup] = useState<Profile["group"] | "all">("all")
  const [name, setName] = useState(initial)
  const term = query.trim().toLowerCase()
  const rank = (p: Profile) => p.name.toLowerCase() === term ? 2 : Number(p.name.toLowerCase().includes(term))
  const matches = profiles.filter(p => (group === "all" || p.group === group) &&
    [p.name, p.look[k], p.genetics[k], p.model[k], p.example[k]].join(" ").toLowerCase().includes(term))
    .sort((a, b) => rank(b) - rank(a))
  const selected = matches.find(p => p.name === name) ?? matches[0]
  return (
    <div className="mt-8 grid lg:grid-cols-[320px_1fr] gap-6 lg:gap-10 items-start">
      <div className="min-w-0 space-y-3">
        <input type="search" className={field} value={query} onChange={e => { setQuery(e.target.value); setName("") }}
          placeholder={de ? "Name oder Merkmal suchen" : "Search name or trait"} aria-label={de ? "Morphen suchen" : "Search morphs"} />
        <select className={field} value={group} aria-label={de ? "Kategorie" : "Category"}
          onChange={e => setGroup(e.target.value as typeof group)}>
          <option value="all">{de ? "Alle Kategorien" : "All categories"}</option>
          {Object.entries(groups).map(([id, label]) => <option value={id} key={id}>{label[k]}</option>)}
        </select>
        <p className="folio-kicker" role="status">{matches.length} / {profiles.length} {de ? "Einträge" : "entries"}</p>
        {selected && <select size={8} aria-label={de ? "Profil auswählen" : "Choose profile"} className={field + " hidden lg:block"}
          value={selected.name} onChange={e => setName(e.target.value)}>
          {matches.map(p => <option className="py-1" key={p.name}>{p.name}</option>)}
        </select>}
        {selected && <select aria-label={de ? "Profil auswählen" : "Choose profile"} className={field + " lg:hidden"}
          value={selected.name} onChange={e => setName(e.target.value)}>
          {matches.map(p => <option key={p.name}>{p.name}</option>)}
        </select>}
        {(query || group !== "all") && <button className="text-body-sm underline" onClick={() => {setGroup("all"); setQuery("")}}>
          {de ? "Filter löschen" : "Clear filters"}
        </button>}
      </div>
      {selected ? <article className="min-w-0 bg-surface-warm p-5 sm:p-8 rounded-3xl border border-border" data-morph={selected.name}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <div>
            <p className="folio-kicker">{groups[selected.group][k]} · {selected.model[k]}</p>
            <h3 className="font-serif text-display-sm mt-4 mb-3 break-words">{selected.name}</h3>
          </div>
          <FavoriteButton kind="morph" key={selected.name} label={selected.name} className="ml-2" />
        </div>
        <MorphComparison name={selected.name} />
        <p className="text-body leading-relaxed">{selected.look[k]}</p>
        <h4 className="font-serif text-heading-lg mt-5 mb-1">{de ? "Genetische Einordnung" : "Genetic interpretation"}</h4>
        <p className="text-body leading-relaxed">{selected.genetics[k]}</p>
        <div className="mt-6 pl-4 border-l-2 border-accent text-body-sm leading-relaxed">{selected.example[k]}</div>
        <div className="mt-6 pt-4 border-t border-foreground/15 flex flex-wrap gap-3 text-body-sm text-muted-foreground">
          <span>{de ? "Hintergrund" : "Further reading"}</span>
          {selected.refs.map(r => <a className="underline underline-offset-4" key={r} href={references[r][1]}>{references[r][0]}</a>)}
        </div>
      </article> : <p>{de ? "Kein passender Eintrag. Versuche einen kürzeren Namen oder wähle alle Kategorien." : "No match. Try a shorter name or choose all categories."}</p>}
    </div>
  )
}
