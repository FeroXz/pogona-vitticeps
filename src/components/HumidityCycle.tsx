import { RangeChart, type Range } from "./RangeChart"
import { useLanguage } from "@/i18n/language-provider"

const rows: Range[] = [
  { de: "Merck: Bartagame allgemein", en: "Merck: bearded dragon, general", from: 20, to: 30, source: "quarantine" },
  { de: "RSPCA: am kühlen Ende", en: "RSPCA: at the cool end", from: 30, to: 40, source: "rspca" },
]

export function HumidityCycle() {
  const { isDe } = useLanguage()

  return (
    <figure className="mt-10 border border-border rounded-xl bg-surface p-6 sm:p-8">
      <h3 className="font-serif text-heading-md text-foreground mb-5">
        {isDe ? "Empfohlene Luftfeuchte" : "Recommended humidity"}
      </h3>
      <RangeChart rows={rows} min={0} max={60} unit="%" />
      <figcaption className="mt-4 text-body-sm text-muted-foreground max-w-[70ch]">
        {isDe
          ? "Während der Häutung ist der Bedarf laut Merck deutlich höher. Ein Feuchtversteck bietet dafür einen eigenen Platz."
          : "Merck notes that requirements are substantially higher during shedding. A humid hide offers a separate spot for this."}
      </figcaption>
    </figure>
  )
}
