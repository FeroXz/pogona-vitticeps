"use client"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { getDietData } from "@/data/diet"
import { getBehaviorData } from "@/data/behavior"
import { getBiologyData } from "@/data/biology"
import { useReveal } from "@/hooks/useReveal"
import { useLanguage } from "@/i18n/language-provider"

export type InfoTabId = "habitat" | "diet" | "behavior" | "biology"

interface InfoSectionsProps {
  activeTab: InfoTabId
  onTabChange: (tab: InfoTabId) => void
}

const dietShift = [
  { stage: "0–3 months", insect: 80, plant: 20 },
  { stage: "3–6 months", insect: 60, plant: 40 },
  { stage: "6–12 months", insect: 40, plant: 60 },
  { stage: "12–18 months", insect: 30, plant: 70 },
  { stage: "Adult (18+ mo)", insect: 20, plant: 80 },
] as const

const microhabitatsDe = [
  "Xeric adapted",
  "Wind-protected refugia",
  "Solar-exposed basking",
  "Rock crevices & burrows",
  "Termite mounds",
  "Fallen timber",
]

const microhabitatsEn = [
  "Xeric adapted",
  "Wind-protected refugia",
  "Solar-exposed basking",
  "Rock crevices & burrows",
  "Termite mounds",
  "Fallen timber",
]

const tabsDe = [
  { id: "habitat", label: "Habitat" },
  { id: "diet", label: "Diet & Nutrition" },
  { id: "behavior", label: "Behavior" },
  { id: "biology", label: "Anatomy & Health" },
]

const tabsEn = [
  { id: "habitat", label: "Habitat" },
  { id: "diet", label: "Diet & Nutrition" },
  { id: "behavior", label: "Behavior" },
  { id: "biology", label: "Anatomy & Health" },
]

