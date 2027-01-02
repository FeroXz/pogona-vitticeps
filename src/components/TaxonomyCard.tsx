import { sources } from "@/data/sources"

import { getTaxonomyData } from "@/data/taxonomy"
import { useReveal } from "@/hooks/useReveal"
import { useLanguage } from "@/i18n/language-provider"

const THERMAL_MIN = 15
const THERMAL_MAX = 48

function pct(temp: number) {
  return ((temp - THERMAL_MIN) / (THERMAL_MAX - THERMAL_MIN)) * 100
}

export function TaxonomyCard() {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>()
  const { lang, isDe } = useLanguage()
  const { taxonomy, quickFacts, temperatureZones } = getTaxonomyData(lang)

  const thermalBands = [
    { label: isDe ? "Nachtminimum" : "Night minimum", range: "20–22 °C", from: 20, to: 22, color: "bg-forest/65" },
    { label: isDe ? "Kühle Zone" : "Cool zone", range: "22–26 °C", from: 22, to: 26, color: "bg-forest/40" },
    { label: isDe ? "Warme Seite (VCA)" : "Warm end (VCA)", range: "32–38 °C", from: 32, to: 38, color: "bg-ochre/75" },
    { label: isDe ? "Heißes Ende" : "Hot end", range: "38–42 °C", from: 38, to: 42, color: "bg-accent" },
  ]

  return (
    <section
      id="taxonomy"
      ref={sectionRef}
      className={`editorial-section bg-surface-warm/70 scroll-mt-16 reveal ${isVisible ? "active" : ""}`}
    >
      <div className="editorial-container">
        <header className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <p className="folio-kicker mb-3">
              {isDe ? "01 · Systematik" : "01 · Systematics"}
            </p>
            <h2 className="font-serif text-display-md text-foreground font-normal">
              {isDe ? "Taxonomie & Temperaturprofil" : "Taxonomy & Thermal Profile"}
            </h2>
          </div>
          <p className="lg:col-span-5 text-body text-muted-foreground max-w-[46ch]">
            {isDe
              ? "Pogona bezeichnet die Gattung der Bartagamen. Zusammen mit dem Artnamen vitticeps lässt sich die Zentralbartagame von anderen Arten wie der Zwergbartagame (Pogona henrylawsoni) unterscheiden."
              : "Pogona is the genus of bearded dragons. The full name Pogona vitticeps distinguishes the central bearded dragon from relatives such as the smaller Pogona henrylawsoni."}
          </p>
        </header>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Taxonomic Ledger */}
          <div className="lg:col-span-7">
            <h3 className="folio-kicker pb-3 border-b border-foreground/20 mb-0">
              {isDe ? "Taxonomische Einordnung" : "Taxonomic Hierarchy"}
            </h3>
            <dl className="divide-y divide-border/80">
              {taxonomy.map((item, idx) => {
                const isSpecies = idx === taxonomy.length - 1
                return (
                  <div
                    key={item.rank}
                    className={`flex items-baseline justify-between gap-4 py-4 ${
                      isSpecies ? "bg-surface -mx-3 px-3 rounded-sm border border-border border-b mt-1" : ""
                    }`}
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground w-24 shrink-0">
                      {item.rank}
                    </dt>
                    <dd
                      className={`flex-1 min-w-0 [overflow-wrap:anywhere] font-serif text-[1.2rem] ${
                        isSpecies ? "italic text-accent font-medium" : "text-foreground"
                      }`}
                    >
                      {item.value}
                    </dd>
                    <span className="font-mono text-[11px] text-muted-foreground tabular shrink-0">
                      0{idx + 1}
                    </span>
                  </div>
                )
              })}
            </dl>

            {/* Thermal Gradient Visualization */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                <h3 className="folio-kicker">
                  {isDe ? "Temperaturbereiche im Terrarium" : "Thermal Gradient Scale (°C)"}
                </h3>
                <span className="font-mono text-[11px] text-muted-foreground tabular">
                  15 °C — 48 °C
                </span>
              </div>

              <p className="mb-5 text-body-sm leading-relaxed text-muted-foreground">
                {isDe
                  ? "Eine Bartagame steuert ihre Körpertemperatur, indem sie den Platz wechselt. Die Werte folgen der RSPCA. Zum Vergleich ist die abweichende VCA-Angabe für die warme Seite eingezeichnet. Sie ist kein zusätzlicher Messpunkt. Prüfe Oberflächen zusätzlich per Infrarotthermometer. Diese Werte sind keine Körpertemperaturen. In der kühlen Zone misst du die Luft in Körperhöhe. Beide Bereiche müssen gleichzeitig erreichbar sein. Die Nachtwerte gelten erst nach dem Abschalten der Beleuchtung."
                  : "A dragon regulates body temperature by moving between locations. The chart follows RSPCA guidance. The VCA warm-end range is shown for comparison and does not represent an extra measuring point. Check surfaces separately with an infrared thermometer and cool-side air at body height. These are not body temperatures. Both areas must be accessible at the same time. Night readings apply after lights out."}{" "}<a className="underline" href={sources.rspca[1]}>RSPCA</a> · <a className="underline" href={sources.housing[1]}>VCA</a>
              </p>
              <div className="relative h-8 w-full bg-surface rounded-tight border border-border overflow-hidden">
                {thermalBands.map((band) => (
                  <div
                    key={band.label}
                    className={`absolute top-0 bottom-0 ${band.color}`}
                    style={{
                      left: `${pct(band.from)}%`,
                      width: `${pct(band.to) - pct(band.from)}%`,
                    }}
                    title={`${band.label}: ${band.range}`}
                  />
                ))}
              </div>

              <div className="relative h-5 mt-1.5 font-mono text-[10px] text-muted-foreground tabular">
                {[15, 20, 25, 30, 35, 40, 45].map((tick) => (
                  <span
                    key={tick}
                    className="absolute -translate-x-1/2"
                    style={{ left: `${pct(tick)}%` }}
                  >
                    {tick}°
                  </span>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-border/70">
                {temperatureZones.map((zone, i) => (
                  <div key={zone.zone}>
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`inline-block w-2.5 h-2.5 rounded-tight shrink-0 ${
                          i === 0
                            ? "bg-accent"
                            : i === 1
                            ? "bg-ochre/75"
                            : i === 2
                            ? "bg-forest/40"
                            : "bg-forest/65"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-sans text-caption font-medium text-foreground">
                        {zone.zone}
                      </span>
                    </div>
                    <p className="font-mono text-data-sm text-foreground tabular">{zone.temp}</p>
                    <p className="font-sans text-caption text-muted-foreground mt-0.5 leading-snug">
                      {zone.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Facts Column */}
          <aside className="lg:col-span-5 lg:border-l lg:border-border lg:pl-10">
            <h3 className="folio-kicker pb-3 border-b border-foreground/20 mb-0">
              {isDe ? "Art-Steckbrief" : "Species Profile"}
            </h3>
            <dl className="divide-y divide-border/80">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground mb-1">
                    {fact.label}
                  </dt>
                  <dd className="font-serif text-[1.1rem] text-foreground leading-snug">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
