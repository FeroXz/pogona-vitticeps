"use client"

import { useRef } from "react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Globe, Thermometer, Flame, Snowflake, Leaf, Scale, Clock, Shield, Sun, Ruler } from "lucide-react"
import { taxonomy, quickFacts, temperatureZones } from "@/data/taxonomy"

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
  Status: Shield,
} as const

export function TaxonomyCard() {
  const sectionRef = useRef<HTMLElement>(null)

  return (
    <section id="taxonomy" ref={sectionRef} className="py-24 scroll-mt-24 reveal">
      <div className="container-wide">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16 reveal reveal-left" style={{ transitionDelay: "100ms" }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="font-sans text-label-sm text-[rgb(var(--foreground))]">
              <span className="gradient-text animate-gradient">Taxonomy</span>
            </span>
          </div>
          <h2 className="txt-display-md font-display font-medium tracking-tight text-[rgb(var(--foreground))] mb-4">
            Taxonomy &amp; Systematics
          </h2>
          <p className="txt-body text-[rgb(var(--muted-foreground))] max-w-prose mx-auto">
            Complete taxonomic classification and key biological parameters
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-10 stagger-children">
          {/* Taxonomy Tree */}
          <div className="glass-strong rounded-2xl p-6 card-hover reveal reveal-left" style={{ transitionDelay: "200ms" }}>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center">
                <span className="text-3xl font-display">◈</span>
              </div>
              <div>
                <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Taxonomic Hierarchy</h3>
                <p className="text-caption text-[rgb(var(--muted-foreground))]">7 taxonomic ranks from Kingdom to Species</p>
              </div>
            </div>

            <div className="space-y-2">
              {taxonomy.map((item, index) => {
                const Icon = rankIcons[item.rank as keyof typeof rankIcons] || Globe
                const isSpecies = index === taxonomy.length - 1
                return (
                  <div
                    key={item.rank}
                    className={`group flex items-center justify-between py-4 px-4 rounded-xl transition-all duration-300 ${
                      isSpecies
                        ? "bg-gradient-to-r from-terracotta-500/10 to-ochre-500/10 border border-terracotta-500/20"
                        : "bg-[rgb(var(--muted))]/30 border border-border/30 hover:bg-[rgb(var(--muted))]/50 hover:border-border/50"
                    }`}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center group-hover:from-terracotta-500/30 group-hover:to-ochre-500/30 transition-colors duration-300">
                        <Icon className="h-5 w-5 text-terracotta-500 group-hover:text-terracotta-400 transition-colors" />
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-sans text-label-sm text-[rgb(var(--muted-foreground))] w-20 uppercase tracking-wide text-right">{item.rank}</span>
                        <Separator orientation="vertical" className="h-8 bg-border/30 group-hover:bg-terracotta-500/30 transition-colors" />
                        <span className={`font-display text-body font-medium ${isSpecies ? "gradient-text animate-gradient" : "text-[rgb(var(--foreground))] group-hover:text-terracotta-500 transition-colors"}`}>
                          {isSpecies ? <i className="species-name">{item.value}</i> : item.value}
                        </span>
                      </div>
                    </div>
                    <Badge
                      variant={isSpecies ? "spinifex" : "terracotta"}
                      className="text-caption-sm px-3 py-1.5 group-hover:scale-105 transition-transform"
                    >
                      {isSpecies ? "Species" : "Rank"}
                    </Badge>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Sidebar Cards */}
          <div className="space-y-6">
            {/* Quick Facts */}
            <div className="glass-strong rounded-2xl p-6 card-hover reveal reveal-right" style={{ transitionDelay: "300ms" }}>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-spinifex-500/20 to-emerald-500/20 flex items-center justify-center">
                  <Globe className="h-5 w-5 text-spinifex-500" />
                </div>
                <div>
                  <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Quick Facts</h3>
                  <p className="text-caption text-[rgb(var(--muted-foreground))]">Essential biological parameters</p>
                </div>
              </div>

              <div className="space-y-3 stagger-children">
                {quickFacts.map((fact, index) => {
                  const Icon = factIcons[fact.label as keyof typeof factIcons] || Globe
                  return (
                    <div
                      key={fact.label}
                      className="group flex items-start gap-4 p-4 rounded-xl bg-[rgb(var(--muted))]/30 border border-border/30 hover:bg-[rgb(var(--muted))]/50 hover:border-border/50 hover:border-terracotta-500/30 transition-all duration-300"
                      style={{ transitionDelay: `${index * 50}ms` }}
                    >
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-spinifex-500/15 to-emerald-500/15 flex items-center justify-center group-hover:from-spinifex-500/30 group-hover:to-emerald-500/30 transition-colors duration-300">
                        <Icon className="h-5 w-5 text-spinifex-500 group-hover:text-spinifex-400 transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide mb-1">{fact.label}</p>
                        <p className="font-display text-label font-medium text-[rgb(var(--foreground))] group-hover:text-terracotta-500 transition-colors">{fact.value}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Temperature Zones */}
            <div className="glass-strong rounded-2xl p-6 card-hover reveal reveal-right" style={{ transitionDelay: "400ms" }}>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ochre-500/20 to-amber-500/20 flex items-center justify-center">
                  <Thermometer className="h-5 w-5 text-ochre-500" />
                </div>
                <div>
                  <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Temperature Zones</h3>
                  <p className="text-caption text-[rgb(var(--muted-foreground))]">Critical thermal parameters for husbandry</p>
                </div>
              </div>

              <div className="space-y-3 stagger-children">
                {temperatureZones.map((zone, index) => (
                  <div
                    key={zone.zone}
                    className="group relative overflow-hidden p-4 rounded-xl bg-gradient-to-r from-terracotta-500/5 to-ochre-500/5 border border-border/30 hover:from-terracotta-500/10 hover:to-ochre-500/10 hover:border-terracotta-500/30 transition-all duration-300"
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-terracotta-500/5 to-ochre-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative flex items-baseline justify-between gap-4 mb-1">
                      <span className="font-display text-label font-medium text-[rgb(var(--foreground))]">{zone.zone}</span>
                      <span className="font-mono text-data font-medium gradient-text animate-gradient">{zone.temp}</span>
                    </div>
                    <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] relative">{zone.note}</p>
                    {/* Decorative line */}
                    <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-terracotta-500 to-ochre-500 group-hover:w-full transition-all duration-500 ease-out" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}