function HabitatPanel() {
  const habitatPlate = `${import.meta.env.BASE_URL}images/habitat-plate.jpg`
  const { isDe } = useLanguage()

  return (
    <div className="space-y-12">
      <figure>
        <div className="overflow-hidden rounded-lg">
          <img
            src={habitatPlate}
            alt={isDe
              ? "Minimalistische Wasserfarben-und-Tusche-Illustration von zentraler australischer Trockenlandschaft mit rotem Terracotta-Boden, Spinifex, Sandsteinfelsen und Malleus-Bäumen"
              : "Minimalist watercolor-and-ink illustration of central Australian arid scrubland with red terracotta earth, spinifex grass, sandstone rock outcrop, and mallee eucalyptus"}
            className="w-full h-auto max-h-[420px] object-cover object-center plate-surface"
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-4 border-t border-border/70 pt-2.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
            Plate II
          </span>
          <span className="font-sans text-caption text-muted-foreground italic">
            {isDe
              ? "Semi-aride Mallee-Sträucherwald &amp; Sandstein-Sonnenplatz — charakteristischer Biotop des zentralen Australien"
              : "Semi-arid mallee scrubland & sandstone basking outcrop — characteristic biotope of central Australia"}
          </span>
        </figcaption>
      </figure>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        <article className="space-y-4">
          <h3 className="font-serif text-display-sm text-foreground font-normal">
            {isDe ? "Natürlicher Lebensraum" : "Natural Habitat"}
          </h3>
          <p className="text-body text-foreground/85 leading-[1.7] max-w-[60ch]">
            <em className="species-italic text-foreground">Pogona vitticeps</em> {isDe
              ? "bewohnt das aride und semi-aride Inland des zentralen Australien, erstreckend sich über den Northern Territory, South Australia, Queensland, und New South Wales."
              : "inhabits the arid and semi-arid interior of central Australia, ranging across the Northern Territory, South Australia, Queensland, and New South Wales."}
          </p>
          <p className="text-body text-muted-foreground leading-[1.7] max-w-[60ch]">
            {isDe
              ? "Vorzugs-Biotopen umfassen offene Trockenwälder, Mallee-Sträucherwald, Spinifex-Grasland und Wüstenränder mit verstreuten Bäumen und Felsformationen. Primär terrestrisch, klettern Individuen gerne Äste, Zäune und Termitenhügel, um sich zu sonnen und ihr Territorium zu überblicken."
              : "Preferred biotopes include open dry woodlands, mallee scrubland, spinifex grassland, and desert margins with scattered trees and rocky outcrops. Primarily terrestrial, individuals readily climb branches, fence posts, and termite mounds to bask and survey their territory."}
          </p>
        </article>

        <article className="space-y-4">
          <h3 className="font-serif text-display-sm text-foreground font-normal">
            {isDe ? "Klima &amp; Jahreszeiten" : "Climate &amp; Seasons"}
          </h3>
          <p className="text-body text-foreground/85 leading-[1.7] max-w-[60ch]">
            {isDe
              ? "Zentralaustralien erlebt scharfe thermische Extreme: Sommertagestemperaturen überschreiten 40 °C, wohingegen Wintertemperaturen häufig unter den Gefrierpunkt fallen. Aktivität ist ganzjährig, verlangsamt sich jedoch deutlich bei extremer Hitze und Kälte."
              : "Central Australia experiences sharp thermal extremes: summer daytime highs exceed 40 °C, whereas winter nights frequently fall below freezing. Activity continues year-round, slowing sharply during peak heat and cold snaps."}
          </p>
          <p className="text-body text-muted-foreground leading-[1.7] max-w-[60ch]">
            {isDe
              ? "Jahrniederschlag ist spärlich und unvorhersehbar (150–300 mm), konzentriert in kurzen Sommerniederschlägen. Die meisten Flüssigkeitszufuhr stammt aus Pflanzenwasser und metabolischem Wasser, ergänzt durch Morgentau und gelegentlich stehendes Wasser."
              : "Annual rainfall is sparse and unpredictable (150–300 mm), concentrated in brief summer storms. Most hydration comes from plant moisture and metabolic water, supplemented by morning dew and occasional standing water."}
          </p>
        </article>
      </div>

      <div className="pt-8 border-t border-border">
        <h3 className="folio-kicker mb-4">{isDe ? "Microhabitat Preferences" : "Microhabitat Preferences"}</h3>
        <div className="flex flex-wrap gap-2.5">
          {(isDe ? microhabitatsDe : microhabitatsEn).map((label) => (
            <Badge key={label} variant="default">
              {label}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  )
}

function DietPanel() {
  const { lang, isDe } = useLanguage()
  const { plantFoods, animalFoods, supplements, feedingSchedule, toxicFoods } = getDietData(lang)

  return (
    <div className="space-y-12">
      {/* Ontogenetic Diet Ratio Chart */}
      <div className="border-b border-border pb-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
          <div>
            <h3 className="font-serif text-display-sm text-foreground font-normal">
              {isDe ? "Ontogenetisches Fütterungsverhältnis" : "Ontogenetic Diet Shift"}
            </h3>
            <p className="text-body-sm text-muted-foreground mt-1">
              {isDe
                ? "Das Verhältnis von Insekten zu Pflanzen wandert von Jungtieren zu Erwachsenen."
                : "Ratio of animal to plant matter transitions steadily from juvenile to adult."}
            </p>
          </div>
          <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-tight bg-accent" aria-hidden="true" />
              {isDe ? "Insekten" : "Insects"}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-tight bg-forest" aria-hidden="true" />
              {isDe ? "Pflanzen" : "Plants"}
            </span>
          </div>
        </div>

        <div className="space-y-3.5">
          {dietShift.map((row) => (
            <div
              key={row.stage}
              className="grid sm:grid-cols-[140px_1fr_100px] items-center gap-2 sm:gap-5"
            >
              <span className="font-mono text-data-sm text-foreground">{row.stage}</span>
              <div className="flex h-6 w-full rounded-tight overflow-hidden border border-border/60 bg-surface-warm">
                <div
                  className="bg-accent h-full transition-all duration-500"
                  style={{ width: `${row.insect}%` }}
                  aria-label={`${row.insect}% insects`}
                />
                <div
                  className="bg-forest h-full transition-all duration-500"
                  style={{ width: `${row.plant}%` }}
                  aria-label={`${row.plant}% plants`}
                />
              </div>
              <span className="font-mono text-[11px] text-muted-foreground sm:text-right tabular">
                {row.insect}% / {row.plant}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Plant Foods */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-foreground/20 mb-5">
          <h3 className="font-serif text-heading-lg text-foreground">
            {isDe ? "Empfohlene Pflanzennahrung" : "Recommended Plant Matter"}
          </h3>
          <Badge variant="spinifex">{isDe ? "60–80% des Erwachsenen-Futter" : "60–80% adult diet"}</Badge>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2.5">
          {plantFoods.map((item) => (
            <li
              key={item}
              className="flex items-baseline gap-2.5 text-body-sm text-foreground/90 py-1 border-b border-border/50"
            >
              <span className="text-forest font-mono text-xs" aria-hidden="true">·</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Feeder Insects Table */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-foreground/20 mb-2">
          <h3 className="font-serif text-heading-lg text-foreground">
            {isDe ? "Fütterungsinsekten" : "Feeder Insects"}
          </h3>
          <Badge variant="ochre">{isDe ? "20–40% des Erwachsenen-Futter" : "20–40% adult diet"}</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                <th className="py-3 pr-4 font-normal">{isDe ? "Art" : "Species"}</th>
                <th className="py-3 pr-4 font-normal">{isDe ? "Rolle" : "Role"}</th>
                <th className="py-3 font-normal">{isDe ? "Hinweise" : "Notes"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70 text-body-sm">
              {animalFoods.map((item) => (
                <tr key={item.name}>
                  <td className="py-3.5 pr-4 font-serif text-[1.05rem] text-foreground whitespace-nowrap">
                    {item.name}
                  </td>
                  <td className="py-3.5 pr-4 whitespace-nowrap">
                    <Badge variant={item.staple ? "spinifex" : "ochre"}>
                      {item.staple ? (isDe ? "Grundfutter" : "Staple") : (isDe ? "Nur als Leckerli" : "Treat / Limit")}
                    </Badge>
                  </td>
                  <td className="py-3.5 text-muted-foreground">{item.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reference Accordions */}
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="supplements">
          <AccordionTrigger>{isDe ? "Supplementationsprotokoll" : "Supplementation Protocol"}</AccordionTrigger>
          <AccordionContent>
            <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-4">
              {supplements.map((item) => (
                <div key={item.name} className="border-b border-border/60 pb-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="font-serif text-heading-sm text-foreground">{item.name}</dt>
                    <span className="font-mono text-data-sm text-accent tabular">{item.frequency}</span>
                  </div>
                  <dd className="text-body-sm text-muted-foreground mt-1">{item.notes}</dd>
                </div>
              ))}
            </dl>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="schedule">
          <AccordionTrigger>{isDe ? "Fütterungsplan nach Alter" : "Feeding Schedule by Age"}</AccordionTrigger>
          <AccordionContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                    <th className="py-2 pr-4 font-normal">{isDe ? "Alter" : "Age"}</th>
                    <th className="py-2 pr-4 font-normal">{isDe ? "Häufigkeit" : "Frequency"}</th>
                    <th className="py-2 pr-4 font-normal">{isDe ? "Verhältnis" : "Ratio"}</th>
                    <th className="py-2 font-normal text-right">{isDe ? "Beutegröße" : "Prey size"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 text-body-sm">
                  {feedingSchedule.map((row) => (
                    <tr key={row.age}>
                      <td className="py-3 pr-4 font-serif text-foreground whitespace-nowrap">{row.age}</td>
                      <td className="py-3 pr-4 font-mono text-data-sm text-accent whitespace-nowrap tabular">{row.frequency}</td>
                      <td className="py-3 pr-4 text-muted-foreground whitespace-nowrap">{row.ratio}</td>
                      <td className="py-3 font-mono text-data-sm text-muted-foreground text-right whitespace-nowrap tabular">{row.preySize}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="toxic">
          <AccordionTrigger>{isDe ? "Giftige &amp; ungeeignete Lebensmittel" : "Toxic &amp; Unsuitable Foods"}</AccordionTrigger>
          <AccordionContent>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2.5">
              {toxicFoods.map((item) => (
                <li
                  key={item}
                  className="flex items-baseline gap-2.5 text-body-sm text-foreground/90"
                >
                  <span className="font-mono text-accent text-xs" aria-hidden="true">×</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

function BehaviorPanel() {
  const { lang, isDe } = useLanguage()
  const { behaviors, dailyCycle, stressSignals } = getBehaviorData(lang)

  return (
    <div className="space-y-12">
      <div>
        <h3 className="folio-kicker pb-3 border-b border-foreground/20 mb-0">
          {isDe ? "Verhaltensrepertoire" : "Behavioral Repertoire"}
        </h3>
        <div className="grid md:grid-cols-2 gap-x-12">
          {behaviors.map((item, idx) => (
            <article
              key={item.name}
              className="py-6 border-b border-border/80 flex gap-5"
            >
              <span className="font-mono text-[11px] text-muted-foreground tabular pt-1 shrink-0">
                0{idx + 1}
              </span>
              <div>
                <h4 className="font-serif text-heading-lg text-foreground">{item.name}</h4>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent mt-1">
                  {item.trigger}
                </p>
                <p className="text-body-sm text-muted-foreground mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 pt-4">
        <div className="lg:col-span-7">
          <h3 className="folio-kicker pb-3 border-b border-foreground/20 mb-0">
            {isDe ? "Tagesaktivitätszyklus" : "Daily Activity Cycle"}
          </h3>
          <ol className="divide-y divide-border/80">
            {dailyCycle.map((item) => (
              <li
                key={item.phase}
                className="grid sm:grid-cols-[112px_96px_1fr] gap-1 sm:gap-4 py-4 items-baseline"
              >
                <span className="font-mono text-data-sm text-accent tabular">
                  {item.time}
                </span>
                <span className="font-serif text-heading-sm text-foreground">
                  {item.phase}
                </span>
                <span className="text-body-sm text-muted-foreground">
                  {item.behavior}
                  <span className="font-mono text-[11px] text-muted-foreground/80 ml-2">
                    ({item.temp})
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <aside className="lg:col-span-5 lg:border-l lg:border-border lg:pl-10 space-y-8">
          <div>
            <h3 className="folio-kicker pb-3 border-b border-accent/40 text-accent mb-4">
              {isDe ? "Akute Stresssignale" : "Acute Stress Signals"}
            </h3>
            <ul className="space-y-2 text-body-sm text-foreground/90">
              {stressSignals.acute.map((signal) => (
                <li key={signal} className="flex items-baseline gap-2.5">
                  <span className="text-accent font-mono text-xs" aria-hidden="true">!</span>
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="folio-kicker pb-3 border-b border-ochre/40 text-ochre mb-4">
              {isDe ? "Chronische Stressindikatoren" : "Chronic Stress Indicators"}
            </h3>
            <ul className="space-y-2 text-body-sm text-muted-foreground">
              {stressSignals.chronic.map((signal) => (
                <li key={signal} className="flex items-baseline gap-2.5">
                  <span className="text-ochre font-mono text-xs" aria-hidden="true">—</span>
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}

function BiologyPanel() {
  const { lang, isDe } = useLanguage()
  const { anatomy, reproduction, healthIssues } = getBiologyData(lang)

  return (
    <div className="space-y-12">
      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <h3 className="folio-kicker pb-3 border-b border-foreground/20 mb-0">
            {isDe ? "Anatomie & Physiologie" : "Anatomy & Physiology"}
          </h3>
          <dl className="divide-y divide-border/80">
            {anatomy.map((item) => (
              <div key={item.name} className="py-5">
                <dt className="font-serif text-heading-lg text-foreground">{item.name}</dt>
                <dd className="text-body-sm text-muted-foreground mt-1.5 leading-relaxed max-w-[62ch]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="lg:col-span-5 lg:border-l lg:border-border lg:pl-10">
          <h3 className="folio-kicker pb-3 border-b border-foreground/20 mb-0">
            {isDe ? "Fortpflanzung" : "Reproduction"}
          </h3>
          <dl className="divide-y divide-border/80">
            {reproduction.map((item) => (
              <div key={item.label} className="py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="font-serif text-[1.1rem] text-foreground mt-1">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div>
        <h3 className="folio-kicker pb-3 border-b border-foreground/20 mb-2">
          {isDe ? "Häufige Gesundheitsdaten" : "Common Health Reference"}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                <th className="py-3 pr-5 font-normal">{isDe ? "Krankheit" : "Condition"}</th>
                <th className="py-3 pr-5 font-normal">{isDe ? "Ursache" : "Cause"}</th>
                <th className="py-3 pr-5 font-normal">{isDe ? "Klinische Anzeichen" : "Clinical Signs"}</th>
                <th className="py-3 font-normal">{isDe ? "Vorbeugung" : "Prevention"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70 text-body-sm align-top">
              {healthIssues.map((item) => (
                <tr key={item.name}>
                  <td className="py-4 pr-5 font-serif text-[1.05rem] text-foreground whitespace-nowrap">
                    {item.name}
                  </td>
                  <td className="py-4 pr-5 text-muted-foreground">{item.cause}</td>
                  <td className="py-4 pr-5 text-muted-foreground">{item.signs}</td>
                  <td className="py-4 text-forest font-medium">{item.prevention}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export function InfoSections({ activeTab, onTabChange }: InfoSectionsProps) {
  const { isDe } = useLanguage()
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>()
  const tabs = (isDe ? tabsDe : tabsEn) as Array<{ id: InfoTabId; label: string }>

  return (
    <section
      id="biology"
      ref={sectionRef}
      className={`editorial-section scroll-mt-16 reveal ${isVisible ? "active" : ""}`}
    >
      <div className="editorial-container">
        <header className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="folio-kicker mb-3">02 · Natural History</p>
            <h2 className="font-serif text-display-md text-foreground font-normal">
              Ecology, Diet &amp; Physiology
            </h2>
          </div>
          <p className="lg:col-span-5 text-body text-muted-foreground max-w-[46ch]">
            Select a chapter below to explore habitat ecology, ontogenetic feeding shifts,
            social signaling, and veterinary prevention.
          </p>
        </header>

        <Tabs
          value={activeTab}
          onValueChange={(value) => onTabChange(value as InfoTabId)}
          className="w-full"
        >
          <TabsList aria-label="Natural history chapters">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="habitat"><HabitatPanel /></TabsContent>
          <TabsContent value="diet"><DietPanel /></TabsContent>
          <TabsContent value="behavior"><BehaviorPanel /></TabsContent>
          <TabsContent value="biology"><BiologyPanel /></TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
