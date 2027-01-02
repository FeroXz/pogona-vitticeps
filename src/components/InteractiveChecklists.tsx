import { printSection } from "@/lib/print"
import { keys, validChecks } from "@/lib/backup"
import { useLocalRecord } from "@/hooks/useLocalRecord"
import { useState } from "react"
import { Check, Printer, RotateCcw } from "lucide-react"
import { getConservationData } from "@/data/conservation"
import { getCareData } from "@/data/care"
import { useLanguage } from "@/i18n/language-provider"

type TabKey = "purchase" | "arrival" | "hygiene"


const arrivalItems = {
  de: [
    "Terrarium mehrere Tage vor dem Einzug im vollständigen Tag-Nacht-Zyklus einlaufen lassen",
    "Sonnenplatz (Oberfläche) mit IR-Thermometer und kühle Seite (Luft) mit Fühler gemessen",
    "UVB-Abstand am höchsten erreichbaren Punkt nach Herstellerangabe geprüft",
    "Steine und Äste kippsicher auf festem Unterbau verankert",
    "Mindestens zwei Verstecke (warm/kühl) sowie ein Feuchtversteck eingerichtet",
    "Separate Quarantänebox, eigene Schalen, Pinzette und Reinigungsbürste bereitgestellt",
    "Erste Woche ruhig halten: unnötiges Hochnehmen vermeiden",
    "Reptilienkundige Tierarztpraxis und Notdienst-Nummer griffbereit notiert",
  ],
  en: [
    "Run enclosure through several full day-night cycles before arrival",
    "Measure basking surface (IR gun) and cool-side air (probe)",
    "Check UVB distance at the highest accessible perch against lamp guidance",
    "Secure heavy rocks and branches on a solid base before adding substrate",
    "Set up at least two hides (warm/cool) plus a humid hide",
    "Prepare separate quarantine enclosure, bowls, tongs and cleaning brush",
    "Keep week 1 calm: avoid unnecessary handling",
    "Write down contact details for a reptile vet and emergency clinic",
  ],
}

function loadRecord() {
  const data = JSON.parse(localStorage.getItem(keys.checklists) ?? "{}")
  if (!validChecks(data)) throw Error("Invalid local data")
  return data
}

export function InteractiveChecklists() {
  const { lang, isDe } = useLanguage()
  const [tab, setTab] = useState<TabKey>("purchase")
  const [checked, setChecked, failed] = useLocalRecord<Record<string, boolean>>(keys.checklists, loadRecord, {})

  const { purchasingChecklist } = getConservationData(lang)
  const { dosAndDonts } = getCareData(lang)

  const lists: Record<TabKey, { label: string; items: string[] }> = {
    purchase: {
      label: isDe ? "Kauf-Checkliste (CB)" : "Purchase checklist (CB)",
      items: purchasingChecklist,
    },
    arrival: {
      label: isDe ? "Einzug & Woche 1" : "Arrival & week 1",
      items: arrivalItems[lang],
    },
    hygiene: {
      label: isDe ? "Praxis-Standards" : "Care essentials",
      items: dosAndDonts.do,
    },
  }

  const current = lists[tab]
  const doneCount = current.items.filter((_, idx) => checked[`${tab}-${idx}`]).length
  const pct = current.items.length ? Math.round((doneCount / current.items.length) * 100) : 0

  const toggle = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const resetCurrent = () => {
    if (!window.confirm(isDe ? "Diese Checkliste zurücksetzen?" : "Reset this checklist?")) return
    setChecked((prev) => {
      const next = { ...prev }
      current.items.forEach((_, idx) => {
        delete next[`${tab}-${idx}`]
      })
      return next
    })
  }

  return (
    <div id="checklists" className="border border-border rounded-2xl bg-surface p-5 sm:p-8">
      {failed && <p role="alert">{isDe ? "Lokale Daten nicht lesbar oder nicht gespeichert. Änderungen können verloren gehen." : "Local data unavailable or unsaved. Changes may be lost."}</p>}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <p className="folio-kicker mb-1">{isDe ? "Interaktiv · lokal gespeichert" : "Interactive · saved locally"}</p>
          <h3 className="font-serif text-heading-lg text-foreground">
            {isDe ? "Checklisten zum Abhaken" : "Checklists"}
          </h3>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <button
            type="button"
            onClick={() => printSection("checklists")}
            className="inline-flex items-center gap-1.5 rounded-full border border-foreground/25 px-3.5 py-1.5 text-body-sm hover:border-foreground"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            {isDe ? "Drucken" : "Print"}
          </button>
          <button
            type="button"
            onClick={resetCurrent}
            disabled={doneCount === 0}
            className="inline-flex items-center gap-1.5 rounded-full border border-foreground/25 px-3.5 py-1.5 text-body-sm hover:border-foreground disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {isDe ? "Zurücksetzen" : "Reset"}
          </button>
        </div>
      </div>

      <div role="group" aria-label={isDe ? "Checkliste wählen" : "Select checklist"} className="flex flex-wrap gap-2 mb-5 print:hidden">
        {(Object.keys(lists) as TabKey[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={tab === key}
            onClick={() => setTab(key)}
            className={`rounded-full px-4 py-1.5 text-body-sm border transition-colors ${
              tab === key
                ? "bg-foreground text-background border-foreground"
                : "border-foreground/25 text-foreground hover:border-foreground"
            }`}
          >
            {lists[key].label}
          </button>
        ))}
      </div>

      <div className="mb-5">
        <div className="flex items-baseline justify-between text-caption font-mono text-muted-foreground mb-1.5 tabular">
          <span>{current.label}</span>
          <span>
            {doneCount} / {current.items.length} ({pct} %)
          </span>
        </div>
        <div className="h-2 rounded-full bg-foreground/10 overflow-hidden" aria-hidden="true">
          <div className="h-full bg-forest transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <ul className="divide-y divide-border/70">
        {current.items.map((item, idx) => {
          const key = `${tab}-${idx}`
          const isChecked = !!checked[key]
          return (
            <li key={key}>
              <label className="flex items-start gap-3 py-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggle(key)}
                  className="sr-only peer"
                />
                <span
                  aria-hidden="true"
                  className={`peer-focus-visible:ring-2 peer-focus-visible:ring-accent mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                    isChecked
                      ? "bg-forest border-forest text-forest-foreground"
                      : "border-foreground/30 bg-background"
                  }`}
                >
                  {isChecked && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                </span>
                <span className={`text-body-sm leading-snug ${isChecked ? "line-through text-muted-foreground" : "text-foreground"}`}>
                  {item}
                </span>
              </label>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
