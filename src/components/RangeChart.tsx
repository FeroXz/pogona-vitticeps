import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"

export type Range = {
  de: string
  en: string
  from: number
  to: number
  source: keyof typeof sources
}

// Published target ranges side by side on one linear scale
export function RangeChart({ rows, min, max, unit }: { rows: Range[]; min: number; max: number; unit: string }) {
  const { isDe } = useLanguage()
  const pct = (v: number) => ((v - min) / (max - min)) * 100

  return (
    <ul className="space-y-4">
      {rows.map((row) => {
        const [label, href] = sources[row.source]
        const name = isDe ? row.de : row.en
        return (
          <li key={name + row.source}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-body-sm">
              <span className="text-foreground">{name}</span>
              <span className="font-mono tabular text-foreground">{row.from}–{row.to} {unit}</span>
            </div>
            <div className="relative h-2.5 my-1.5 rounded-full bg-foreground/10" aria-hidden="true">
              <div
                className="absolute inset-y-0 rounded-full bg-forest"
                style={{ left: `${pct(row.from)}%`, width: `${pct(row.to) - pct(row.from)}%` }}
              />
            </div>
            <a className="text-xs text-muted-foreground underline underline-offset-4" href={href}>{label}</a>
          </li>
        )
      })}
      <li className="flex justify-between font-mono text-[11px] text-muted-foreground" aria-hidden="true">
        <span>{min} {unit}</span>
        <span>{max} {unit}</span>
      </li>
    </ul>
  )
}
