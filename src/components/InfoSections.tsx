"use client"

import * as React from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  TreePine, Bug, Sun, Zap, Heart, Brain, Shield, Leaf,
  Clock, CircleAlert, Sparkles, Bone
} from "lucide-react"
import { plantFoods, animalFoods, supplements, feedingSchedule, toxicFoods } from "@/data/diet"
import { behaviors, dailyCycle, stressSignals } from "@/data/behavior"
import { anatomy, reproduction, healthIssues } from "@/data/biology"

const habitatContent = (
  <div className="space-y-8">
    <div className="grid md:grid-cols-2 gap-6">
      <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-heading-md">
            <TreePine className="h-5 w-5 text-terracotta-500" />
            Natural Habitat
          </CardTitle>
        </CardHeader>
        <CardContent className="prose-custom">
          <p>
            <i className="species-name">Pogona vitticeps</i> inhabits the arid and semi-arid regions of central Australia.
            Its range extends across the Northern Territory, South Australia, Queensland, and New South Wales.
          </p>
          <p>
            Preferred biotopes include open dry woodlands, mallee scrubland, spinifex grassland,
            and desert margins with scattered trees and rocky outcrops. The animals are primarily terrestrial
            but readily climb branches, rocks, and termite mounds for basking and surveillance.
          </p>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-heading-md">
            <Sun className="h-5 w-5 text-terracotta-500" />
            Climate &amp; Seasons
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-tight bg-[rgb(var(--muted))]/50 border border-border/50">
              <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">Summer</p>
              <p className="font-display text-heading-sm font-medium text-[rgb(var(--foreground))] mt-1">35–45 °C (day)</p>
              <p className="font-sans text-caption text-[rgb(var(--muted-foreground))]">20–25 °C (night)</p>
            </div>
            <div className="p-4 rounded-tight bg-[rgb(var(--muted))]/50 border border-border/50">
              <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">Winter</p>
              <p className="font-display text-heading-sm font-medium text-[rgb(var(--foreground))] mt-1">18–25 °C (day)</p>
              <p className="font-sans text-caption text-[rgb(var(--muted-foreground))]">5–15 °C (night)</p>
            </div>
          </div>
          <p className="prose-custom mt-4">
            During cooler months (May–August) the animals enter brumation — a period of reduced activity
            and feeding. This seasonal rhythm is essential for long-term health and reproductive cycling.
          </p>
        </CardContent>
      </Card>
    </div>

    <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-heading-md">
          <Leaf className="h-5 w-5 text-terracotta-500" />
          Microhabitat Requirements
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          <Badge variant="terracotta" className="px-3 py-1.5">Xeric adapted</Badge>
          <Badge variant="spinifex" className="px-3 py-1.5">Wind-protected refugia</Badge>
          <Badge variant="ochre" className="px-3 py-1.5">Solar-exposed basking</Badge>
          <Badge variant="terracotta" className="px-3 py-1.5">Rock crevices &amp; burrows</Badge>
          <Badge variant="spinifex" className="px-3 py-1.5">Termite mounds</Badge>
          <Badge variant="ochre" className="px-3 py-1.5">Fallen timber</Badge>
        </div>
      </CardContent>
    </Card>
  </div>
)

