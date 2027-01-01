"use client"

import { ChevronDown, Sun, Scale, Ruler, Clock, MapPin, Shield, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

interface HeroProps {
  onNavigate: (href: string) => void
}

const quickFacts = [
  { icon: MapPin, label: "Distribution", value: "Central Australia" },
  { icon: Ruler, label: "Adult size", value: "40–60 cm" },
  { icon: Scale, label: "Weight", value: "350–600 g" },
  { icon: Clock, label: "Lifespan", value: "10–15 years" },
  { icon: Sun, label: "Activity", value: "Diurnal" },
  { icon: Shield, label: "Status", value: "IUCN LC" },
] as const

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[calc(100svh-4rem)] flex flex-col justify-center overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      <div className="absolute inset-0 bg-gradient-mesh pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgb(var(--border)) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 container-wide w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass mb-8 animate-fade-in-up">
            <Sparkles className="h-4 w-4 text-terracotta-500 shrink-0" aria-hidden="true" />
            <span className="font-sans text-label-sm font-medium">
              <span className="species-name gradient-text">Pogona vitticeps</span>
            </span>
            <Separator orientation="vertical" className="h-4 bg-border" />
            <span className="text-caption text-muted-foreground">Zentralbartagame</span>
          </div>

          <h1
            className="txt-display-xl font-display font-semibold tracking-tight mb-6 animate-fade-in-up text-balance"
            style={{ animationDelay: "60ms" }}
          >
            <i className="species-name gradient-text block">Pogona vitticeps</i>
            <span className="font-medium txt-display-lg text-foreground block mt-2">
              Central Bearded Dragon
            </span>
          </h1>

          <p
            className="txt-body-lg text-muted-foreground max-w-prose mb-10 animate-fade-in-up"
            style={{ animationDelay: "120ms" }}
          >
            The definitive digital field guide for the most kept lizard in herpetoculture.
            Taxonomy, husbandry, nutrition, behavior, and conservation — authored with scientific rigor.
          </p>

          <div
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 animate-fade-in-up"
            style={{ animationDelay: "180ms" }}
          >
            <Button size="lg" className="gap-2.5" onClick={() => onNavigate("#taxonomy")}>
              <span>Begin exploration</span>
              <ChevronDown className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => onNavigate("#care")}>
              Husbandry guide
            </Button>
          </div>
        </div>

        <div
          className="mt-14 lg:mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 animate-fade-in-up"
          style={{ animationDelay: "240ms" }}
        >
          {quickFacts.map((fact) => (
            <div
              key={fact.label}
              className="group flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl card-surface card-hover"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center group-hover:from-terracotta-500/25 group-hover:to-ochre-500/25 transition-colors duration-200">
                <fact.icon className="h-5 w-5 text-terracotta-500 dark:text-terracotta-400" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-caption-sm text-muted-foreground uppercase tracking-wide">
                  {fact.label}
                </p>
                <p className="font-sans text-label font-medium text-foreground truncate">
                  {fact.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => onNavigate("#taxonomy")}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 items-center justify-center w-10 h-10 rounded-full border border-border/60 bg-card/70 text-muted-foreground hover:text-foreground hover:border-terracotta-500/40 transition-colors animate-bounce"
        aria-label="Scroll to taxonomy"
      >
        <ChevronDown className="h-5 w-5" aria-hidden="true" />
      </button>
    </section>
  )
}
