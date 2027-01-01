"use client"

import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Globe, Thermometer, Flame, Snowflake, Leaf, Scale, Clock, Shield, Sun, Ruler } from "lucide-react"
import { taxonomy, quickFacts, temperatureZones } from "@/data/taxonomy"
import { useReveal } from "@/hooks/useReveal"

const rankIcons = {
  Kingdom: Globe,
  Phylum: Leaf,
  Class: Shield,
  Order: Scale,
  Family: Flame,
  Genus: Snowflake,
  Species: Flame,
} as const

const factIcons = {
  Distribution: Globe,
  Habitat: Leaf,
  "Adult size": Ruler,
  Weight: Scale,
  Lifespan: Clock,
  Activity: Sun,
  Conservation: Shield,
} as const

export function TaxonomyCard() {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>()

  return (
    <section
      id="taxonomy"
      ref={sectionRef}
      className={`py-20 sm:py-24 scroll-mt-20 reveal ${isVisible ? "active" : ""}`}
    >
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-5">
            <span className="font-sans text-label-sm font-medium gradient-text">Taxonomy</span>
          </div>
          <h2 className="txt-display-md font-display font-semibold tracking-tight text-foreground mb-4">
            Taxonomy &amp; Systematics
          </h2>
          <p className="txt-body-lg text-muted-foreground max-w-prose mx-auto">
            Complete taxonomic classification and key biological parameters.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-6 lg:gap-8 items-start">
          <div className="space-y-6">
            <div className="card-surface p-5 sm:p-7 card-hover">
              <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-border/60">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center shrink-0">
                  <span className="text-2xl font-display text-terracotta-500 leading-none">◈</span>
                </div>
                <div>
                  <h3 className="txt-heading-lg font-display font-semibold text-foreground">
                    Taxonomic Hierarchy
                  </h3>
                  <p className="text-caption text-muted-foreground">
                    7 taxonomic ranks from Kingdom to Species
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {taxonomy.map((item, index) => {
                  const Icon = rankIcons[item.rank as keyof typeof rankIcons] || Globe
                  const isSpecies = index === taxonomy.length - 1
                  return (
                    <div
                      key={item.rank}
                      className={`group flex items-center justify-between gap-3 py-3.5 px-3.5 sm:px-4 rounded-xl transition-all duration-200 ${
                        isSpecies
                          ? "bg-gradient-to-r from-terracotta-500/12 to-ochre-500/12 border border-terracotta-500/30"
                          : "bg-muted/35 border border-border/50 hover:bg-muted/60 hover:border-border"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-terracotta-500/12 to-ochre-500/12 flex items-center justify-center shrink-0">
                          <Icon className="h-4 w-4 text-terracotta-500 dark:text-terracotta-400" aria-hidden="true" />
                        </div>
                        <span className="font-sans text-caption-sm font-medium text-muted-foreground w-16 sm:w-20 uppercase tracking-wide shrink-0">
                          {item.rank}
                        </span>
                        <Separator orientation="vertical" className="h-6 hidden sm:block" />
                        <span
                          className={`font-display text-body font-medium truncate ${
                            isSpecies ? "gradient-text" : "text-foreground"
                          }`}
                        >
                          {isSpecies ? <i className="species-name">{item.value}</i> : item.value}
                        </span>
                      </div>
                      <Badge
                        variant={isSpecies ? "spinifex" : "terracotta"}
                        className="text-caption-sm shrink-0"
                      >
                        {isSpecies ? "Species" : "Rank"}
                      </Badge>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="card-surface p-5 sm:p-7 card-hover">
              <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-border/60">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-ochre-500/15 to-amber-500/15 flex items-center justify-center shrink-0">
                  <Thermometer className="h-5 w-5 text-ochre-600 dark:text-ochre-400" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="txt-heading-lg font-display font-semibold text-foreground">
                    Temperature Zones
                  </h3>
                  <p className="text-caption text-muted-foreground">
                    Critical thermal gradient for healthy husbandry
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {temperatureZones.map((zone) => (
                  <div
                    key={zone.zone}
                    className="group relative overflow-hidden p-4 rounded-xl bg-gradient-to-br from-terracotta-500/5 to-ochre-500/8 border border-border/60 hover:border-terracotta-500/40 transition-all duration-200"
                  >
                    <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-terracotta-500 to-ochre-500 group-hover:w-full transition-all duration-page ease-out" />
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <span className="font-display text-label font-semibold text-foreground">
                        {zone.zone}
                      </span>
                      <span className="font-mono text-data font-semibold gradient-text shrink-0">
                        {zone.temp}
                      </span>
                    </div>
                    <p className="font-sans text-caption text-muted-foreground">{zone.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card-surface p-5 sm:p-7 card-hover">
            <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-border/60">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-spinifex-500/15 to-emerald-500/15 flex items-center justify-center shrink-0">
                <Globe className="h-5 w-5 text-spinifex-600 dark:text-spinifex-400" aria-hidden="true" />
              </div>
              <div>
                <h3 className="txt-heading-lg font-display font-semibold text-foreground">
                  Quick Facts
                </h3>
                <p className="text-caption text-muted-foreground">Essential biological parameters</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {quickFacts.map((fact) => {
                const Icon = factIcons[fact.label as keyof typeof factIcons] || Globe
                return (
                  <div
                    key={fact.label}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-muted/35 border border-border/50 hover:bg-muted/60 hover:border-spinifex-500/30 transition-colors duration-200"
                  >
                    <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br from-spinifex-500/12 to-emerald-500/12 flex items-center justify-center">
                      <Icon className="h-4 w-4 text-spinifex-600 dark:text-spinifex-400" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-sans text-caption-sm text-muted-foreground uppercase tracking-wide">
                        {fact.label}
                      </p>
                      <p className="font-display text-label font-medium text-foreground mt-0.5">
                        {fact.value}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