const dietContent = (
  <div className="space-y-8">
    <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-heading-md">
          <Bug className="h-5 w-5 text-terracotta-500" />
          Dietary Strategy: Opportunistic Omnivore
        </CardTitle>
      </CardHeader>
      <CardContent className="prose-custom">
        <p>
          Bearded dragons are opportunistic omnivores. In the wild their diet varies seasonally and ontogenetically.
          Juveniles are ~80% insectivorous; adults shift to 70–80% plant matter. This ontogenetic shift
          must be replicated in captivity for long-term health.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="p-6 rounded-card bg-spinifex-50 dark:bg-spinifex-950/50 border border-spinifex-200 dark:border-spinifex-800">
            <h4 className="font-display text-heading-sm text-spinifex-700 dark:text-spinifex-300 mb-4 flex items-center gap-2">
              <Leaf className="h-5 w-5" /> Plant Matter (Adult: 70–80%)
            </h4>
            <ul className="columns-2 space-y-1.5 text-body-sm text-[rgb(var(--muted-foreground))]">
              {plantFoods.map((food) => (
                <li key={food} className="flex items-center gap-1.5">
                  <span className="text-spinifex-500">•</span> {food}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-card bg-terracotta-50 dark:bg-terracotta-950/50 border border-terracotta-200 dark:border-terracotta-800">
            <h4 className="font-display text-heading-sm text-terracotta-700 dark:text-terracotta-300 mb-4 flex items-center gap-2">
              <Bug className="h-5 w-5" /> Animal Matter (Adult: 20–30%)
            </h4>
            <ul className="space-y-2 text-body-sm text-[rgb(var(--muted-foreground))]">
              {animalFoods.map((item) => (
                <li key={item.name} className="flex items-start gap-2">
                  <span className="font-display font-medium text-terracotta-500">{item.name}</span>
                  <span className="text-[rgb(var(--muted-foreground))]">— {item.notes}</span>
                  {item.staple && <Badge variant="spinifex" className="ml-auto text-caption-sm">Staple</Badge>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>

    <Accordion type="single" collapsible className="w-full space-y-3">
      <AccordionItem value="supplements">
        <AccordionTrigger className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-terracotta-500" />
          <span className="font-display text-heading-sm">Supplementation &amp; Hydration</span>
        </AccordionTrigger>
        <AccordionContent className="prose-custom pt-2">
          <div className="grid md:grid-cols-4 gap-4">
            {supplements.map((s) => (
              <div key={s.name} className="p-4 rounded-card bg-[rgb(var(--muted))]/30 border border-border/50">
                <h5 className="font-display text-label font-medium text-[rgb(var(--foreground))] mb-1">{s.name}</h5>
                <p className="text-body-sm text-[rgb(var(--muted-foreground))]">{s.frequency}</p>
                <p className="text-caption text-[rgb(var(--muted-foreground))] mt-1">{s.notes}</p>
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="schedule">
        <AccordionTrigger className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-terracotta-500" />
          <span className="font-display text-heading-sm">Feeding Schedule by Age</span>
        </AccordionTrigger>
        <AccordionContent className="pt-2">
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
              <tbody className="text-[rgb(var(--muted-foreground))]">
                {feedingSchedule.map((row) => (
                  <tr key={row.age} className="border-b border-border/50">
                    <td className="py-3 font-display text-label font-medium text-[rgb(var(--foreground))]">{row.age}</td>
                    <td className="py-3 font-sans text-body-sm">{row.frequency}</td>
                    <td className="py-3 font-mono text-data">{row.ratio}</td>
                    <td className="py-3 font-mono text-data">{row.preySize}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollArea>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="toxic">
        <AccordionTrigger className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-terracotta-500" />
          <span className="font-display text-heading-sm">Toxic &amp; Unsuitable Foods</span>
        </AccordionTrigger>
        <AccordionContent className="prose-custom pt-2">
          <ul className="columns-2 md:columns-3 space-y-1.5">
            {toxicFoods.map((food) => (
              <li key={food} className="flex items-center gap-1.5">
                <span className="text-terracotta-500">✗</span> {food}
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
    <div className="grid md:grid-cols-2 gap-6">
      <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-heading-md">
            <Brain className="h-5 w-5 text-terracotta-500" />
            Social Signals &amp; Communication
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {behaviors.map((b) => (
            <div key={b.name} className="flex items-start gap-3 p-4 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
              <div className="flex-shrink-0 w-10 h-10 rounded-tight bg-terracotta-100 dark:bg-terracotta-900/30 flex items-center justify-center">
                <Zap className="h-5 w-5 text-terracotta-500" />
              </div>
              <div>
                <p className="font-display text-label font-medium text-[rgb(var(--foreground))]">{b.name}</p>
                <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-0.5">{b.description}</p>
                <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] mt-1"><span className="font-medium">Trigger:</span> {b.trigger}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-heading-md">
            <Sun className="h-5 w-5 text-terracotta-500" />
            Daily Activity Cycle
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {dailyCycle.map((phase) => (
            <div key={phase.phase} className="flex items-start gap-3 p-4 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
              <div className="flex-shrink-0 w-24">
                <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">{phase.phase}</p>
                <p className="font-mono text-data-sm text-terracotta-500">{phase.time}</p>
              </div>
              <Separator orientation="vertical" className="h-8 bg-border" />
              <div className="flex-1">
                <p className="font-display text-label font-medium text-[rgb(var(--foreground))]">{phase.behavior}</p>
                <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-0.5">Body temp: {phase.temp}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>

    <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-heading-md">
          <CircleAlert className="h-5 w-5 text-terracotta-500" />
          Stress Signals — Acute vs. Chronic
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 rounded-card bg-terracotta-50 dark:bg-terracotta-950/50 border border-terracotta-200 dark:border-terracotta-800">
            <h5 className="font-display text-label font-medium text-terracotta-700 dark:text-terracotta-300 mb-3 flex items-center gap-2">
              <Zap className="h-5 w-5" /> Acute (Immediate)
            </h5>
            <ul className="space-y-1.5 text-body-sm text-[rgb(var(--muted-foreground))]">
              {stressSignals.acute.map((s) => (
                <li key={s} className="flex items-center gap-1.5">• {s}</li>
              ))}
            </ul>
          </div>
          <div className="p-4 rounded-card bg-ochre-50 dark:bg-ochre-950/50 border border-ochre-200 dark:border-ochre-800">
            <h5 className="font-display text-label font-medium text-ochre-700 dark:text-ochre-300 mb-3 flex items-center gap-2">
              <Clock className="h-5 w-5" /> Chronic (Sustained)
            </h5>
            <ul className="space-y-1.5 text-body-sm text-[rgb(var(--muted-foreground))]">
              {stressSignals.chronic.map((s) => (
                <li key={s} className="flex items-center gap-1.5">• {s}</li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
)

const biologyContent = (
  <div className="space-y-8">
    <div className="grid md:grid-cols-2 gap-6">
      <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-heading-md">
            <Bone className="h-5 w-5 text-terracotta-500" />
            Anatomy &amp; Specializations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {anatomy.map((a, i) => (
            <div key={a.name} className="flex items-start gap-3 p-4 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-terracotta-100 dark:bg-terracotta-900/30 flex items-center justify-center font-display text-label font-medium text-terracotta-500">{i + 1}</span>
              <div>
                <p className="font-display text-label font-medium text-[rgb(var(--foreground))]">{a.name}</p>
                <p className="font-sans text-body-sm text-[rgb(var(--muted-foreground))] mt-0.5">{a.detail}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-heading-md">
            <Sparkles className="h-5 w-5 text-terracotta-500" />
            Reproduction &amp; Development
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            {reproduction.map((r) => (
              <div key={r.label} className="p-4 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
                <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">{r.label}</p>
                <p className="font-display text-label font-medium text-[rgb(var(--foreground))] mt-1">{r.value}</p>
              </div>
            ))}
          </div>
          <p className="prose-custom">
            Sex determination is temperature-dependent (TSD): 26–30 °C produces males, 31–33 °C produces females.
            Hatchlings measure 8–10 cm SVL and are immediately independent.
          </p>
        </CardContent>
      </Card>
    </div>

    <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-heading-md">
          <Shield className="h-5 w-5 text-terracotta-500" />
          Common Health Issues
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-3 gap-4">
          {healthIssues.map((issue) => (
            <div key={issue.name} className="p-4 rounded-card bg-[rgb(var(--muted))]/30 border border-border/50">
              <h5 className="font-display text-label font-medium text-[rgb(var(--foreground))] mb-2">{issue.name}</h5>
              <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mb-1"><span className="font-medium">Cause:</span> {issue.cause}</p>
              <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mb-1"><span className="font-medium">Signs:</span> {issue.signs}</p>
              <p className="font-sans text-caption text-terracotta-500"><span className="font-medium">Prevention:</span> {issue.prevention}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  </div>
)

export function InfoSections() {
  const [activeTab, setActiveTab] = React.useState("habitat")

  return (
    <section className="py-20">
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="txt-display-md font-display font-medium tracking-tight text-[rgb(var(--foreground))] mb-4">
            Biology &amp; Natural History
          </h2>
          <p className="txt-body-lg text-[rgb(var(--muted-foreground))]">
            Explore the ecology, physiology, and behavior of the central bearded dragon.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-4 mb-10 bg-[rgb(var(--muted))]/50 rounded-card p-1">
            <TabsTrigger value="habitat" className="data-[state=active]:bg-[rgb(var(--background))] data-[state=active]:shadow-card data-[state=active]:text-[rgb(var(--foreground))]">
              Habitat
            </TabsTrigger>
            <TabsTrigger value="diet" className="data-[state=active]:bg-[rgb(var(--background))] data-[state=active]:shadow-card data-[state=active]:text-[rgb(var(--foreground))]">
              Diet
            </TabsTrigger>
            <TabsTrigger value="behavior" className="data-[state=active]:bg-[rgb(var(--background))] data-[state=active]:shadow-card data-[state=active]:text-[rgb(var(--foreground))]">
              Behavior
            </TabsTrigger>
            <TabsTrigger value="biology" className="data-[state=active]:bg-[rgb(var(--background))] data-[state=active]:shadow-card data-[state=active]:text-[rgb(var(--foreground))]">
              Biology
            </TabsTrigger>
          </TabsList>

          <TabsContent value="habitat" className="animate-fade-in">{habitatContent}</TabsContent>
          <TabsContent value="diet" className="animate-fade-in">{dietContent}</TabsContent>
          <TabsContent value="behavior" className="animate-fade-in">{behaviorContent}</TabsContent>
          <TabsContent value="biology" className="animate-fade-in">{biologyContent}</TabsContent>
        </Tabs>
      </div>
    </section>
  )
}