import { useState } from "react"
import { Search } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"

interface Term {
  term: string
  de: string
  en: string
}

const terms: Term[] = [
  {
    term: "Acrodont",
    de: "Zahnverankerung am Kieferrand ohne eigene Zahnfächer. Die hinteren Zähne nutzen sich über das Leben hinweg ab und wachsen nicht nach.",
    en: "Teeth fused along the rim of the jaw without sockets. Rear teeth wear down over life and are not replaced.",
  },
  {
    term: "Autotomie",
    de: "Fähigkeit mancher Echsen, den Schwanz abzuwerfen. Bei Pogona vitticeps fehlt diese Fähigkeit – Schwanzverletzungen sind dauerhaft.",
    en: "Ability of some lizards to drop their tail. Absent in Pogona vitticeps – tail loss is permanent.",
  },
  {
    term: "Brumation (Winterruhe)",
    de: "Jahreszeitlich bedingte Ruhephase bei Reptilien mit reduzierter Aktivität und abgesenkter Temperatur.",
    en: "Seasonal dormancy phase in reptiles marked by lower activity and cooler temperatures.",
  },
  {
    term: "Dysecdysis",
    de: "Gestörte Häutung mit haftenden Hautresten, die insbesondere Zehen oder Schwanzspitze einschnüren können.",
    en: "Incomplete or problematic shedding where retained skin can constrict toes or the tail tip.",
  },
  {
    term: "Femoralporen",
    de: "Reihe aus 12–20 Poren an der Oberschenkelunterseite zur Abgabe wachsartiger Pheromone; bei ausgewachsenen Männchen meist deutlicher.",
    en: "Row of 12–20 pores on the underside of the thighs releasing waxy pheromones; typically more prominent in adult males.",
  },
  {
    term: "Gut-Loading",
    de: "Hochwertige Anfütterung von Futterinsekten etwa 24 h vor der Verfütterung, damit der Darminhalt Nährstoffe liefert.",
    en: "Feeding nutrient-rich diets to feeder insects about 24 h prior to offering them so gut contents enrich the meal.",
  },
  {
    term: "Het / Heterozygot",
    de: "Träger einer einzelnen Kopie eines rezessiven Merkmals. Äußerlich meist unauffällig, kann die Variante aber weitervererben.",
    en: "Carrying a single copy of a recessive trait. Usually looks normal while able to pass the allele to offspring.",
  },
  {
    term: "Homozygot",
    de: "Zwei gleiche Allele an einem Genort (z. B. HH oder hh).",
    en: "Two identical alleles at a given locus (e.g. HH or hh).",
  },
  {
    term: "Impaktion",
    de: "Verdauungsblockade/Verstopfung, z. B. durch ungeeigneten Bodengrund, zu große Beute, Kälte oder Dehydrierung.",
    en: "Gastrointestinal blockage/constipation caused by factors such as unsuitable substrate, oversized prey, low heat or dehydration.",
  },
  {
    term: "MBD (Metabolic Bone Disease)",
    de: "Stoffwechselknochenerkrankung durch anhaltenden Kalzium- oder UVB-/Vitamin-D₃-Mangel; führt zu weichem Kiefer, Zittern und Verformungen.",
    en: "Bone disorder caused by prolonged calcium or UVB/vitamin D₃ deficiency, leading to soft jaw, tremors and deformities.",
  },
  {
    term: "Parietalorgan („Scheitelauge“)",
    de: "Lichtempfindliches Organ mittig auf dem Schädeldach, das u. a. Tag-Nacht-Rhythmus und Sonnenverhalten beeinflusst.",
    en: "Light-sensitive organ on the dorsal midline of the head involved in circadian rhythms and basking behaviour.",
  },
  {
    term: "Photoperiode",
    de: "Tägliche Beleuchtungsdauer (Tag-/Nacht-Verhältnis), z. B. 14 h Licht im Sommer und 10 h im Winter.",
    en: "Daily duration of light versus darkness, e.g. 14 h daylight in summer and 10 h in winter.",
  },
  {
    term: "Pleurodont",
    de: "Zahnverankerung seitlich an der Innenseite des Kiefers (bei Pogona vitticeps im vorderen Kieferbereich).",
    en: "Tooth attachment along the inner side of the jawbone (seen in the front teeth of Pogona vitticeps).",
  },
  {
    term: "Poss. het (Possible het)",
    de: "Wahrscheinlichkeit, dass ein äußerlich unauffälliges Jungtier Träger eines rezessiven Merkmals ist (z. B. 50 % oder 66⅔ %).",
    en: "Probability that a non-visual offspring carries a recessive allele (e.g. 50% or 66⅔%).",
  },
  {
    term: "ZZ / ZW",
    de: "Geschlechtschromosomen bei Bartagamen: Männchen tragen meist ZZ, Weibchen ZW. Hohe Bruttemperaturen können bei ZZ zur Entwicklung als Weibchen führen.",
    en: "Sex chromosomes in bearded dragons: males typically carry ZZ and females ZW. High incubation temperatures can cause ZZ embryos to develop as females.",
  },
]

export function Glossary() {
  const { isDe } = useLanguage()
  const [query, setQuery] = useState("")

  const term = query.trim().toLowerCase()
  const visible = terms.filter(
    (t) =>
      !term ||
      t.term.toLowerCase().includes(term) ||
      (isDe ? t.de : t.en).toLowerCase().includes(term)
  )

  return (
    <div id="glossary" className="border border-border rounded-2xl bg-surface p-5 sm:p-8 scroll-mt-20">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
        <div>
          <p className="folio-kicker mb-1">{isDe ? "Begriffe kurz erklärt" : "Terms explained"}</p>
          <h3 className="font-serif text-heading-lg text-foreground">
            {isDe ? "Fachbegriff-Glossar" : "Glossary"}
          </h3>
        </div>
        <span className="font-mono text-[11px] text-muted-foreground tabular">
          {visible.length} / {terms.length}
        </span>
      </div>

      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isDe ? "Begriff suchen (z. B. Brumation, Acrodont, Het) …" : "Search term (e.g. Brumation, Acrodont, Het) …"}
          aria-label={isDe ? "Glossar durchsuchen" : "Search glossary"}
          className="w-full rounded-lg border border-foreground/25 bg-background pl-9 pr-3 py-2 text-base sm:text-body-sm"
        />
      </div>

      <dl className="divide-y divide-border/70 max-h-[420px] overflow-y-auto pr-1">
        {visible.length === 0 ? (
          <p className="py-5 text-center text-body-sm text-muted-foreground">
            {isDe ? "Kein passender Begriff gefunden." : "No matching term found."}
          </p>
        ) : (
          visible.map((item) => (
            <div key={item.term} className="py-3.5">
              <dt className="font-serif text-heading-sm text-foreground">{item.term}</dt>
              <dd className="text-body-sm text-muted-foreground mt-0.5 leading-relaxed">
                {isDe ? item.de : item.en}
              </dd>
            </div>
          ))
        )}
      </dl>
    </div>
  )
}
