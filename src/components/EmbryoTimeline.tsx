import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"

// Milestones from the documented developmental series cited in FieldNotes (Frontiers in Physiology, 2018)
const milestones = [
  {
    day: 0,
    deLabel: "Tag 0",
    enLabel: "Day 0",
    deTitle: "Eiablage",
    enTitle: "Egg laying",
    deText: "Augenlinse, Innenohr und erste Kieferanlagen sichtbar.",
    enText: "Eye lens, inner ear and early jaw structures visible.",
  },
  {
    day: 15,
    deLabel: "Tag 15",
    enLabel: "Day 15",
    deTitle: "Gliedmaßenplatten",
    enTitle: "Limb plates",
    deText: "Enden der Gliedmaßen erscheinen als kleine Platten.",
    enText: "Limb tips still resemble small plates.",
  },
  {
    day: 24,
    deLabel: "Tag 24",
    enLabel: "Day 24",
    deTitle: "Zehenbildung",
    enTitle: "Toes formed",
    deText: "Zehen an den Hinterbeinen ausgebildet.",
    enText: "Toes formed on the hind feet.",
  },
  {
    day: 28,
    deLabel: "Tag 28",
    enLabel: "Day 28",
    deTitle: "Erste Krallen",
    enTitle: "First claws",
    deText: "Krallen an Vorder- und Hinterfüßen erkennbar.",
    enText: "First claws visible on front and hind feet.",
  },
  {
    day: 32,
    deLabel: "Tag 32",
    enLabel: "Day 32",
    deTitle: "Pigment & Schuppen",
    enTitle: "Pigment & scales",
    deText: "Pigment am Rücken und Schuppen am Bauch sichtbar.",
    enText: "Pigment on the back and scales on the belly visible.",
  },
  {
    day: 60,
    deLabel: "~Tag 60",
    enLabel: "~Day 60",
    deTitle: "Schlupf",
    enTitle: "Hatching",
    deText: "Zeichnung ähnelt bereits dem Jungtier.",
    enText: "Markings already resemble a juvenile dragon.",
  },
] as const

export function EmbryoTimeline() {
  const { isDe } = useLanguage()
  const [label, href] = sources.embryo

  return (
    <figure className="border border-border rounded-xl p-5 sm:p-7 bg-surface">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
        <h3 className="folio-kicker">
          {isDe ? "Embryonalentwicklung · Dokumentierte Zeitleiste" : "Embryonic development · documented timeline"}
        </h3>
        <span className="font-mono text-[11px] text-muted-foreground tabular">
          0 — ~60 {isDe ? "Tage" : "days"}
        </span>
      </div>

      {/* Proportional horizontal bar */}
      <div
        className="hidden sm:block relative h-2 rounded-full bg-foreground/10 mt-6 mb-4"
        role="img"
        aria-label={
          isDe
            ? "Entwicklungszeitleiste von Tag 0 (Eiablage) bis etwa Tag 60 (Schlupf)"
            : "Development timeline from day 0 (egg laying) to about day 60 (hatching)"
        }
      >
        <div className="absolute inset-y-0 left-0 right-0 rounded-full bg-gradient-to-r from-forest/60 via-ochre/70 to-accent" />
        {milestones.map((m) => (
          <span
            key={m.day}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-surface bg-foreground"
            style={{ left: `${(m.day / 60) * 100}%` }}
            title={`${isDe ? m.deLabel : m.enLabel}: ${isDe ? m.deTitle : m.enTitle}`}
          />
        ))}
      </div>

      {/* Milestone cards */}
      <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 mt-4 pt-4 border-t border-border/70">
        {milestones.map((m) => (
          <li key={m.day} className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent tabular shrink-0">
                {isDe ? m.deLabel : m.enLabel}
              </span>
              <span className="font-serif text-heading-sm text-foreground">
                {isDe ? m.deTitle : m.enTitle}
              </span>
            </div>
            <p className="text-body-sm text-muted-foreground mt-1 leading-snug">
              {isDe ? m.deText : m.enText}
            </p>
          </li>
        ))}
      </ol>

      <figcaption className="mt-5 pt-3 border-t border-border/60 text-caption text-muted-foreground">
        {isDe
          ? "Die Zeitpunkte stammen aus einer einzelnen dokumentierten Entwicklungsreihe und können je nach Bruttemperatur abweichen."
          : "Timings reflect one documented developmental series and may vary with incubation temperature."}{" "}
        <a className="underline underline-offset-4 text-foreground/80 hover:text-accent" href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      </figcaption>
    </figure>
  )
}
