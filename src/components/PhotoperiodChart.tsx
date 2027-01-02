import { useLanguage } from "@/i18n/language-provider"

// Directly reflects the daylight LED schedule documented in src/data/care.ts
const cycles = [
  { de: "Sommer", en: "Summer", light: 14, dark: 10 },
  { de: "Winter", en: "Winter", light: 10, dark: 14 },
] as const

export function PhotoperiodChart() {
  const { isDe } = useLanguage()

  return (
    <figure className="mt-6 border border-border rounded-xl bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
        <h3 className="font-serif text-heading-md text-foreground">
          {isDe ? "Beleuchtungsdauer (24-Stunden-Zyklus)" : "Photoperiod (24-hour cycle)"}
        </h3>
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-tight bg-ochre/85" aria-hidden="true" />
            {isDe ? "Tageslicht" : "Daylight"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-tight bg-foreground/20" aria-hidden="true" />
            {isDe ? "Nachtruhe" : "Darkness"}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {cycles.map((c) => (
          <div key={c.en} className="grid sm:grid-cols-[100px_1fr_110px] items-center gap-2 sm:gap-5">
            <span className="font-serif text-heading-sm text-foreground">
              {isDe ? c.de : c.en}
            </span>
            <div
              className="flex h-6 w-full rounded-tight overflow-hidden border border-border/60"
              role="img"
              aria-label={
                isDe
                  ? `${c.de}: ${c.light} Stunden Tageslicht, ${c.dark} Stunden Nachtruhe`
                  : `${c.en}: ${c.light} hours daylight, ${c.dark} hours darkness`
              }
            >
              <div className="bg-ochre/85 h-full" style={{ width: `${(c.light / 24) * 100}%` }} />
              <div className="bg-foreground/15 h-full" style={{ width: `${(c.dark / 24) * 100}%` }} />
            </div>
            <span className="font-mono text-[11px] text-muted-foreground sm:text-right tabular">
              {c.light} h / {c.dark} h
            </span>
          </div>
        ))}
        <div className="grid sm:grid-cols-[100px_1fr_110px] items-center gap-2 sm:gap-5">
          <span className="hidden sm:block" />
          <div className="flex justify-between font-mono text-[10px] text-muted-foreground tabular" aria-hidden="true">
            <span>0 h</span>
            <span>6 h</span>
            <span>12 h</span>
            <span>18 h</span>
            <span>24 h</span>
          </div>
          <span className="hidden sm:block" />
        </div>
      </div>

      <figcaption className="mt-4 text-body-sm text-muted-foreground max-w-[70ch]">
        {isDe
          ? "Entspricht den Angaben zur Tageslicht-LED in der Beleuchtungs-Übersicht (Sommer 14 h / Winter 10 h). Nachts bleibt das Terrarium dunkel."
          : "Matches the daylight LED schedule in the lighting specification (Summer 14 h / Winter 10 h). Keep the enclosure dark at night."}
      </figcaption>
    </figure>
  )
}
