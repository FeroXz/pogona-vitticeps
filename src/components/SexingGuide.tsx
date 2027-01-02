import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"

export function SexingGuide() {
  const { isDe } = useLanguage()

  const rows = isDe
    ? [
        {
          label: "Jungtiere",
          detail: "Äußere Merkmale sind oft noch schwach ausgeprägt und leicht zu verwechseln. Eine verlässliche Aussage allein anhand von Größe oder Verhalten ist unsicher.",
        },
        {
          label: "Femoralporen",
          detail: "Reihe aus 12–20 Poren an der Oberschenkelunterseite. Bei ausgewachsenen Männchen meist deutlicher sichtbar als bei Weibchen – einzeln betrachtet aber nicht immer eindeutig.",
        },
        {
          label: "Verhalten (Kopfnicken / Winken)",
          detail: "Beide Geschlechter können winken und den Kopf bewegen. Aus dem Tempo oder einem dunklen Bart allein lässt sich das Geschlecht nicht sicher ableiten.",
        },
        {
          label: "Genetik & Temperatur",
          detail: "Meist ZZ (Männchen) und ZW (Weibchen). Bei hohen Bruttemperaturen können sich ZZ-Embryonen zu fruchtbaren Weibchen entwickeln (Holleley et al. 2015).",
        },
      ]
    : [
        {
          label: "Juveniles",
          detail: "External traits are often subtle and easy to misread. Judging sex from size or behaviour alone is unreliable in young dragons.",
        },
        {
          label: "Femoral pores",
          detail: "A row of 12–20 pores on the underside of the thighs. Typically more prominent in adult males than females, though not always conclusive on their own.",
        },
        {
          label: "Behaviour (bobbing / waving)",
          detail: "Both sexes can wave and bob their heads. Display speed or a dark beard alone cannot reliably determine sex.",
        },
        {
          label: "Genetics & temperature",
          detail: "Usually ZZ (males) and ZW (females). High incubation temperatures can cause ZZ embryos to develop as fertile females (Holleley et al. 2015).",
        },
      ]

  return (
    <div>
      <p className="folio-kicker mb-2">{isDe ? "Sachliche Einordnung" : "Objective notes"}</p>
      <h3 className="font-serif text-display-sm text-foreground font-normal mb-6">
        {isDe ? "Geschlechtsbestimmung" : "Sexing notes"}
      </h3>
      <dl className="divide-y divide-border/80 border-y border-border/80">
        {rows.map((r) => (
          <div key={r.label} className="py-4">
            <dt className="font-serif text-heading-md text-foreground">{r.label}</dt>
            <dd className="text-body-sm text-muted-foreground mt-1 leading-relaxed">{r.detail}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-body-sm text-muted-foreground leading-relaxed">
        {isDe
          ? "Bei Unsicherheit hilft eine Einschätzung durch eine reptilienkundige Tierarztpraxis – insbesondere vor jeder Gruppenhaltung oder geplanten Nachzucht."
          : "If uncertain, ask a qualified reptile vet to assess the animal – especially before considering any breeding or handling arrangements."}{" "}
        <a className="underline underline-offset-4 text-foreground/80" href={sources.genetics[1]} target="_blank" rel="noopener noreferrer">
          {sources.genetics[0]}
        </a>
      </p>
    </div>
  )
}
