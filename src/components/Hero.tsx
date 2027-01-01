"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sun, Scale, Ruler, Clock, MapPin, Shield, Sparkles } from "lucide-react"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const quickFacts = [
    { icon: MapPin, label: "Distribution", value: "Central Australia" },
    { icon: Ruler, label: "Adult size", value: "40–60 cm" },
    { icon: Scale, label: "Weight", value: "350–600 g" },
    { icon: Clock, label: "Lifespan", value: "10–15 years" },
    { icon: Sun, label: "Activity", value: "Diurnal" },
    { icon: Shield, label: "Status", value: "IUCN LC" },
  ]

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-mesh pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.08) 100%)" }} aria-hidden="true" />

      <div className="relative z-10 container-wide py-20">
        <div className="max-w-[70ch]">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in-up" style={{ animationDelay: isVisible ? "0ms" : "100ms" }}>
            <Sparkles className="h-4 w-4 text-terracotta-500" />
            <span className="font-sans text-label-sm text-[rgb(var(--foreground))]">
              <span className="gradient-text">Pogona vitticeps</span>
            </span>
            <Separator orientation="vertical" className="h-5 bg-border/50 mx-2" />
            <span className="text-caption text-[rgb(var(--muted-foreground))]">Zentralbartagame</span>
          </div>

          <h1 className="txt-display-xl font-display font-medium tracking-tight mb-6 animate-fade-in-up" style={{ animationDelay: isVisible ? "100ms" : "200ms" }}>
            <i className="species-name gradient-text">Pogona vitticeps</i>
            <br />
            <span className="font-normal txt-display-lg text-[rgb(var(--foreground))]/90">Central Bearded Dragon</span>
          </h1>

          <p className="txt-body-lg text-[rgb(var(--muted-foreground))] max-w-prose mb-12 animate-fade-in-up" style={{ animationDelay: isVisible ? "200ms" : "300ms" }}>
            The definitive digital field guide for the most kept lizard in herpetoculture.
            <br className="hidden sm:block" />
            Taxonomy, husbandry, nutrition, behavior, and conservation — authored with scientific rigor.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-start gap-4 animate-fade-in-up" style={{ animationDelay: isVisible ? "300ms" : "400ms" }}>
            <Button size="lg" className="gap-3" onClick={() => document.getElementById('taxonomy')?.scrollIntoView({ behavior: 'smooth' })}>
              <span>Begin exploration</span>
              <ChevronDown className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent" onClick={() => document.getElementById('taxonomy')?.scrollIntoView({ behavior: 'smooth' })}>
              View taxonomy
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 stagger animate-fade-in-up" style={{ animationDelay: isVisible ? "400ms" : "500ms" }}>
            {quickFacts.map((fact, index) => (
              <div
                key={fact.label}
                className="group flex items-center gap-3 p-4 rounded-xl card-surface card-hover transition-all duration-200"
                style={{ transitionDelay: `${index * 40}ms` }}
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center group-hover:from-terracotta-500/25 group-hover:to-ochre-500/25 transition-colors duration-200">
                  <fact.icon className="h-5 w-5 text-terracotta-500 group-hover:text-terracotta-400 transition-colors" />
                </div>
                <div className="min-w-0">
                  <p className="text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">{fact.label}</p>
                  <p className="font-sans text-label font-medium text-[rgb(var(--foreground))] truncate">{fact.value}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => document.getElementById('taxonomy')?.scrollIntoView({ behavior: 'smooth' })}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[rgb(var(--muted-foreground))]/60 hover:text-[rgb(var(--foreground))] transition-colors animate-bounce"
            aria-label="Scroll to taxonomy"
          >
            <ChevronDown className="h-8 w-8" />
          </button>
        </div>
      </div>
    </section>
  )
}