"use client"

import { useEffect, useRef, useState } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import {
  TreePine, Bug, Sun, Zap, Heart, Brain, Shield, Leaf,
  Clock, Bone, CircleAlert as CircleAlertIcon,
  Thermometer, MousePointer2, Wind,
  RotateCcw, CornerUpRight, XCircle
} from "lucide-react"
import { plantFoods, animalFoods, supplements, feedingSchedule, toxicFoods } from "@/data/diet"
import { behaviors, dailyCycle, stressSignals } from "@/data/behavior"
import { anatomy, reproduction, healthIssues } from "@/data/biology"

function TabPanel({ isActive, children, id }: { isActive: boolean; children: React.ReactNode; id: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!isActive) {
      setIsVisible(false)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [isActive])

  return (
    <div
      ref={ref}
      className={`stagger-children ${isVisible ? "active" : ""}`}
      role="tabpanel"
      id={id}
      aria-hidden={!isActive}
    >
      {children}
    </div>
  )
}

const habitatContent = (
  <div className="space-y-8">
    <div className="grid md:grid-cols-2 gap-6 stagger-children">
      <div className="liquid-glass-card p-6 card-hover reveal reveal-left" onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
        e.currentTarget.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
      }}>
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500/30 to-ochre-500/30 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(var(--accent),0.3)]">
            <TreePine className="h-5 w-5 text-terracotta-500" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">Natural Habitat</h3>
            <p className="text-caption text-[rgb(var(--muted-foreground))]">Geographic range and biome preferences</p>
          </div>
        </div>
        <div className="prose-custom space-y-4">
          <p>
            <i className="species-name shiny-text">Pogona vitticeps</i> inhabits the arid and semi-arid regions of central Australia.
            Its range extends across the Northern Territory, South Australia, Queensland, and New South Wales.
          </p>
          <p>
            Preferred biotopes include open dry woodlands, mallee scrubland, spinifex grassland,
            and desert margins with scattered trees and rocky outcrops. The animals are primarily terrestrial
            but readily climb branches, rocks, and termite mounds for basking and surveillance.
          </p>
        </div>
      </div>

      <div className="liquid-glass-card p-6 card-hover reveal reveal-right" onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
        e.currentTarget.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
      }}>
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-spinifex-500/30 to-emerald-500/30 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(100,140,100,0.4)]">
            <Sun className="h-5 w-5 text-spinifex-500" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">Climate &amp; Seasons</h3>
            <p className="text-caption text-[rgb(var(--muted-foreground))]">Temperature ranges and seasonal cycles</p>
          </div>
        </div>
        <div className="prose-custom space-y-4">
          <p>
            Central Australia experiences extreme temperature fluctuations: summer daytime highs exceed 40 °C,
            while winter nights can drop below freezing. The species is active year-round but reduces activity
            during the hottest and coldest periods.
          </p>
          <p>
            Rainfall is sparse and unpredictable (150–300 mm annually), concentrated in summer storms.
            The animals obtain most moisture from food and metabolic water, supplemented by dew and occasional drinking.
          </p>
        </div>
      </div>
    </div>

    <div className="liquid-glass-card p-6 card-hover stagger-children" onMouseMove={(e) => {
      const rect = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
      e.currentTarget.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
    }}>
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ochre-500/30 to-amber-500/30 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(var(--ochre),0.3)]">
          <Wind className="h-5 w-5 text-ochre-500" />
        </div>
        <div>
          <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">Microhabitat Preferences</h3>
          <p className="text-caption text-[rgb(var(--muted-foreground))]">Key environmental features for survival</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <Badge variant="terracotta" className="px-4 py-2 text-label-sm group-hover:scale-105 transition-transform card-hover">Xeric adapted</Badge>
        <Badge variant="spinifex" className="px-4 py-2 text-label-sm group-hover:scale-105 transition-transform card-hover">Wind-protected refugia</Badge>
        <Badge variant="ochre" className="px-4 py-2 text-label-sm group-hover:scale-105 transition-transform card-hover">Solar-exposed basking</Badge>
        <Badge variant="terracotta" className="px-4 py-2 text-label-sm group-hover:scale-105 transition-transform card-hover">Rock crevices &amp; burrows</Badge>
        <Badge variant="spinifex" className="px-4 py-2 text-label-sm group-hover:scale-105 transition-transform card-hover">Termite mounds</Badge>
        <Badge variant="ochre" className="px-4 py-2 text-label-sm group-hover:scale-105 transition-transform card-hover">Fallen timber</Badge>
      </div>
    </div>
  </div>
)

