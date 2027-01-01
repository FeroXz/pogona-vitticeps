"use client"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import {
  TreePine, Bug, Sun, Zap, Heart, Brain, Shield, Leaf,
  Clock, Bone, CircleAlert, Thermometer, MousePointer2,
  RotateCcw, CornerUpRight, XCircle
} from "lucide-react"
import { plantFoods, animalFoods, supplements, feedingSchedule, toxicFoods } from "@/data/diet"
import { behaviors, dailyCycle, stressSignals } from "@/data/behavior"
import { anatomy, reproduction, healthIssues } from "@/data/biology"
import { useReveal } from "@/hooks/useReveal"

export type InfoTabId = "habitat" | "diet" | "behavior" | "biology"

interface InfoSectionsProps {
  activeTab: InfoTabId
  onTabChange: (tab: InfoTabId) => void
}

const habitatContent = (
  <div className="space-y-6">
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card-surface p-5 sm:p-7 card-hover">
        <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center shrink-0">
            <TreePine className="h-5 w-5 text-terracotta-500" aria-hidden="true" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-semibold text-foreground">Natural Habitat</h3>
            <p className="text-caption text-muted-foreground">Geographic range and biome preferences</p>
          </div>
        </div>
        <div className="prose-custom">
          <p>
            <i className="species-name gradient-text font-medium">Pogona vitticeps</i> inhabits the arid and semi-arid regions of central Australia.
            Its range extends across the Northern Territory, South Australia, Queensland, and New South Wales.
          </p>
          <p>
            Preferred biotopes include open dry woodlands, mallee scrubland, spinifex grassland,
            and desert margins with scattered trees and rocky outcrops. The animals are primarily terrestrial
            but readily climb branches, rocks, and termite mounds for basking and surveillance.
          </p>
        </div>
      </div>

      <div className="card-surface p-5 sm:p-7 card-hover">
        <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-spinifex-500/15 to-emerald-500/15 flex items-center justify-center shrink-0">
            <Sun className="h-5 w-5 text-spinifex-600 dark:text-spinifex-400" aria-hidden="true" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-semibold text-foreground">Climate &amp; Seasons</h3>
            <p className="text-caption text-muted-foreground">Temperature ranges and seasonal cycles</p>
          </div>
        </div>
        <div className="prose-custom">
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

    <div className="card-surface p-5 sm:p-7 card-hover">
      <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-ochre-500/15 to-amber-500/15 flex items-center justify-center shrink-0">
          <Leaf className="h-5 w-5 text-ochre-600 dark:text-ochre-400" aria-hidden="true" />
        </div>
        <div>
          <h3 className="txt-heading-lg font-display font-semibold text-foreground">Microhabitat Preferences</h3>
          <p className="text-caption text-muted-foreground">Key environmental features for survival</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <Badge variant="terracotta" className="px-3.5 py-1.5 text-label-sm">Xeric adapted</Badge>
        <Badge variant="spinifex" className="px-3.5 py-1.5 text-label-sm">Wind-protected refugia</Badge>
        <Badge variant="ochre" className="px-3.5 py-1.5 text-label-sm">Solar-exposed basking</Badge>
        <Badge variant="terracotta" className="px-3.5 py-1.5 text-label-sm">Rock crevices &amp; burrows</Badge>
        <Badge variant="spinifex" className="px-3.5 py-1.5 text-label-sm">Termite mounds</Badge>
        <Badge variant="ochre" className="px-3.5 py-1.5 text-label-sm">Fallen timber</Badge>
      </div>
    </div>
  </div>
)

