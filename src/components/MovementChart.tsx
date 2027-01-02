import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"

// Mean daily movement distances reported in Wild et al. (Molecular Ecology, 2022)
const movements = [
  { de: "Männchen (ZZ)", en: "Males (ZZ)", meters: 49.5, color: "bg-accent" },
  { de: "ZZ-Weibchen (geschlechtsumgekehrt)", en: "ZZ females (sex-reversed)", meters: 27.6, color: "bg-ochre" },
  { de: "ZW-Weibchen", en: "ZW females", meters: 24.6, color: "bg-forest" },
] as const

const SCALE_MAX = 60

export function MovementChart() {
  const { isDe } = useLanguage()
  const [label, href] = sources.tracking

  return (
    <figure className="mt-8 border border-border rounded-xl p-4 sm:p-6 bg-surface">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
        <p className="folio-kicker">
          {isDe ? "Tagesstrecken im Freiland · Mittelwerte" : "Wild daily movement · mean distances"}
        </p>
        <span className="font-mono text-[11px] text-muted-foreground tabular">
          n = 63 · 6.205 {isDe ? "Standorte" : "locations"}
        </span>
      </div>

      <ul className="space-y-4">
        {movements.map((row) => (
          <li key={row.en}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-body-sm">
              <span className="text-foreground">{isDe ? row.de : row.en}</span>
              <span className="font-mono tabular text-foreground">
                {row.meters.toLocaleString(isDe ? "de-DE" : "en-US")} m / {isDe ? "Tag" : "day"}
              </span>
            </div>
            <div className="relative h-3 my-1.5 rounded-full bg-foreground/10 overflow-hidden" aria-hidden="true">
              <div
                className={`absolute inset-y-0 left-0 rounded-full ${row.color}`}
                style={{ width: `${(row.meters / SCALE_MAX) * 100}%` }}
              />
            </div>
          </li>
        ))}
        <li className="flex justify-between font-mono text-[11px] text-muted-foreground pt-1" aria-hidden="true">
          <span>0 m</span>
          <span>30 m</span>
          <span>{SCALE_MAX} m</span>
        </li>
      </ul>

      <figcaption className="mt-4 text-body-sm text-muted-foreground max-w-[72ch]">
        {isDe
          ? "Die geradlinige Distanz zwischen zwei Funkortungen unterschätzt den tatsächlichen Laufweg bei Jagd oder Rückkehr zum selben Ast."
          : "Straight-line distance between radio fixes underestimates the actual path taken while foraging or returning to the same perch."}{" "}
        <a className="underline underline-offset-4 text-foreground/80 hover:text-accent" href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      </figcaption>
    </figure>
  )
}
