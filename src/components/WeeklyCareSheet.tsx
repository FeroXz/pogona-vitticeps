import { useEffect, useState } from "react"
import { Printer } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"

type AgeStage = "juvenile" | "growing" | "adult"

interface SitterInfo {
  name: string
  lights: string
  vet: string
  emergency: string
  note: string
}

const STORAGE_KEY = "pogona-sitter-sheet-v1"

const defaultInfo: SitterInfo = {
  name: "",
  lights: "07:00 – 21:00",
  vet: "",
  emergency: "",
  note: "",
}

export function WeeklyCareSheet() {
  const { isDe } = useLanguage()
  const [stage, setStage] = useState<AgeStage>("adult")
  const [info, setInfo] = useState<SitterInfo>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? { ...defaultInfo, ...JSON.parse(saved) } : defaultInfo
    } catch {
      return defaultInfo
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(info))
    } catch {
      // Ignore storage errors
    }
  }, [info])

  const days = isDe
    ? ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]
    : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

  const greensRotation = isDe
    ? [
        "Endivie + Löwenzahn",
        "Chicorée + Wegerich",
        "Rucola + Kürbis (geraspelt)",
        "Endivie + Senfblätter",
        "Radicchio + Klee",
        "Löwenzahn + Paprika",
        "Blattgrün-Mix (ohne Spinat-Basis)",
      ]
    : [
        "Endive + dandelion",
        "Chicory + plantain",
        "Arugula + grated squash",
        "Endive + mustard greens",
        "Radicchio + clover",
        "Dandelion + bell pepper",
        "Leafy mix (rotate species)",
      ]

  const insectPlan: Record<AgeStage, string[]> = {
    juvenile: isDe
      ? [
          "Kleine Insekten (täglich)",
          "Kleine Insekten (täglich)",
          "Kleine Insekten (täglich)",
          "Kleine Insekten (täglich)",
          "Kleine Insekten (täglich)",
          "Kleine Insekten (täglich)",
          "Kleine Insekten (täglich)",
        ]
      : [
          "Small feeders (daily)",
          "Small feeders (daily)",
          "Small feeders (daily)",
          "Small feeders (daily)",
          "Small feeders (daily)",
          "Small feeders (daily)",
          "Small feeders (daily)",
        ],
    growing: isDe
      ? [
          "Portion Insekten",
          "Grünfutter-Schwerpunkt",
          "Portion Insekten",
          "Grünfutter-Schwerpunkt",
          "Portion Insekten",
          "Grünfutter-Schwerpunkt",
          "Portion Insekten",
        ]
      : [
          "Feeder portion",
          "Greens focus",
          "Feeder portion",
          "Greens focus",
          "Feeder portion",
          "Greens focus",
          "Feeder portion",
        ],
    adult: isDe
      ? [
          "Grünfutter-Basis",
          "Portion Insekten",
          "Grünfutter-Basis",
          "Grünfutter-Basis",
          "Portion Insekten",
          "Grünfutter-Basis",
          "Grünfutter-Basis",
        ]
      : [
          "Greens base",
          "Feeder portion",
          "Greens base",
          "Greens base",
          "Feeder portion",
          "Greens base",
          "Greens base",
        ],
  }

  const stageButtons: { id: AgeStage; label: string }[] = [
    { id: "juvenile", label: isDe ? "Jungtier" : "Juvenile" },
    { id: "growing", label: isDe ? "Heranwachsend" : "Growing" },
    { id: "adult", label: isDe ? "Adult" : "Adult" },
  ]

  return (
    <div className="border border-border rounded-2xl bg-surface p-5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <p className="folio-kicker mb-1">{isDe ? "Druckbares Urlaubsblatt" : "Printable sitter sheet"}</p>
          <h3 className="font-serif text-heading-lg text-foreground">
            {isDe ? "Wochen-Futterplaner & Vertretung" : "Weekly feeding & sitter sheet"}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-full border border-foreground/25 px-3.5 py-1.5 text-body-sm hover:border-foreground print:hidden"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          {isDe ? "Drucken" : "Print"}
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
            {isDe ? "Name des Tieres" : "Dragon name"}
          </span>
          <input
            type="text"
            value={info.name}
            onChange={(e) => setInfo({ ...info, name: e.target.value })}
            placeholder={isDe ? "z. B. Smaug" : "e.g. Smaug"}
            className="mt-1 w-full rounded-lg border border-foreground/25 bg-background px-3 py-1.5 text-body-sm"
          />
        </label>
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
            {isDe ? "Lichtzeiten" : "Lights on/off"}
          </span>
          <input
            type="text"
            value={info.lights}
            onChange={(e) => setInfo({ ...info, lights: e.target.value })}
            className="mt-1 w-full rounded-lg border border-foreground/25 bg-background px-3 py-1.5 text-body-sm font-mono tabular"
          />
        </label>
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
            {isDe ? "Tierarzt (Tel.)" : "Reptile vet (phone)"}
          </span>
          <input
            type="text"
            value={info.vet}
            onChange={(e) => setInfo({ ...info, vet: e.target.value })}
            placeholder={isDe ? "Praxis & Nummer" : "Clinic & phone"}
            className="mt-1 w-full rounded-lg border border-foreground/25 bg-background px-3 py-1.5 text-body-sm"
          />
        </label>
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
            {isDe ? "Notdienst (Tel.)" : "Emergency (phone)"}
          </span>
          <input
            type="text"
            value={info.emergency}
            onChange={(e) => setInfo({ ...info, emergency: e.target.value })}
            placeholder={isDe ? "Klinik & Nummer" : "Clinic & phone"}
            className="mt-1 w-full rounded-lg border border-foreground/25 bg-background px-3 py-1.5 text-body-sm"
          />
        </label>
      </div>

      <div role="group" aria-label={isDe ? "Altersstufe wählen" : "Select age group"} className="flex flex-wrap gap-2 mb-4 print:hidden">
        {stageButtons.map((btn) => (
          <button
            key={btn.id}
            type="button"
            aria-pressed={stage === btn.id}
            onClick={() => setStage(btn.id)}
            className="rounded-full border border-foreground/25 px-3.5 py-1.5 text-body-sm hover:border-foreground aria-pressed:bg-foreground aria-pressed:text-background transition-colors"
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-body-sm">
          <thead>
            <tr className="border-b border-foreground/20 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
              <th className="py-2 pr-3 font-normal">{isDe ? "Tag" : "Day"}</th>
              <th className="py-2 pr-3 font-normal">{isDe ? "Pflanzenvorschlag" : "Greens idea"}</th>
              <th className="py-2 pr-3 font-normal">{isDe ? "Schwerpunkt" : "Focus"}</th>
              <th className="py-2 font-normal">{isDe ? "Täglich" : "Daily"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {days.map((day, idx) => (
              <tr key={day}>
                <td className="py-2.5 pr-3 font-mono font-medium text-accent whitespace-nowrap">{day}</td>
                <td className="py-2.5 pr-3 text-foreground">{greensRotation[idx]}</td>
                <td className="py-2.5 pr-3 text-muted-foreground">{insectPlan[stage][idx]}</td>
                <td className="py-2.5 text-caption text-muted-foreground">
                  {isDe ? "Wasser · Kot · Temp." : "Water · stool · temps"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <label className="block mt-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
          {isDe ? "Besondere Hinweise für die Vertretung" : "Extra notes for sitter"}
        </span>
        <textarea
          rows={2}
          value={info.note}
          onChange={(e) => setInfo({ ...info, note: e.target.value })}
          placeholder={isDe ? "z. B. Lieblingsecke, Supplement-Plan mit Tierarzt abgestimmt …" : "e.g. Favourite perch, vet-approved supplement schedule …"}
          className="mt-1 w-full rounded-lg border border-foreground/25 bg-background px-3 py-2 text-body-sm"
        />
      </label>

      <p className="mt-3 text-caption text-muted-foreground">
        {isDe
          ? "Hinweis: Der Wochenplan ist ein organisatorisches Beispiel. Kalzium, Vitamin D₃ und Futtermenge immer an das jeweilige Tier, die UVB-Versorgung und Rücksprache mit einer reptilienkundigen Praxis anpassen."
          : "Note: This weekly plan is an organisational example. Always adjust calcium, vitamin D₃ and portions to the individual dragon, UVB setup and veterinary advice."}
      </p>
    </div>
  )
}
