"use client"

import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"

interface HeroProps {
  onNavigate: (href: string) => void
}

export function Hero({ onNavigate }: HeroProps) {
  const { isDe } = useLanguage()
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
    <section id="hero" className="bg-background pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 lg:pb-20">
      <div className="editorial-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 animate-fade-in">
            <p className="folio-kicker mb-6 flex items-center gap-3">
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

            <p className="mt-6 text-body-lg text-muted-foreground max-w-[46ch] leading-[1.62]">
              {isDe
                ? "Warum wird der Bart manchmal schwarz? Wie findet die Bartagame in der Hitze Australiens den richtigen Platz? Dieser Feldführer verbindet Beobachtungen aus der Natur mit praktischen Hinweisen zu Futter, Terrarium und Gesundheit."
                : "Why does the beard sometimes turn black? How does a dragon find the right spot in the Australian heat? This field guide connects observations from the wild with practical guidance on feeding, housing and health."}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate("#taxonomy")}
                className="btn btn-primary"
              >
                {isDe ? "Feldführer lesen" : "Read the Guide"}
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <a
                href="#care"
                onClick={(e) => {
                  if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
                  e.preventDefault()
                  onNavigate("#care")
                }}
                className="editorial-link font-sans text-label font-medium py-1"
              >
                {isDe ? "Haltungsparameter" : "Husbandry Specifications"}
              </a>
            </div>
          </div>

          <figure className="lg:col-span-6 animate-fade-in" style={{ animationDelay: "90ms" }}>
            <div className="relative overflow-hidden rounded-lg">
              <img
                src={heroPlate}
                alt={
                  isDe
                    ? "Naturkundliche Tusche-Aquarell-Illustration einer ausgewachsenen Zentralbartagame (Pogona vitticeps) auf verwittertem Eukalyptusholz über rotem Spinifex-Sand"
                    : "Scientific ink-and-watercolor illustration of an adult Pogona vitticeps perched on weathered eucalyptus driftwood over red spinifex sand"
                }
                className="w-full h-auto aspect-[3/2] object-cover plate-surface"
                loading="eager"
                decoding="async"
              />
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
