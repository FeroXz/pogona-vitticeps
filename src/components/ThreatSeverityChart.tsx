import { getConservationData } from "@/data/conservation"
import { useLanguage } from "@/i18n/language-provider"

// Ordinal scale of the three severity labels used in conservation.ts
const levels: Record<string, number> = {
  "Gering": 1, "Low": 1,
  "Gering–Mittel": 2, "Low–Medium": 2,
  "Mittel": 3, "Medium": 3,
}

const barColors = ["bg-foreground/30", "bg-ochre", "bg-accent"]

export function ThreatSeverityChart() {
  const { lang, isDe } = useLanguage()
  const { threats } = getConservationData(lang)
  const sorted = [...threats].sort((a, b) => levels[b.severity] - levels[a.severity])

  return (
    <figure className="mb-16 border border-border rounded-xl bg-surface text-foreground p-6 sm:p-8">
      <h3 className="font-serif text-heading-md mb-5">
        {isDe ? "Bedrohungen nach Schweregrad" : "Threats by severity"}
      </h3>
      <ul className="space-y-3">
        {sorted.map((t) => (
          <li key={t.threat} className="grid sm:grid-cols-[minmax(0,240px)_1fr_120px] items-center gap-x-4 gap-y-1">
            <span className="text-body-sm">{t.threat}</span>
            <div className="h-2.5 rounded-full bg-foreground/5" aria-hidden="true">
              <div
                className={`h-full rounded-full ${barColors[levels[t.severity] - 1]}`}
                style={{ width: `${(levels[t.severity] / 3) * 100}%` }}
              />
            </div>
            <span className="font-mono text-[11px] text-muted-foreground">{t.severity}</span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-caption text-muted-foreground">
        {isDe
          ? "Redaktionelle Einschätzung dieses Feldführers, keine IUCN-Bewertung und keine Messwerte. Die IUCN führt die Art als nicht gefährdet."
          : "This field guide's own editorial rating, not an IUCN assessment or measured data. The IUCN lists the species as Least Concern."}
      </figcaption>
    </figure>
  )
}