const dietContent = (
  <div className="space-y-6">
    <div className="card-surface p-5 sm:p-7">
      <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-border/60">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center shrink-0">
          <Bug className="h-5 w-5 text-terracotta-500" aria-hidden="true" />
        </div>
        <div>
          <h3 className="txt-heading-lg font-display font-semibold text-foreground">Diet Composition</h3>
          <p className="text-caption text-muted-foreground">Omnivorous — shifting ratio with age</p>
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <h4 className="font-display text-heading-sm text-foreground mb-4 flex items-center gap-2.5">
            <Leaf className="h-4 w-4 text-spinifex-600 dark:text-spinifex-400" aria-hidden="true" />
            <span>Plant Matter</span>
            <Badge variant="spinifex" className="text-caption-sm">60–80% adult</Badge>
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {plantFoods.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-muted/35 border border-border/50 text-body-sm text-foreground"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-spinifex-500 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-heading-sm text-foreground mb-4 flex items-center gap-2.5">
            <Bug className="h-4 w-4 text-ochre-600 dark:text-ochre-400" aria-hidden="true" />
            <span>Animal Matter</span>
            <Badge variant="ochre" className="text-caption-sm">20–40% adult</Badge>
          </h4>
          <ul className="grid sm:grid-cols-2 gap-3">
            {animalFoods.map((item) => (
              <li
                key={item.name}
                className="flex items-start justify-between gap-3 p-4 rounded-xl bg-muted/35 border border-border/50 hover:border-ochre-500/40 transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-display text-label font-semibold text-foreground">{item.name}</p>
                  <p className="text-caption text-muted-foreground mt-0.5">{item.notes}</p>
                </div>
                {item.staple ? (
                  <Badge variant="spinifex" className="text-caption-sm shrink-0">Staple</Badge>
                ) : (
                  <Badge variant="ochre" className="text-caption-sm shrink-0">Treat / Limit</Badge>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-3 mt-8">
        <AccordionItem value="supplements">
          <AccordionTrigger>
            <Zap className="h-4 w-4 text-terracotta-500 shrink-0" aria-hidden="true" />
            <span>Supplementation Protocol</span>
          </AccordionTrigger>
          <AccordionContent>
            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              {supplements.map((item) => (
                <div key={item.name} className="p-3.5 rounded-xl bg-card border border-border/50">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-label font-semibold text-foreground">{item.name}</span>
                    <span className="font-mono text-data-sm text-terracotta-600 dark:text-terracotta-400 shrink-0">{item.frequency}</span>
                  </div>
                  <p className="text-caption text-muted-foreground mt-1">{item.notes}</p>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="schedule">
          <AccordionTrigger>
            <Clock className="h-4 w-4 text-terracotta-500 shrink-0" aria-hidden="true" />
            <span>Feeding Schedule by Age</span>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2 pt-1">
              {feedingSchedule.map((row) => (
                <div
                  key={row.age}
                  className="grid sm:grid-cols-[140px_120px_1fr_130px] gap-1 sm:gap-3 p-3.5 rounded-xl bg-card border border-border/50 text-body-sm"
                >
                  <span className="font-display font-semibold text-foreground">{row.age}</span>
                  <span className="font-mono text-data-sm text-terracotta-600 dark:text-terracotta-400">{row.frequency}</span>
                  <span className="text-muted-foreground">{row.ratio}</span>
                  <span className="text-muted-foreground sm:text-right">{row.preySize}</span>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="toxic">
          <AccordionTrigger>
            <CircleAlert className="h-4 w-4 text-terracotta-500 shrink-0" aria-hidden="true" />
            <span>Toxic &amp; Unsuitable Foods</span>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="grid sm:grid-cols-2 gap-2.5 pt-1">
              {toxicFoods.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-card border border-terracotta-200/70 dark:border-terracotta-900/60 text-body-sm text-foreground"
                >
                  <XCircle className="h-4 w-4 text-terracotta-500 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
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
  <div className="space-y-6">
    <div className="card-surface p-5 sm:p-7">
      <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-border/60">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center shrink-0">
          <Brain className="h-5 w-5 text-terracotta-500" aria-hidden="true" />
        </div>
        <div>
          <h3 className="txt-heading-lg font-display font-semibold text-foreground">Behavioral Repertoire</h3>
          <p className="text-caption text-muted-foreground">Social signals, thermoregulation, and defense</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3.5">
        {behaviors.map((item) => (
          <div
            key={item.name}
            className="flex items-start gap-3.5 p-4 rounded-xl bg-muted/35 border border-border/50 hover:border-terracotta-500/35 transition-colors"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center">
              <MousePointer2 className="h-5 w-5 text-terracotta-500" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-display text-label font-semibold text-foreground">{item.name}</p>
              <p className="text-caption-sm text-terracotta-600 dark:text-terracotta-400 mt-0.5">{item.trigger}</p>
              <p className="text-caption text-muted-foreground mt-1">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="card-surface p-5 sm:p-7 card-hover">
        <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ochre-500/15 to-amber-500/15 flex items-center justify-center shrink-0">
            <Sun className="h-5 w-5 text-ochre-600 dark:text-ochre-400" aria-hidden="true" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-semibold text-foreground">Daily Activity Cycle</h3>
            <p className="text-caption text-muted-foreground">Circadian rhythm and thermoregulation</p>
          </div>
        </div>
        <div className="space-y-2.5">
          {dailyCycle.map((item) => (
            <div
              key={item.phase}
              className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 p-3.5 rounded-xl bg-muted/35 border border-border/50"
            >
              <div className="sm:w-28 font-mono text-data-sm font-medium text-terracotta-600 dark:text-terracotta-400 shrink-0">
                {item.time}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display text-label font-medium text-foreground">{item.phase} — {item.behavior}</p>
                <p className="text-caption text-muted-foreground">Temp: {item.temp}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card-surface p-5 sm:p-7 card-hover">
        <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center shrink-0">
            <CircleAlert className="h-5 w-5 text-terracotta-500" aria-hidden="true" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-semibold text-foreground">Stress Signals</h3>
            <p className="text-caption text-muted-foreground">Recognize and address welfare concerns</p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <h4 className="text-caption-sm uppercase tracking-wide text-terracotta-600 dark:text-terracotta-400 font-semibold mb-2.5">
              Acute
            </h4>
            <ul className="space-y-2">
              {stressSignals.acute.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-muted/35 border border-border/50 text-body-sm text-foreground"
                >
                  <CircleAlert className="h-4 w-4 text-terracotta-500 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-caption-sm uppercase tracking-wide text-ochre-700 dark:text-ochre-400 font-semibold mb-2.5">
              Chronic
            </h4>
            <ul className="space-y-2">
              {stressSignals.chronic.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-muted/35 border border-border/50 text-body-sm text-foreground"
                >
                  <CircleAlert className="h-4 w-4 text-ochre-500 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
)

const biologyContent = (
  <div className="space-y-6">
    <div className="card-surface p-5 sm:p-7">
      <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-border/60">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center shrink-0">
          <Bone className="h-5 w-5 text-terracotta-500" aria-hidden="true" />
        </div>
        <div>
          <h3 className="txt-heading-lg font-display font-semibold text-foreground">Anatomy &amp; Physiology</h3>
          <p className="text-caption text-muted-foreground">Adaptations for arid environments</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3.5">
        {anatomy.map((item) => (
          <div
            key={item.name}
            className="flex items-start gap-3.5 p-4 rounded-xl bg-muted/35 border border-border/50 hover:border-terracotta-500/35 transition-colors"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center">
              <Thermometer className="h-5 w-5 text-terracotta-500" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-display text-label font-semibold text-foreground">{item.name}</p>
              <p className="text-caption text-muted-foreground mt-1">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="card-surface p-5 sm:p-7 card-hover">
        <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-spinifex-500/15 to-emerald-500/15 flex items-center justify-center shrink-0">
            <RotateCcw className="h-5 w-5 text-spinifex-600 dark:text-spinifex-400" aria-hidden="true" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-semibold text-foreground">Reproduction</h3>
            <p className="text-caption text-muted-foreground">Breeding biology and lifecycle</p>
          </div>
        </div>
        <div className="space-y-2.5">
          {reproduction.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-muted/35 border border-border/50"
            >
              <CornerUpRight className="h-4 w-4 text-spinifex-600 dark:text-spinifex-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <p className="font-display text-label font-semibold text-foreground">{item.label}</p>
                <p className="text-caption text-muted-foreground mt-0.5">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card-surface p-5 sm:p-7 card-hover">
        <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ochre-500/15 to-amber-500/15 flex items-center justify-center shrink-0">
            <Shield className="h-5 w-5 text-ochre-600 dark:text-ochre-400" aria-hidden="true" />
          </div>
          <div>
            <h3 className="txt-heading-lg font-display font-semibold text-foreground">Common Health Issues</h3>
            <p className="text-caption text-muted-foreground">Prevention and early recognition</p>
          </div>
        </div>
        <div className="space-y-2.5">
          {healthIssues.map((item) => (
            <div
              key={item.name}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-muted/35 border border-border/50"
            >
              <Heart className="h-4 w-4 text-ochre-600 dark:text-ochre-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <p className="font-display text-label font-semibold text-foreground">{item.name}</p>
                <p className="text-caption text-muted-foreground mt-0.5">
                  <strong className="text-foreground/80 font-medium">Cause:</strong> {item.cause}
                </p>
                <p className="text-caption text-muted-foreground mt-0.5">
                  <strong className="text-foreground/80 font-medium">Signs:</strong> {item.signs}
                </p>
                <p className="font-sans text-caption-sm text-spinifex-700 dark:text-spinifex-400 mt-1 font-medium">
                  → {item.prevention}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
)

const tabs = [
  { id: "habitat", label: "Habitat", icon: TreePine, content: habitatContent },
  { id: "diet", label: "Diet", icon: Bug, content: dietContent },
  { id: "behavior", label: "Behavior", icon: Brain, content: behaviorContent },
  { id: "biology", label: "Biology", icon: Bone, content: biologyContent },
] as const

export function InfoSections({ activeTab, onTabChange }: InfoSectionsProps) {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>()

  return (
    <section
      id="biology"
      ref={sectionRef}
      className={`py-20 sm:py-24 scroll-mt-20 reveal ${isVisible ? "active" : ""}`}
    >
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-5">
            <span className="font-sans text-label-sm font-medium gradient-text">Natural History</span>
          </div>
          <h2 className="txt-display-md font-display font-semibold tracking-tight text-foreground mb-4">
            Biology &amp; Natural History
          </h2>
          <p className="txt-body-lg text-muted-foreground max-w-prose mx-auto">
            Explore the ecology, diet, physiology, and behavior of the central bearded dragon.
          </p>
        </div>

        <Tabs
          value={activeTab}
          onValueChange={(value) => onTabChange(value as InfoTabId)}
          className="w-full"
        >
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-2 sm:grid-cols-4 h-auto">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="flex items-center justify-center gap-2"
              >
                <tab.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id}>
              {tab.content}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
