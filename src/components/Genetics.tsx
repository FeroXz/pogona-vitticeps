import { linkTo } from "@/lib/paths"
import { printSection } from "@/lib/print"
import { useMemo, useState } from "react"
import { ArrowLeftRight, RotateCcw, TriangleAlert, X } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"
import { calculate, carrierIfUnaffected, combine, describe, lines, loci, type Locus, type Parent, type Pair, type State } from "@/data/genetics"

const examples: { label: string; pair: Pair }[] = [
  { label: "Het Hypo × Het Hypo", pair: [{ hypo: "one" }, { hypo: "one" }] },
  { label: "Hypo Trans × Double Het", pair: [{ hypo: "two", trans: "two" }, { hypo: "one", trans: "one" }] },
  { label: "Wero × Zero", pair: [{ zero: "two", wit: "two" }, { zero: "two" }] },
  { label: "Dunner × Leatherback", pair: [{ dunner: "one" }, { leather: "one" }] },
]

const shortcuts: Record<string, Parent> = {
  "Hypo Trans": { hypo: "two", trans: "two" },
  "Wero": { zero: "two", wit: "two" },
  "Microscale": { leather: "one", rec: "two" },
  "Silkback": { leather: "two" },
}

const inputClass = "block w-full min-w-0 rounded-lg border border-foreground/25 bg-surface text-foreground px-2 py-2.5 text-base sm:text-body-sm"
const chip = "rounded-full px-3 py-2 border border-foreground/25 hover:border-foreground text-body-sm aria-pressed:bg-forest aria-pressed:text-forest-foreground"
const pageSize = 8

function options(locus: Locus, de: boolean): [State, string][] {
  const values: [State, string][] = [["clear", de ? "Frei" : "Clear"]]
  if (locus.mode === "recessive") {
    values.push(["one", "Het"], ["two", de ? "Sichtbar" : "Visual"], ["half", "50% poss. het"], ["thirds", "66⅔% poss. het"])
  } else if (locus.mode === "incomplete") {
    values.push(["one", "Leatherback"], ["two", "Silkback"])
  } else {
    values.push(["one", de ? "1 Kopie" : "1 copy"], ["two", de ? "2 Kopien" : "2 copies"])
  }
  values.push(["unknown", de ? "Unbekannt" : "Unknown"])
  return values
}

function LinePicker({ names, change, label }: { names: string[]; change: (names: string[]) => void; label: string }) {
  const { isDe } = useLanguage()
  const [custom, setCustom] = useState("")
  const add = (value: string) => {
    const name = value.trim()
    if (name && !names.some(n => n.toLowerCase() === name.toLowerCase())) change([...names, name])
    setCustom("")
  }
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 font-semibold">{label}</legend>
      <select className={inputClass} aria-label={label + (isDe ? " · Linie" : " · Line")} value="" onChange={e => add(e.target.value)}>
        <option value="">{isDe ? "Farb- oder Zuchtlinie hinzufügen" : "Add a colour or line"}</option>
        {lines.filter(n => !names.includes(n)).map(n => <option key={n}>{n}</option>)}
      </select>
      <form className="mt-2 flex gap-2" onSubmit={e => { e.preventDefault(); add(custom) }}>
        <input value={custom} onChange={e => setCustom(e.target.value)} maxLength={60}
          placeholder={isDe ? "Eigene Bezeichnung" : "Custom name"}
          aria-label={label + (isDe ? " · Eigene Bezeichnung" : " · Custom name")} className={inputClass} />
        <button className={chip} disabled={!custom.trim()}>{isDe ? "Ergänzen" : "Add"}</button>
      </form>
      <div className="mt-2 flex flex-wrap gap-2">
        {names.map(n => <button key={n} type="button" className={chip + " flex max-w-full items-center gap-1"}
          aria-label={n + (isDe ? " entfernen" : " remove")} onClick={() => change(names.filter(v => v !== n))}>
          <span className="break-all">{n}</span><X size={14} aria-hidden="true" />
        </button>)}
      </div>
    </fieldset>
  )
}

