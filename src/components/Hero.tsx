import { linkTo } from "@/lib/paths"
import { Plate } from "./Plate"

import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"

interface HeroProps {
  onNavigate: (href: string) => void
}

export function Hero({ onNavigate }: HeroProps) {
  const { isDe, lang } = useLanguage()
  const heroPlate = `${import.meta.env.BASE_URL}images/hero-plate.jpg`

  const specimenLedger = isDe
    ? [
        { label: "Verbreitung", value: "Zentralaustralien" },
        { label: "Endgröße", value: "40–60 cm" },
        { label: "Gewicht", value: "350–600 g" },
        { label: "Lebenserwartung", value: "10–15 Jahre" },
        { label: "Aktivität", value: "Tagaktiv" },
        { label: "IUCN-Status", value: "Nicht gefährdet" },
      ]
    : [
        { label: "Distribution", value: "Central Australia" },
        { label: "Adult length", value: "40–60 cm" },
        { label: "Body mass", value: "350–600 g" },
        { label: "Lifespan", value: "10–15 years" },
        { label: "Activity", value: "Diurnal" },
        { label: "IUCN status", value: "Least Concern" },
      ]

  return (
    <section id="hero" className="bg-background pt-6 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 lg:pb-20">
      <div className="editorial-container">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div className="lg:col-span-6 animate-fade-in">
            <p className="folio-kicker mb-3 flex items-center gap-3">
              <span className="inline-block w-6 h-px bg-accent" aria-hidden="true" />
              <span>
                {isDe ? "Monografie Nr. 01 · Agamidae" : "Monograph No. 01 · Agamidae"}
              </span>
            </p>

            <h1 className="font-serif text-display-xl text-foreground tracking-[-0.025em] leading-[1.02]">
              <em className="italic font-normal block text-accent">Pogona vitticeps</em>
              <span className="block font-normal mt-2 text-display-lg text-foreground">
                {isDe ? "Zentralbartagame" : "Central Bearded Dragon"}
              </span>
            </h1>

            <p className="mt-4 text-body text-muted-foreground max-w-[46ch]">
              {isDe ? "Von der Lebensweise im australischen Inland bis zur Pflege im Terrarium." : "From life in the Australian interior to everyday care in the vivarium."}
            </p>
            <nav aria-label={isDe ? "Schnellzugriff" : "Shortcuts"} className="grid grid-cols-2 gap-2 mt-6">
              {[["diet", "Futtercheck", "Food lookup"], ["care", "Haltung", "Husbandry"],
                ["health", "Gesundheit", "Health"], ["genetics", "Genetik", "Genetics"]].map(([id, de, en]) =>
                <a key={id} href={linkTo("#" + id, lang)} onClick={e => {
                  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
                  e.preventDefault()
                  onNavigate("#" + id)
                }}
                  className="flex items-center justify-between gap-1 py-3 px-3 text-body-sm rounded-lg border border-border hover:border-accent first:bg-accent first:text-accent-foreground">
                  {isDe ? de : en}<ArrowRight size={15} aria-hidden="true" />
                </a>)}
            </nav>
          </div>

          <figure className="lg:col-span-6 animate-fade-in" style={{ animationDelay: "90ms" }}>
            <div className="relative overflow-hidden rounded-lg">
              <Plate name="hero"><img
                src={heroPlate}
                alt={
                  isDe
                    ? "Naturkundliche Tusche-Aquarell-Illustration einer ausgewachsenen Zentralbartagame (Pogona vitticeps) auf verwittertem Eukalyptusholz über rotem Spinifex-Sand"
                    : "Scientific ink-and-watercolor illustration of an adult Pogona vitticeps perched on weathered eucalyptus driftwood over red spinifex sand"
                }
                className="w-full h-auto aspect-[3/2] object-cover plate-surface"
                width={1248} height={832} loading="eager" fetchPriority="high"
                decoding="async"
              /></Plate>
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-border/70 pt-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                {isDe ? "Tafel I" : "Plate I"}
              </span>
              <span className="font-sans text-caption text-muted-foreground italic text-right">
                {isDe ? (
                  <>
                    Adulte <span className="not-italic font-serif italic">Pogona vitticeps</span> (Zentralbartagame) auf Eukalyptusholz
                  </>
                ) : (
                  <>
                    Adult <span className="not-italic font-serif italic">Pogona vitticeps</span> (Central Bearded Dragon) on eucalyptus wood
                  </>
                )}
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Hairline specimen ledger */}
        <div className="mt-14 sm:mt-16 border-y border-border">
          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y lg:divide-y-0 lg:divide-x divide-border">
            {specimenLedger.map((item) => (
              <div
                key={item.label}
                className="py-5 px-3 sm:px-4 first:pl-0 lg:first:pl-0 lg:last:pr-0"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="mt-1.5 font-serif text-[1.15rem] leading-snug text-foreground tabular">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
