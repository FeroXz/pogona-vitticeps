"use client"

import { useEffect, useRef, useState } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  TreePine, Bug, Sun, Zap, Heart, Brain, Shield, Leaf,
  Clock, Sparkles, Bone, CircleAlert as CircleAlertIcon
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
      <div className="glass-strong rounded-2xl p-6 card-hover reveal reveal-left">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center">
            <TreePine className="h-5 w-5 text-terracotta-500" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Natural Habitat</h3>
            <p className="text-caption text-[rgb(var(--muted-foreground))]">Geographic range and biome preferences</p>
          </div>
        </div>
        <div className="prose-custom space-y-4">
          <p>
            <i className="species-name gradient-text">Pogona vitticeps</i> inhabits the arid and semi-arid regions of central Australia.
            Its range extends across the Northern Territory, South Australia, Queensland, and New South Wales.
          </p>
          <p>
            Preferred biotopes include open dry woodlands, mallee scrubland, spinifex grassland,
            and desert margins with scattered trees and rocky outcrops. The animals are primarily terrestrial
            but readily climb branches, rocks, and termite mounds for basking and surveillance.
          </p>
        </div>
      </div>

      <div className="glass-strong rounded-2xl p-6 card-hover reveal reveal-right">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-spinifex-500/20 to-emerald-500/20 flex items-center justify-center">
            <Sun className="h-5 w-5 text-spinifex-500" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Climate &amp; Seasons</h3>
            <p className="text-caption text-[rgb(var(--muted-foreground))]">Temperature ranges and seasonal cycles</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6 stagger-children">
          <div className="p-4 rounded-xl glass card-hover group hover:border-terracotta-500/30 transition-all duration-300">
            <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide mb-2">Summer</p>
            <p className="font-display text-heading-sm font-medium text-[rgb(var(--foreground))] gradient-text">35–45 °C</p>
            <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-1">Day • 20–25 °C night</p>
          </div>
          <div className="p-4 rounded-xl glass card-hover group hover:border-terracotta-500/30 transition-all duration-300">
            <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide mb-2">Winter</p>
            <p className="font-display text-heading-sm font-medium text-[rgb(var(--foreground))] gradient-text-warm">18–25 °C</p>
            <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-1">Day • 5–15 °C night</p>
          </div>
        </div>
        <div className="prose-custom stagger-children">
          <p>
            During cooler months (May–August) the animals enter brumation — a period of reduced activity
            and feeding. This seasonal rhythm is essential for long-term health and reproductive cycling.
          </p>
        </div>
      </div>
    </div>

    <div className="glass-strong rounded-2xl p-6 card-hover stagger-children">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ochre-500/20 to-amber-500/20 flex items-center justify-center">
          <Leaf className="h-5 w-5 text-ochre-500" />
        </div>
        <div>
          <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Microhabitat Requirements</h3>
          <p className="text-caption text-[rgb(var(--muted-foreground))]">Key environmental features for survival</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 stagger-children">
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
    <div className="glass-strong rounded-2xl p-6 card-hover stagger-children">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center">
          <Bug className="h-5 w-5 text-terracotta-500" />
        </div>
        <div>
          <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Dietary Strategy: Opportunistic Omnivore</h3>
          <p className="text-caption text-[rgb(var(--muted-foreground))]">Ontogenetic shift from insectivory to herbivory</p>
        </div>
      </div>
      <div className="prose-custom space-y-4 stagger-children">
        <p>
          Bearded dragons are opportunistic omnivores. In the wild their diet varies seasonally and ontogenetically.
          Juveniles are ~80% insectivorous; adults shift to 70–80% plant matter. This ontogenetic shift
          must be replicated in captivity for long-term health.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 stagger-children">
        <div className="glass-strong rounded-2xl p-6 card-hover group hover:border-terracotta-500/30 transition-all duration-300">
          <h4 className="font-display text-heading-sm text-spinifex-700 dark:text-spinifex-300 mb-4 flex items-center gap-2">
            <Leaf className="h-5 w-5" /> Plant Matter (Adult: 70–80%)
          </h4>
          <ul className="columns-2 md:columns-3 space-y-2 text-body-sm text-[rgb(var(--muted-foreground))] stagger-children">
            {plantFoods.map((food) => (
              <li key={food} className="flex items-center gap-2 group hover:text-spinifex-500 transition-colors">
                <span className="text-spinifex-500">•</span> <span className="group-hover:text-spinifex-600 transition-colors">{food}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-strong rounded-2xl p-6 card-hover group hover:border-terracotta-500/30 transition-all duration-300">
          <h4 className="font-display text-heading-sm text-terracotta-700 dark:text-terracotta-300 mb-4 flex items-center gap-2">
            <Bug className="h-5 w-5" /> Animal Matter (Adult: 20–30%)
          </h4>
          <ul className="space-y-3 stagger-children">
            {animalFoods.map((item) => (
              <li key={item.name} className="flex items-start gap-3 p-3 rounded-xl glass card-hover group hover:border-terracotta-500/30 transition-all duration-300">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center group-hover:from-terracotta-500/30 group-hover:to-ochre-500/30 transition-colors duration-300">
                  <Bug className="h-4 w-4 text-terracotta-500" />
                </div>
                <div className="flex-1">
                  <p className="font-display font-medium text-terracotta-500 group-hover:text-terracotta-400 transition-colors">{item.name}</p>
                  <p className="text-caption text-[rgb(var(--muted-foreground))] mt-0.5">{item.notes}</p>
                  {item.staple && <Badge variant="spinifex" className="mt-2 text-caption-sm">Staple</Badge>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>

    <Accordion type="single" collapsible className="w-full space-y-3 stagger-children">
      <AccordionItem value="supplements">
        <AccordionTrigger className="flex items-center gap-3 group hover:text-terracotta-500 transition-colors">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center group-hover:from-terracotta-500/30 group-hover:to-ochre-500/30 transition-colors duration-300">
            <Zap className="h-5 w-5 text-terracotta-500" />
          </div>
          <span className="font-display text-heading-sm">Supplementation &amp; Hydration</span>
        </AccordionTrigger>
        <AccordionContent className="prose-custom pt-2 stagger-children">
          <div className="grid md:grid-cols-4 gap-4">
            {supplements.map((s) => (
              <div key={s.name} className="p-4 rounded-xl glass card-hover group hover:border-terracotta-500/30 transition-all duration-300">
                <h5 className="font-display text-label font-medium text-[rgb(var(--foreground))] mb-1">{s.name}</h5>
                <p className="text-body-sm text-[rgb(var(--muted-foreground))]">{s.frequency}</p>
                <p className="text-caption text-[rgb(var(--muted-foreground))] mt-1">{s.notes}</p>
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="schedule">
        <AccordionTrigger className="flex items-center gap-3 group hover:text-terracotta-500 transition-colors">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center group-hover:from-terracotta-500/30 group-hover:to-ochre-500/30 transition-colors duration-300">
            <Heart className="h-5 w-5 text-terracotta-500" />
          </div>
          <span className="font-display text-heading-sm">Feeding Schedule by Age</span>
        </AccordionTrigger>
        <AccordionContent className="pt-2 stagger-children">
          <ScrollArea className="scrollbar-thin">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 font-display text-label text-[rgb(var(--foreground))]">Age</th>
                  <th className="pb-3 font-display text-label text-[rgb(var(--foreground))]">Frequency</th>
                  <th className="pb-3 font-display text-label text-[rgb(var(--foreground))]">Insect : Plant</th>
                  <th className="pb-3 font-display text-label text-[rgb(var(--foreground))]">Prey Size</th>
                </tr>
              </thead>
              <tbody className="text-[rgb(var(--muted-foreground))] stagger-children">
                {feedingSchedule.map((row) => (
                  <tr key={row.age} className="border-b border-border/50 hover:bg-[rgb(var(--muted))]/30 transition-colors">
                    <td className="py-3 font-display text-label font-medium text-[rgb(var(--foreground))]">{row.age}</td>
                    <td className="py-3 font-sans text-body-sm">{row.frequency}</td>
                    <td className="py-3 font-mono text-data gradient-text">{row.ratio}</td>
                    <td className="py-3 font-mono text-data">{row.preySize}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollArea>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="toxic">
        <AccordionTrigger className="flex items-center gap-3 group hover:text-terracotta-500 transition-colors">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center group-hover:from-terracotta-500/30 group-hover:to-ochre-500/30 transition-colors duration-300">
            <Shield className="h-5 w-5 text-terracotta-500" />
          </div>
          <span className="font-display text-heading-sm">Toxic &amp; Unsuitable Foods</span>
        </AccordionTrigger>
        <AccordionContent className="prose-custom pt-2 stagger-children">
          <ul className="columns-2 md:columns-3 space-y-2">
            {toxicFoods.map((food) => (
              <li key={food} className="flex items-center gap-2 p-2 rounded-lg glass hover:bg-terracotta-500/5 hover:text-terracotta-500 transition-all duration-200">
                <span className="text-terracotta-500 font-mono">✗</span> <span className="group-hover:text-terracotta-600 transition-colors">{food}</span>
              </li>
            ))}
          </ul>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  </div>
)

const behaviorContent = (
  <div className="space-y-8">
    <div className="grid md:grid-cols-2 gap-6 stagger-children">
      <div className="glass-strong rounded-2xl p-6 card-hover group hover:border-terracotta-500/30 transition-all duration-300">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center">
            <Brain className="h-5 w-5 text-terracotta-500" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Social Signals &amp; Communication</h3>
            <p className="text-caption text-[rgb(var(--muted-foreground))]">Visual displays and their meanings</p>
          </div>
        </div>
        <div className="space-y-4 stagger-children">
          {behaviors.map((b, index) => (
            <div
              key={b.name}
              className="group p-4 rounded-xl glass card-hover hover:border-terracotta-500/30 hover:scale-[1.01] transition-all duration-300"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center group-hover:from-terracotta-500/30 group-hover:to-ochre-500/30 transition-colors duration-300">
                  <Zap className="h-6 w-6 text-terracotta-500" />
                </div>
                <div className="flex-1">
                  <p className="font-display text-label font-medium text-[rgb(var(--foreground))] group-hover:text-terracotta-500 transition-colors">{b.name}</p>
                  <p className="font-sans text-body-sm text-[rgb(var(--muted-foreground))] mt-1">{b.description}</p>
                  <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] mt-2"><span className="font-medium">Trigger:</span> {b.trigger}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-strong rounded-2xl p-6 card-hover group hover:border-terracotta-500/30 transition-all duration-300">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-spinifex-500/20 to-emerald-500/20 flex items-center justify-center">
            <Sun className="h-5 w-5 text-spinifex-500" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Daily Activity Cycle</h3>
            <p className="text-caption text-[rgb(var(--muted-foreground))]">Thermoregulation-driven behavioral patterns</p>
          </div>
        </div>
        <div className="space-y-3 stagger-children">
          {dailyCycle.map((phase, index) => (
            <div
              key={phase.phase}
              className="group p-4 rounded-xl glass card-hover hover:border-terracotta-500/30 hover:translate-x-1 transition-all duration-300"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-24">
                  <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">{phase.phase}</p>
                  <p className="font-mono text-data-sm gradient-text animate-gradient">{phase.time}</p>
                </div>
                <Separator orientation="vertical" className="h-10 bg-border/30 group-hover:bg-terracotta-500/30 transition-colors" />
                <div className="flex-1">
                  <p className="font-display text-label font-medium text-[rgb(var(--foreground))]">{phase.behavior}</p>
                  <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-0.5">Body temp: {phase.temp}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="glass-strong rounded-2xl p-6 card-hover stagger-children">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center">
          <CircleAlertIcon className="h-5 w-5 text-terracotta-500" />
        </div>
        <div>
          <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Stress Signals — Acute vs. Chronic</h3>
          <p className="text-caption text-[rgb(var(--muted-foreground))]">Recognizing and preventing distress</p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6 stagger-children">
        <div className="p-4 rounded-xl bg-terracotta-50 dark:bg-terracotta-950/30 border border-terracotta-200 dark:border-terracotta-800 card-hover group hover:border-terracotta-500/30 transition-all duration-300">
          <h5 className="font-display text-label font-medium text-terracotta-700 dark:text-terracotta-300 mb-3 flex items-center gap-2">
            <Zap className="h-5 w-5" /> Acute (Immediate)
          </h5>
          <ul className="space-y-2 stagger-children">
            {stressSignals.acute.map((s, i) => (
              <li key={s} className="flex items-center gap-2 text-body-sm text-[rgb(var(--muted-foreground))] group-hover:text-terracotta-500 transition-colors" style={{ transitionDelay: `${i * 50}ms` }}>
                <span className="text-terracotta-500">•</span> {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="p-4 rounded-xl bg-ochre-50 dark:bg-ochre-950/30 border border-ochre-200 dark:border-ochre-800 card-hover group hover:border-ochre-500/30 transition-all duration-300">
          <h5 className="font-display text-label font-medium text-ochre-700 dark:text-ochre-300 mb-3 flex items-center gap-2">
            <Clock className="h-5 w-5" /> Chronic (Sustained)
          </h5>
          <ul className="space-y-2 stagger-children">
            {stressSignals.chronic.map((s, i) => (
              <li key={s} className="flex items-center gap-2 text-body-sm text-[rgb(var(--muted-foreground))] group-hover:text-ochre-500 transition-colors" style={{ transitionDelay: `${i * 50}ms` }}>
                <span className="text-ochre-500">•</span> {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
)

const biologyContent = (
  <div className="space-y-8">
    <div className="grid md:grid-cols-2 gap-6 stagger-children">
      <div className="glass-strong rounded-2xl p-6 card-hover group hover:border-terracotta-500/30 transition-all duration-300">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center">
            <Bone className="h-5 w-5 text-terracotta-500" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Anatomy &amp; Specializations</h3>
            <p className="text-caption text-[rgb(var(--muted-foreground))]">Unique morphological adaptations</p>
          </div>
        </div>
        <div className="space-y-4 stagger-children">
          {anatomy.map((a, i) => (
            <div
              key={a.name}
              className="group p-4 rounded-xl glass card-hover hover:border-terracotta-500/30 hover:translate-x-1 transition-all duration-300"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center font-display text-label font-medium text-terracotta-500 group-hover:from-terracotta-500/30 group-hover:to-ochre-500/30 transition-colors duration-300">
                  {i + 1}
                </div>
                <div>
                  <p className="font-display text-label font-medium text-[rgb(var(--foreground))] group-hover:text-terracotta-500 transition-colors">{a.name}</p>
                  <p className="font-sans text-body-sm text-[rgb(var(--muted-foreground))] mt-1">{a.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-strong rounded-2xl p-6 card-hover group hover:border-terracotta-500/30 transition-all duration-300">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ochre-500/20 to-amber-500/20 flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-ochre-500" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Reproduction &amp; Development</h3>
            <p className="text-caption text-[rgb(var(--muted-foreground))]">Life cycle and developmental milestones</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 stagger-children">
          {reproduction.map((r, index) => (
            <div
              key={r.label}
              className="group p-4 rounded-xl glass card-hover hover:border-terracotta-500/30 transition-all duration-300"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide mb-1">{r.label}</p>
              <p className="font-display text-label font-medium text-[rgb(var(--foreground))] gradient-text">{r.value}</p>
            </div>
          ))}
        </div>
        <div className="prose-custom mt-4 stagger-children">
          <p>
            Sex determination is temperature-dependent (TSD): <span className="gradient-text">26–30 °C produces males</span>, <span className="gradient-text-warm">31–33 °C produces females</span>.
            Hatchlings measure 8–10 cm SVL and are immediately independent.
          </p>
        </div>
      </div>
    </div>

    <div className="glass-strong rounded-2xl p-6 card-hover stagger-children">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center">
          <Shield className="h-5 w-5 text-terracotta-500" />
        </div>
        <div>
          <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Common Health Issues</h3>
          <p className="text-caption text-[rgb(var(--muted-foreground))]">Prevention-focused husbandry guide</p>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-4 stagger-children">
        {healthIssues.map((issue, index) => (
          <div
            key={issue.name}
            className="group p-4 rounded-xl glass card-hover hover:border-terracotta-500/30 hover:translate-y-[-2px] hover:shadow-xl transition-all duration-300"
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            <h5 className="font-display text-label font-medium text-[rgb(var(--foreground))] mb-3">{issue.name}</h5>
            <div className="space-y-2 text-caption text-[rgb(var(--muted-foreground))]">
              <p><span className="font-medium text-terracotta-500">Cause:</span> {issue.cause}</p>
              <p><span className="font-medium">Signs:</span> {issue.signs}</p>
              <p className="text-terracotta-500"><span className="font-medium">Prevention:</span> {issue.prevention}</p>
            </div>
          </div>
        ))}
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
              <span className="gradient-text animate-gradient">Biology</span>
            </span>
          </div>
          <h2 className="txt-display-md font-display font-medium tracking-tight text-[rgb(var(--foreground))] mb-4">
            Biology &amp; Natural History
          </h2>
          <p className="txt-body-lg text-[rgb(var(--muted-foreground))] max-w-prose mx-auto">
            Explore the ecology, physiology, and behavior of the central bearded dragon.
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-4 mb-10 glass rounded-xl p-1">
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