export function Genetics({ onProfile }: { onProfile: (name: string) => void }) {
  const { isDe: de, lang } = useLanguage()
  const [pair, setPair] = useState<Pair>([{}, {}])
  const [resetId, setResetId] = useState(0)
  const [tags, setTags] = useState<[string[], string[]]>([[], []])
  const [genotype, setGenotype] = useState(false)
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState("")
  const { traits, unknown } = useMemo(() => calculate(pair), [pair])
  const allRows = useMemo(() => combine(traits, genotype), [traits, genotype])
  const rows = useMemo(() => {
    const term = search.trim().toLowerCase()
    return term ? allRows.filter(row => describe(row.genes, genotype, de).toLowerCase().includes(term)) : allRows
  }, [allRows, search, genotype, de])
  const currentPage = Math.min(page, Math.max(0, Math.ceil(rows.length / pageSize) - 1))
  const parents = de ? ["Männchen", "Weibchen"] : ["Male", "Female"]
  const modes = de ? { recessive: "Rezessiv", dominant: "Dominant", incomplete: "Unvollständig dominant" }
    : { recessive: "Recessive", dominant: "Dominant", incomplete: "Incomplete dominant" }
  const percent = new Intl.NumberFormat(lang, { style: "percent", maximumSignificantDigits: 5 }).format
  const silk = traits.find(t => t.locus.id === "leather")?.odds.find(o => o.copies === 2)?.chance
  const possible = pair.some(p => Object.values(p).some(v => v === "half" || v === "thirds"))
  const load = (newPair: Pair, newTags: [string[], string[]] = [[], []]) => {
    if (newTags !== tags) setResetId(id => id + 1)
    setPair(newPair)
    setTags(newTags)
    setPage(0)
    setSearch("")
  }
  return (
    <section id="genetics" className="editorial-section scroll-mt-16" aria-labelledby="genetics-title">
      <div className="editorial-container">
        <p className="folio-kicker mb-3">{de ? "02b · Vererbung" : "02b · Inheritance"}</p>
        <h2 id="genetics-title" className="font-serif text-display-md font-normal">{de ? "Genetik-Rechner" : "Genetics calculator"}</h2>
        <p className="mt-4 max-w-[74ch] text-body text-muted-foreground">
          {de ? "Wähle die Merkmale beider Eltern. Die Schnellauswahl ergänzt Kombinationen. Die Chancen pro Jungtier aktualisieren sich sofort. „Frei“ setzt voraus, dass das Tier diese Variante nicht trägt. Bei fehlenden Angaben wähle „Unbekannt“."
            : "Select both parents’ traits. Quick add fills in combinations. Odds update instantly for each offspring. “Clear” assumes the animal has no copy of that variant. Choose “Unknown” if you lack information."}
        </p>
        <a href={linkTo("#morphs", lang)} className="inline-block mt-4 text-body-sm underline underline-offset-4">
          {de ? "Zum Morphenlexikon und Kreuzungsschema" : "Explore the morph guide and Punnett square"}
        </a>
        <div className="flex flex-wrap gap-2 items-center my-7">
          <span className="folio-kicker mr-2">{de ? "Beispiel laden" : "Load example"}</span>
          {examples.map(e => <button key={e.label} className={chip} onClick={() => load(e.pair)}>{e.label}</button>)}
        </div>
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-start">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-foreground/25 pb-3">
              <h3 className="font-serif text-heading-lg">{de ? "Elterntiere" : "Parents"}</h3>
              <div className="flex gap-4 text-body-sm">
                <button className="inline-flex items-center gap-1 hover:underline" onClick={() => load([pair[1], pair[0]], [tags[1], tags[0]])}>
                  <ArrowLeftRight size={15} />{de ? "Tauschen" : "Swap"}
                </button>
                <button className="inline-flex items-center gap-1 hover:underline" onClick={() => { load([{}, {}]); setGenotype(false) }}>
                  <RotateCcw size={15} />{de ? "Zurücksetzen" : "Reset"}
                </button>
              </div>
            </div>
            <div className="hidden sm:grid grid-cols-3 gap-3 pt-4 pb-2 text-body-sm font-semibold">
              <span>{de ? "Merkmal" : "Trait"}</span><span>{parents[0]}</span><span>{parents[1]}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 items-center py-3 border-b border-border">
              <span className="col-span-2 sm:col-span-1 text-body-sm font-semibold">{de ? "Schnellauswahl" : "Quick add"}</span>
              {([0, 1] as const).map(i => (
                <select key={i} className={inputClass} value="" aria-label={parents[i] + (de ? " · Schnellauswahl" : " · Quick add")}
                  onChange={e => {
                    const next: Pair = [...pair]
                    const value = e.target.value
                    next[i] = value === "normal" ? {} : { ...pair[i], ...shortcuts[value] }
                    const labels: [string[], string[]] = [...tags]
                    if (value === "normal") labels[i] = []
                    load(next, labels)
                  }}>
                  <option value="" disabled>{parents[i]} +</option>
                  {Object.keys(shortcuts).map(name => <option key={name}>{name}</option>)}
                  <option value="normal">{de ? "Normal · leeren" : "Normal · clear"}</option>
                </select>
              ))}
            </div>
            {loci.map(locus => (
              <div key={locus.id} className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 items-center py-3 border-b border-border">
                <div className="col-span-2 sm:col-span-1 flex sm:block items-baseline justify-between gap-2">
                  <a className="text-body-sm font-semibold underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
                    href={linkTo("#morphs?item=" + encodeURIComponent(locus.name), lang)} onClick={e => {
                      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
                      e.preventDefault()
                      onProfile(locus.name)
                    }}>{locus.name}</a>
                  <div className="text-xs text-muted-foreground">{modes[locus.mode]}
                    {(locus.id === "stripe" || locus.id === "lines") && (de ? " (Annahme)" : " (assumed)")}
                  </div>
                </div>
                {([0, 1] as const).map(i => (
                  <label key={i} className="min-w-0">
                    <span className="block sm:hidden text-xs text-muted-foreground mb-1">{parents[i]}</span>
                    <select className={inputClass + (pair[i][locus.id] && pair[i][locus.id] !== "clear" ? " border-forest font-medium" : "")}
                      aria-label={parents[i] + " · " + locus.name} value={pair[i][locus.id] ?? "clear"}
                      onChange={e => {
                        const next: Pair = [...pair]
                        next[i] = { ...pair[i], [locus.id]: e.target.value as State }
                        load(next, tags)
                      }}>
                      {options(locus, de).map(([v, label]) => <option key={v} value={v}>{label}</option>)}
                    </select>
                  </label>
                ))}
              </div>
            ))}
            <p className="text-body-sm mt-4 text-muted-foreground">
              {de ? "Het = eine rezessive Kopie. Sichtbar = zwei rezessive Kopien. Bei dominanten Merkmalen lässt sich die Kopienzahl oft nur mit Abstammungsdaten eingrenzen."
                : "Het = one recessive copy. Visual = two recessive copies. Dominant copy counts often require pedigree information."}
            </p>
            <a className="btn btn-primary mt-4 lg:hidden" href="#genetic-results" onClick={e => {
              e.preventDefault()
              document.getElementById("genetic-results")?.scrollIntoView()
            }}>{de ? "Zum Ergebnis" : "View results"}</a>
            <details className="mt-5 border-y border-border py-4">
              <summary className="cursor-pointer font-semibold text-body-sm">
                {de ? "Farben, Linien & Sonderformen" : "Colours, lines & other forms"} ({tags[0].length + tags[1].length})
              </summary>
              <p className="text-body-sm text-muted-foreground my-3">
                {de ? "Von Red Monster bis Paradox. Diese Angaben werden bei den Eltern vermerkt. Für sie liegt hier kein belastbares Einzelgenmodell vor."
                  : "From Red Monster to Paradox. These labels are recorded for the parents only. No reliable single-gene model is applied to them here."}
              </p>
              <div className="grid sm:grid-cols-2 gap-4 text-body-sm">
                {([0, 1] as const).map(i => <LinePicker key={resetId + "-" + i} names={tags[i]} label={parents[i]}
                  change={values => { const next: [string[], string[]] = [...tags]; next[i] = values; setTags(next) }} />)}
              </div>
            </details>
          </div>
          <div className="min-w-0 scroll-mt-20 rounded-3xl bg-surface-warm border border-border p-5 sm:p-7" id="genetic-results">
            <h3 className="font-serif text-heading-lg">{de ? "Mögliche Nachkommen" : "Possible offspring"}</h3>
            {traits.length > 0 && <button className="underline text-body-sm print:hidden" onClick={() => printSection("genetic-results")}>{de ? "Ergebnisseite drucken" : "Print results page"}</button>}
            <p className="hidden print:block">{genotype ? (de ? "Genotypen" : "Genotypes") : (de ? "Morphen" : "Morphs")} · {currentPage + 1} / {Math.max(1, Math.ceil(rows.length / pageSize))} {search}</p>
            <p role="status" className="text-body-sm text-muted-foreground mt-2">
              {traits.length ? (de ? `${allRows.length} ${allRows.length === 1 ? "Kombination" : "Kombinationen"} · pro Jungtier` : `${allRows.length} ${allRows.length === 1 ? "combination" : "combinations"} · per offspring`)
                : (de ? "Wähle ein Merkmal oder lade eine Beispielpaarung." : "Choose a trait or load an example pairing.")}
            </p>
            {traits.some(({ locus }) => locus.id === "stripe" || locus.id === "lines") && (
              <p className="mt-4 border-l-2 border-accent pl-4 text-body-sm">
                {de ? "Genetic Stripe und Unbroken Lines werden teils synonym verwendet. Gib dieselbe Zeichnung nur einmal ein. Die Prozentwerte setzen einen dominanten Erbgang voraus, der für diese Bezeichnungen unsicher ist."
                  : "Genetic Stripe and Unbroken Lines are sometimes used interchangeably. Enter the same pattern only once. The percentages assume dominant inheritance, which is uncertain for these labels."}
              </p>
            )}
            {!!unknown.length && <p className="mt-4 text-body-sm font-medium">{de ? "Unbekannt und nicht berechnet" : "Unknown and excluded"} · {unknown.join(", ")}</p>}
            {tags.map((names, i) => names.length > 0 && <p key={i} className="mt-3 text-body-sm break-words">
              {parents[i]} ({de ? "ohne Quote" : "no odds"}) · {names.join(", ")}
            </p>)}
            {silk && <div role="alert" className="my-5 border-l-2 border-accent pl-4 text-body-sm">
              <strong className="flex gap-2 items-center text-accent"><TriangleAlert size={18} />{percent(silk)} Silkback</strong>
              <p className="mt-2">{de ? "Schuppenlose Tiere verlieren mehr Wasser über die Haut. Aus Tierschutzgründen von dieser Paarung absehen." : "Scaleless dragons lose more water through the skin. Avoid this pairing on welfare grounds."}</p>
              <a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/34137892/">{de ? "Studie zum Wasserverlust" : "Water loss study"}</a>
            </div>}
            {possible && <p className="my-4 text-body-sm">{de ? "Possible het wird gewichtet. Bei 66⅔ % Trägerchance beträgt die Weitergabechance ⅓. Der tatsächliche Elternstatus bleibt für das ganze Gelege gleich." : "Possible het is weighted. A 66⅔% carrier chance gives a ⅓ transmission chance. The actual parental genotype stays the same throughout a clutch."}</p>}
            {pair.some(parent => parent.leather === "two") && !silk && <p className="mt-4 text-body-sm text-accent">
              {de ? "Ein Elternteil ist ein Silkback. Wegen der Belastung durch Schuppenlosigkeit von der Zucht absehen." : "One parent is a Silkback. Avoid breeding due to welfare issues associated with scalelessness."}
            </p>}
            {traits.length > 0 && <>
              <div className="flex flex-wrap gap-2 my-5">
                {[false, true].map(g => <button key={String(g)} className={chip} aria-pressed={g === genotype} onClick={() => { setGenotype(g); setPage(0); setSearch("") }}>
                  {g ? (de ? "Genotypen" : "Genotypes") : (de ? "Morphen" : "Morphs")}
                </button>)}
              </div>
              {allRows.length > pageSize && <div className="mb-5">
                <input type="search" className={inputClass} value={search}
                  placeholder={de ? "Ergebnisname, z. B. Wero" : "Result name, e.g. Wero"}
                  aria-label={de ? "Ergebnisnamen filtern" : "Filter result names"}
                  onChange={e => { setSearch(e.target.value); setPage(0) }} />
                {search.trim() && <p className="text-body-sm mt-2" role="status">
                  {rows.length} {de ? "Treffer · zusammen" : "matches · combined"} {percent(rows.reduce((sum, row) => sum + row.chance, 0))}
                </p>}
              </div>}
              <ol className="space-y-4" data-results={genotype ? "genes" : "morphs"}>
                {rows.slice(currentPage * pageSize, (currentPage + 1) * pageSize).map((row, i) => (
                  <li key={i}>
                    <div className="flex flex-wrap justify-between gap-1 text-body-sm">
                      <span className="font-medium">{describe(row.genes, genotype, de)}</span>
                      <span className="font-mono tabular-nums text-forest">{percent(row.chance)}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-foreground/10 overflow-hidden" aria-hidden="true">
                      <div className="h-full bg-forest rounded-full" style={{ width: row.chance * 100 + "%" }} />
                    </div>
                  </li>
                ))}
              </ol>
              {rows.length > pageSize && <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-body-sm">
                <button className={chip} disabled={!currentPage} onClick={() => setPage(currentPage - 1)}>{de ? "Zurück" : "Back"}</button>
                <span>{currentPage + 1} / {Math.ceil(rows.length / pageSize)}</span>
                <button className={chip} disabled={(currentPage + 1) * pageSize >= rows.length} onClick={() => setPage(currentPage + 1)}>{de ? "Weiter" : "Next"}</button>
              </div>}
              <p className="mt-5 text-body-sm text-muted-foreground">
                {de ? "Die Morphansicht fasst verdeckte Träger und dominante Kopienzahlen zusammen. Ohne Zeichnung können Streifen genetisch vorhanden, aber unsichtbar sein."
                  : "The morph view groups hidden carriers and dominant copy counts. Patternless animals may carry stripe traits that cannot be seen."}
              </p>
              <h4 className="mt-7 folio-kicker">{de ? "Je Merkmal" : "By trait"}</h4>
              {traits.map(({ locus, odds }) => {
                const carrier = locus.mode === "recessive" ? carrierIfUnaffected(odds) : null
                return (
                <div className="mt-3 pt-3 border-t border-foreground/15 text-body-sm" key={locus.id}>
                  <strong>{locus.name}</strong>
                  {odds.map(({ copies, chance }) => (
                    <div key={copies} className="flex justify-between gap-2 mt-1">
                      <span>{copies === 0 ? (de ? "Frei" : "Clear") : locus.mode === "dominant" ? options(locus, de)[copies][1]
                        : describe({ [locus.id]: copies }, true, de)}</span>
                      <span className="font-mono">{percent(chance)}</span>
                    </div>
                  ))}
                  {carrier !== null && carrier > 0 && <p className="mt-2 text-muted-foreground">
                    {de ? "Het-Anteil bei Jungtieren mit 0 oder 1 Kopie" : "Carrier share among offspring with 0 or 1 copy"} · {percent(carrier)}
                  </p>}
                </div>
                )
              })}
            </>}
            <div className="border-t border-foreground/20 mt-6 pt-5 text-body-sm space-y-3">
              <h4 className="font-serif text-heading-md">{de ? "Kombinationen eingeben" : "Entering combinations"}</h4>
              <p><strong>Wero</strong> · Zero + Witblits<br /><strong>Hypo Trans</strong> · Hypo + Translucent<br /><strong>Microscale</strong> · Leatherback + Recessive Leatherback</p>
              <p>{de ? "Setze alle beteiligten rezessiven Merkmale auf „Sichtbar“. Für Microscale wähle zusätzlich eine Kopie des unvollständig dominanten Leatherback." : "Set all recessive components to “Visual”. For Microscale also choose one copy of incomplete dominant Leatherback."}</p>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-5 text-body-sm text-muted-foreground">
          <p className="max-w-[92ch]">{de ? "Das Modell folgt der Züchterklassifikation von MorphMarket und nimmt unabhängige Genorte an. Kopplung, Ausprägungsstärke und Überlebensfähigkeit sind nicht modelliert. Prozentwerte sind gerundet und sagen keine feste Gelegeverteilung voraus."
            : "This model follows MorphMarket’s breeder classifications and assumes independent loci. Linkage, expression and viability are not modelled. Rounded percentages do not predict exact clutch counts."}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 underline underline-offset-4">
            <a href="https://www.morphmarket.com/morphpedia/bearded-dragons/">MorphMarket · Morphpedia</a>
            <a href="https://www.reptilecymru.co.uk/bearded-dragon-care-guide/">Reptile Cymru · Microscale & Wero</a>
          </div>
        </div>
      </div>
    </section>
  )
}