const dietContent = (
  <div className="space-y-8">
    <div className="liquid-glass-card p-6 card-hover stagger-children" onMouseMove={(e) => {
      const rect = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
      e.currentTarget.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
    }}>
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-terracotta-500/30 to-ochre-500/30 flex items-center justify-center shadow-[0_0_30px_-5px_rgba(var(--accent),0.3)]">
          <Bug className="h-6 w-6 text-terracotta-500" />
        </div>
        <div>
          <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">Diet Composition</h3>
          <p className="text-caption text-[rgb(var(--muted-foreground))]">Omnivorous — shifting ratio with age</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="font-display text-label font-medium text-terracotta-500 mb-3 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center">
              <Leaf className="h-4 w-4 text-terracotta-500" />
            </div>
            Plant Matter <span className="text-caption text-[rgb(var(--muted-foreground))]">(60–80% adult)</span>
          </h4>
          <ul className="space-y-3 stagger-children">
            {plantFoods.map((item, index) => (
              <li key={item} className="group relative flex items-start gap-4 p-4 rounded-xl liquid-glass-card hover:border-terracotta-500/40 hover:translate-x-1 transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
                <div className="absolute inset-0 bg-gradient-to-r from-terracotta-500/5 to-ochre-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center group-hover:from-terracotta-500/40 group-hover:to-ochre-500/40 transition-colors duration-300 z-10">
                  <Leaf className="h-5 w-5 text-terracotta-500" />
                </div>
                <div className="relative flex-1 z-10">
                  <p className="font-display font-medium text-terracotta-500 group-hover:text-terracotta-400 transition-colors shiny-text">{item}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-label font-medium text-ochre-500 mb-3 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-ochre-500/20 to-amber-500/20 flex items-center justify-center">
              <Bug className="h-4 w-4 text-ochre-500" />
            </div>
            Animal Matter <span className="text-caption text-[rgb(var(--muted-foreground))]">(20–40% adult)</span>
          </h4>
          <ul className="space-y-3 stagger-children">
            {animalFoods.map((item, index) => (
              <li key={item.name} className="group relative flex items-start gap-4 p-4 rounded-xl liquid-glass-card hover:border-ochre-500/40 hover:translate-x-1 transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
                <div className="absolute inset-0 bg-gradient-to-r from-ochre-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-ochre-500/20 to-amber-500/20 flex items-center justify-center group-hover:from-ochre-500/40 group-hover:to-amber-500/40 transition-colors duration-300 z-10">
                  <Bug className="h-5 w-5 text-ochre-500" />
                </div>
                <div className="relative flex-1 z-10">
                  <p className="font-display font-medium text-ochre-500 group-hover:text-ochre-400 transition-colors shiny-text">{item.name}</p>
                  <p className="text-caption text-[rgb(var(--muted-foreground))] mt-0.5">{item.notes}</p>
                  {item.staple && <Badge variant="spinifex" className="mt-2 text-caption-sm">Staple</Badge>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-3 stagger-children mt-6">
        <AccordionItem value="supplements">
          <AccordionTrigger className="flex items-center gap-3 group hover:text-terracotta-500 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center group-hover:from-terracotta-500/30 group-hover:to-ochre-500/30 transition-colors duration-300">
              <Zap className="h-5 w-5 text-terracotta-500" />
            </div>
            <span className="font-display text-label font-medium text-[rgb(var(--foreground))]">Supplementation Protocol</span>
          </AccordionTrigger>
          <AccordionContent className="prose-custom pt-2 stagger-children">
            {supplements.map((item) => (
              <p key={item.name} className="mb-4"><strong>{item.name}:</strong> {item.frequency} — {item.notes}</p>
            ))}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="schedule">
          <AccordionTrigger className="flex items-center gap-3 group hover:text-terracotta-500 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center group-hover:from-terracotta-500/30 group-hover:to-ochre-500/30 transition-colors duration-300">
              <Clock className="h-5 w-5 text-terracotta-500" />
            </div>
            <span className="font-display text-label font-medium text-[rgb(var(--foreground))]">Feeding Schedule by Age</span>
          </AccordionTrigger>
          <AccordionContent className="prose-custom pt-2 stagger-children">
            {feedingSchedule.map((row) => (
              <p key={row.age} className="mb-3"><strong>{row.age}:</strong> {row.frequency} — {row.ratio} — Prey: {row.preySize}</p>
            ))}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="toxic">
          <AccordionTrigger className="flex items-center gap-3 group hover:text-terracotta-500 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center group-hover:from-terracotta-500/30 group-hover:to-ochre-500/30 transition-colors duration-300">
              <CircleAlertIcon className="h-5 w-5 text-terracotta-500" />
            </div>
            <span className="font-display text-label font-medium text-[rgb(var(--foreground))]">Toxic &amp; Unsuitable Foods</span>
          </AccordionTrigger>
          <AccordionContent className="prose-custom pt-2 stagger-children">
            <ul className="list-disc list-inside space-y-2">
              {toxicFoods.map((item, index) => (
                <li key={item} className="group relative p-3 rounded-xl liquid-glass-card hover:border-terracotta-500/40 hover:translate-x-[-2px] transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
                  <div className="absolute inset-0 bg-gradient-to-r from-terracotta-500/5 to-ochre-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-start gap-3 z-10">
                    <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-terracotta-500/25 to-ochre-500/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <XCircle className="h-4 w-4 text-terracotta-500" />
                    </div>
                    <span className="font-sans text-body-sm text-[rgb(var(--foreground))] group-hover:text-terracotta-600 transition-colors shiny-text">{item}</span>
                  </div>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  </div>
)

const behaviorContent = (
  <div className="space-y-8">
    <div className="liquid-glass-card p-6 card-hover stagger-children" onMouseMove={(e) => {
      const rect = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
      e.currentTarget.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
    }}>
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-terracotta-500/30 to-ochre-500/30 flex items-center justify-center shadow-[0_0_30px_-5px_rgba(var(--accent),0.3)]">
          <Brain className="h-6 w-6 text-terracotta-500" />
        </div>
        <div>
          <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">Behavioral Repertoire</h3>
          <p className="text-caption text-[rgb(var(--muted-foreground))]">Social signals, thermoregulation, and defense</p>
        </div>
      </div>

      <div className="space-y-3 stagger-children">
        {behaviors.map((item, index) => (
          <div key={item.name} className="group relative flex items-start gap-4 p-4 rounded-xl liquid-glass-card hover:border-terracotta-500/40 hover:translate-x-1 transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
            <div className="absolute inset-0 bg-gradient-to-r from-terracotta-500/5 to-ochre-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center group-hover:from-terracotta-500/40 group-hover:to-ochre-500/40 transition-colors duration-300 z-10">
              <MousePointer2 className="h-6 w-6 text-terracotta-500" />
            </div>
            <div className="relative flex-1 z-10">
              <p className="font-display font-medium text-terracotta-500 group-hover:text-terracotta-400 transition-colors shiny-text">{item.name}</p>
              <p className="text-caption text-[rgb(var(--muted-foreground))] mt-0.5">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-6 stagger-children">
      <div className="liquid-glass-card p-6 card-hover" onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
        e.currentTarget.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
      }}>
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ochre-500/30 to-amber-500/30 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(var(--ochre),0.3)]">
            <Sun className="h-5 w-5 text-ochre-500" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">Daily Activity Cycle</h3>
            <p className="text-caption text-[rgb(var(--muted-foreground))]">Circadian rhythm and thermoregulation</p>
          </div>
        </div>
        <div className="space-y-3 stagger-children">
          {dailyCycle.map((item, index) => (
            <div key={item.phase} className="group relative flex items-center gap-3 p-3 rounded-xl liquid-glass-card hover:border-ochre-500/40 hover:translate-x-1 transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
              <div className="absolute inset-0 bg-gradient-to-r from-ochre-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex-shrink-0 w-24 text-right font-mono text-data text-terracotta-500 z-10">{item.time}</div>
              <div className="relative flex-1 z-10">
                <p className="font-display text-label font-medium text-[rgb(var(--foreground))] shiny-text">{item.behavior}</p>
                <p className="text-caption text-[rgb(var(--muted-foreground))]">Temp: {item.temp}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="liquid-glass-card p-6 card-hover" onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
        e.currentTarget.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
      }}>
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500/30 to-ochre-500/30 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(var(--accent),0.3)]">
            <CircleAlertIcon className="h-5 w-5 text-terracotta-500" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">Stress Signals</h3>
            <p className="text-caption text-[rgb(var(--muted-foreground))]">Recognize and address welfare concerns</p>
          </div>
        </div>
        <ul className="space-y-3 stagger-children">
          {stressSignals.acute.map((item, index) => (
            <li key={`acute-${item}`} className="group relative p-3 rounded-xl liquid-glass-card hover:border-terracotta-500/40 hover:translate-x-[-2px] transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
              <div className="absolute inset-0 bg-gradient-to-r from-terracotta-500/5 to-ochre-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-start gap-3 z-10">
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-terracotta-500/25 to-ochre-500/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <CircleAlertIcon className="h-4 w-4 text-terracotta-500" />
                </div>
                <span className="font-sans text-body-sm text-[rgb(var(--foreground))] group-hover:text-terracotta-600 transition-colors shiny-text">{item} (acute)</span>
              </div>
            </li>
          ))}
          {stressSignals.chronic.map((item, index) => (
            <li key={`chronic-${item}`} className="group relative p-3 rounded-xl liquid-glass-card hover:border-ochre-500/40 hover:translate-x-[-2px] transition-all duration-300" style={{ transitionDelay: `${(stressSignals.acute.length + index) * 50}ms` }}>
              <div className="absolute inset-0 bg-gradient-to-r from-ochre-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-start gap-3 z-10">
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-ochre-500/25 to-amber-500/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <CircleAlertIcon className="h-4 w-4 text-ochre-500" />
                </div>
                <span className="font-sans text-body-sm text-[rgb(var(--foreground))] group-hover:text-ochre-600 transition-colors shiny-text">{item} (chronic)</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
)

const biologyContent = (
  <div className="space-y-8">
    <div className="liquid-glass-card p-6 card-hover stagger-children" onMouseMove={(e) => {
      const rect = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
      e.currentTarget.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
    }}>
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-terracotta-500/30 to-ochre-500/30 flex items-center justify-center shadow-[0_0_30px_-5px_rgba(var(--accent),0.3)]">
          <Bone className="h-6 w-6 text-terracotta-500" />
        </div>
        <div>
          <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">Anatomy &amp; Physiology</h3>
          <p className="text-caption text-[rgb(var(--muted-foreground))]">Adaptations for arid environments</p>
        </div>
      </div>

      <div className="space-y-3 stagger-children">
        {anatomy.map((item, index) => (
          <div key={item.name} className="group relative flex items-start gap-4 p-4 rounded-xl liquid-glass-card hover:border-terracotta-500/40 hover:translate-x-1 transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
            <div className="absolute inset-0 bg-gradient-to-r from-terracotta-500/5 to-ochre-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center group-hover:from-terracotta-500/40 group-hover:to-ochre-500/40 transition-colors duration-300 z-10">
              <Thermometer className="h-6 w-6 text-terracotta-500" />
            </div>
            <div className="relative flex-1 z-10">
              <p className="font-display font-medium text-terracotta-500 group-hover:text-terracotta-400 transition-colors shiny-text">{item.name}</p>
              <p className="text-caption text-[rgb(var(--muted-foreground))] mt-0.5">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-6 stagger-children">
      <div className="liquid-glass-card p-6 card-hover" onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
        e.currentTarget.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
      }}>
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-spinifex-500/30 to-emerald-500/30 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(100,140,100,0.3)]">
            <RotateCcw className="h-5 w-5 text-spinifex-500" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">Reproduction</h3>
            <p className="text-caption text-[rgb(var(--muted-foreground))]">Breeding biology and lifecycle</p>
          </div>
        </div>
        <div className="space-y-3 stagger-children">
          {reproduction.map((item, index) => (
            <div key={item.label} className="group relative flex items-start gap-4 p-4 rounded-xl liquid-glass-card hover:border-spinifex-500/40 hover:translate-x-1 transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
              <div className="absolute inset-0 bg-gradient-to-r from-spinifex-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-spinifex-500/20 to-emerald-500/20 flex items-center justify-center group-hover:from-spinifex-500/40 group-hover:to-emerald-500/40 transition-colors duration-300 z-10">
                <CornerUpRight className="h-5 w-5 text-spinifex-500" />
              </div>
              <div className="relative flex-1 z-10">
                <p className="font-display text-label font-medium text-spinifex-500 group-hover:text-spinifex-400 transition-colors shiny-text">{item.label}</p>
                <p className="text-caption text-[rgb(var(--muted-foreground))] mt-0.5">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="liquid-glass-card p-6 card-hover" onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
        e.currentTarget.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
      }}>
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ochre-500/30 to-amber-500/30 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(var(--ochre),0.3)]">
            <Shield className="h-5 w-5 text-ochre-500" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">Common Health Issues</h3>
            <p className="text-caption text-[rgb(var(--muted-foreground))]">Prevention and early recognition</p>
          </div>
        </div>
        <div className="space-y-3 stagger-children">
          {healthIssues.map((item, index) => (
            <div key={item.name} className="group relative flex items-start gap-4 p-4 rounded-xl liquid-glass-card hover:border-ochre-500/40 hover:translate-x-1 transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
              <div className="absolute inset-0 bg-gradient-to-r from-ochre-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-ochre-500/20 to-amber-500/20 flex items-center justify-center group-hover:from-ochre-500/40 group-hover:to-amber-500/40 transition-colors duration-300 z-10">
                <Heart className="h-5 w-5 text-ochre-500" />
              </div>
              <div className="relative flex-1 z-10">
                <p className="font-display text-label font-medium text-ochre-500 group-hover:text-ochre-400 transition-colors shiny-text">{item.name}</p>
                <p className="text-caption text-[rgb(var(--muted-foreground))] mt-0.5">Cause: {item.cause}</p>
                <p className="text-caption text-[rgb(var(--muted-foreground))] mt-0.5">Signs: {item.signs}</p>
                <p className="font-sans text-caption-sm text-spinifex-600 dark:text-spinifex-400 mt-1">→ {item.prevention}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
)

export function InfoSections() {
  const [activeTab, setActiveTab] = useState("habitat")
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const tabs = [
    { id: "habitat", label: "Habitat", icon: TreePine, content: habitatContent },
    { id: "diet", label: "Diet", icon: Bug, content: dietContent },
    { id: "behavior", label: "Behavior", icon: Brain, content: behaviorContent },
    { id: "biology", label: "Biology", icon: Bone, content: biologyContent },
  ]

  return (
    <section id="biology" ref={sectionRef} className="py-24 reveal" style={{ transitionDelay: isVisible ? "0ms" : "200ms" }}>
      <div className="container-wide">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16 reveal reveal-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="font-sans text-label-sm text-[rgb(var(--foreground))]">
              <span className="shiny-text">Biology</span>
            </span>
          </div>
          <h2 className="txt-display-md font-display font-medium tracking-tight text-[rgb(var(--foreground))] mb-4 shiny-text">
            Biology &amp; Natural History
          </h2>
          <p className="txt-body-lg text-[rgb(var(--muted-foreground))] max-w-prose mx-auto">
            Explore the ecology, physiology, and behavior of the central bearded dragon.
          </p>
        </div>

        {/* Tabs with liquid glass styling */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-4 mb-10 liquid-glass-card p-1">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="relative flex items-center justify-center gap-2 px-4 py-3 text-label-sm font-medium rounded-lg
                  data-[state=active]:bg-[rgb(var(--background))] data-[state=active]:shadow-lg data-[state=active]:text-[rgb(var(--foreground))]
                  data-[state=inactive]:text-[rgb(var(--muted-foreground))]
                  hover:data-[state=inactive]:text-[rgb(var(--foreground))]
                  transition-all duration-300 ease-out"
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabPanel key={tab.id} isActive={activeTab === tab.id} id={`panel-${tab.id}`}>
              {tab.content}
            </TabPanel>
          ))}
        </Tabs>
      </div>
    </section>
  )
}