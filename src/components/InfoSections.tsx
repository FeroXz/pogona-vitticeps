"use client"

import { FieldNotes, NoteSearch, ResearchNote } from "./FieldNotes"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { getDietData, limitedGreens, plantSources, plantWarningGroups } from "@/data/diet"
import { BehaviorPanel } from "./BehaviorPanel"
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
  "Trockene Lichtungen", "Windgeschützte Verstecke", "Sonnige Aussichtspunkte",
  "Felsspalten und Erdhöhlen", "Termitenhügel", "Totholz",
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
  { id: "habitat", label: "Lebensraum" },
  { id: "diet", label: "Ernährung" },
  { id: "behavior", label: "Verhalten" },
  { id: "biology", label: "Gesundheit" },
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
            width={1344} height={756}
            alt={isDe
              ? "Minimalistische Wasserfarben-und-Tusche-Illustration von zentraler australischer Trockenlandschaft mit rotem Terracotta-Boden, Spinifex, Sandsteinfelsen und Mallee-Eukalypten"
              : "Minimalist watercolor-and-ink illustration of central Australian arid scrubland with red terracotta earth, spinifex grass, sandstone rock outcrop, and mallee eucalyptus"}
            className="w-full h-auto max-h-[420px] object-cover object-center plate-surface"
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-4 border-t border-border/70 pt-2.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
            {isDe ? "Tafel II" : "Plate II"}
          </span>
          <span className="font-sans text-caption text-muted-foreground italic">
            {isDe
              ? "Mallee-Buschland mit einem Sonnenplatz auf Sandstein im australischen Inland"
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
              ? "lebt im trockenen und halbtrockenen Binnenland Australiens. Ihr Verbreitungsgebiet umfasst unter anderem Teile von Queensland, New South Wales, South Australia und dem Northern Territory."
              : "inhabits the arid and semi-arid interior of central Australia, ranging across the Northern Territory, South Australia, Queensland, and New South Wales."}
          </p>
          <p className="text-body text-muted-foreground leading-[1.7] max-w-[60ch]">
            {isDe
              ? "In lichten Wäldern, Buschland und Graslandschaften wechseln offene Bodenflächen mit Sträuchern und Totholz. Bartagamen jagen am Boden und klettern auf Äste und Zaunpfähle, von denen sie die Umgebung überblicken."
              : "Preferred biotopes include open dry woodlands, mallee scrubland, spinifex grassland, and desert margins with scattered trees and rocky outcrops. Primarily terrestrial, individuals readily climb branches, fence posts, and termite mounds to bask and survey their territory."}
          </p>
        </article>

        <article className="space-y-4">
          <h3 className="font-serif text-display-sm text-foreground font-normal">
            {isDe ? "Klima & Jahreszeiten" : "Climate & Seasons"}
          </h3>
          <p className="text-body text-foreground/85 leading-[1.7] max-w-[60ch]">
            {isDe
              ? "Am Morgen wärmt sich das wechselwarme Tier in der Sonne auf. In der Mittagshitze kann es sich in den Schatten zurückziehen. Wie viel Wärme es aufnimmt, hängt auch von Wind, Körperhaltung und Untergrund ab."
              : "An ectothermic dragon warms up in morning sunlight and can retreat into shade during the midday heat. Wind, posture and the surface beneath it all affect how quickly it warms."}
          </p>
          <p className="text-body text-muted-foreground leading-[1.7] max-w-[60ch]">
            {isDe
              ? "Nach Regen verändert sich das Nahrungsangebot, wenn frische Pflanzen austreiben und Insekten aktiv werden. In kühlen Phasen verbringen die Tiere mehr Zeit im Schutz von Verstecken. Im Terrarium sollte jederzeit frisches Trinkwasser bereitstehen."
              : "Rain changes food availability as new plants emerge and insects become active. In cooler periods dragons spend more time under cover. Captive dragons should always have access to fresh drinking water."}
          </p>
        </article>
      </div>

      <div className="pt-8 border-t border-border">
        <h3 className="folio-kicker mb-4">{isDe ? "Typische Aufenthaltsorte" : "Microhabitat Preferences"}</h3>
        <div className="flex flex-wrap gap-2.5">
          {(isDe ? microhabitatsDe : microhabitatsEn).map((label) => (
            <Badge key={label} variant="default">
              {label}
            </Badge>
          ))}
        </div>
      </div>

      {/* Temperatur durch den Tag — Luft vs. Sonnenplatz */}
      <figure className="mt-8 border border-border rounded-xl p-4 sm:p-6 bg-surface">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
          <p className="folio-kicker">
            {isDe ? "Temperatur im Tagesverlauf" : "Temperature through the day"}
          </p>
          <div className="flex flex-wrap gap-3 text-[11px] font-mono text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full border-b border-b-accent" aria-hidden="true" />
              {isDe ? "Lufttemperatur" : "Air temperature"}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full border-b border-b-forest" aria-hidden="true" />
              {isDe ? "Sonnenplatz-Oberfläche" : "Basking surface"}
            </span>
          </div>
        </div>
        <div className="relative w-full h-[120px] max-w-[520px] mx-auto">
          <svg className="w-full h-full block" viewBox="0 0 560 150" role="img" aria-label={isDe ? "Temperaturkurven durch den Tag" : "Temperature curves through the day"}>
            <defs />
            {/* y-Achse 0–70 °C */}
            <line x1="60" y1="20" x2="60" y2="110" stroke="rgb(var(--border))" strokeWidth="1" />
            <line x1="60" y1="110" x2="520" y2="110" stroke="rgb(var(--border))" strokeWidth="1" />
            {[0, 20, 40, 60].map((temp) => {
              const y = Math.round(110 - (temp / 70) * 90)
              return (
                <g key={temp}>
                  <line x1="56" x2="60" y1={y} y2={y} stroke="rgb(var(--border))" strokeWidth="1" />
                  <text x="48" y={y + 4} fontSize="9" fontFamily="JetBrains Mono, monospace" fill="rgb(var(--fg-muted))" textAnchor="end">
                    {temp}
                  </text>
                </g>
              )
            })}
            <text x="520" y="126" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="rgb(var(--fg-muted))" textAnchor="end">°C</text>
            {/* x-Achse */}
            {[
              { de: "Morgen", en: "Morning" },
              { de: "Vormittag", en: "Late morning" },
              { de: "Mittag", en: "Midday" },
              { de: "Nachmittag", en: "Afternoon" },
              { de: "Abend", en: "Evening" },
              { de: "Nacht", en: "Night" },
            ].map((label, i) => {
              const x = 60 + i * 92
              return (
                <g key={i}>
                  <text x={x} y="126" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="rgb(var(--fg-muted))" textAnchor="middle">
                    {isDe ? label.de : label.en}
                  </text>
                </g>
              )
            })}
            {/* Linien */}
            <polyline points="60,89 152,83 244,73 336,76 428,83 520,92" fill="none" stroke="rgb(var(--accent))" strokeWidth="2" strokeLinejoin="round" />
            <polyline points="60,64 152,47 244,32 336,41 428,62 520,87" fill="none" stroke="rgb(var(--forest))" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="mt-3 text-caption text-muted-foreground text-center max-w-[56ch] mx-auto leading-relaxed">
          {isDe
            ? "Oberflächen unter direkter Sonne erwärmen sich deutlich stärker als die Luft — ein Temperaturgradient im Terrarium gibt der Bartagame die Wahl. Messen Sie mit einem Infrarot-Thermometer die Oberfläche des Sonnenplatzes, nicht nur die Lufttemperatur."
            : "Surfaces in direct sun heat up well above air temperature — a thermal gradient in the enclosure lets the dragon choose. Measure the basking-surface temperature with an IR thermometer, not just air temperature."}
        </p>
      </figure>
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
              {isDe ? "Wie sich die Ernährung mit dem Alter verändert" : "Ontogenetic Diet Shift"}
            </h3>
            <p className="text-body-sm text-muted-foreground mt-1">
              {isDe
                ? "Die Balken illustrieren den Wandel vom insektenreichen Jungtierfutter zur pflanzenbetonten Kost. Die Prozentwerte sind Beispiele, keine festen Rationen."
                : "Young dragons eat more insects. Adults generally eat more greens. Percentages illustrate this shift and are not prescribed rations."}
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
              <span className="font-mono text-data-sm text-foreground">{isDe ? row.stage.replace("months", "Monate").replace("Adult (18+ mo)", "Ausgewachsen") : row.stage}</span>
              <div className="flex h-6 w-full rounded-tight overflow-hidden border border-border/60 bg-surface-warm">
                <div
                  className="bg-accent h-full transition-all duration-500"
                  style={{ width: `${row.insect}%` }}
                  aria-hidden="true"
                />
                <div
                  className="bg-forest h-full transition-all duration-500"
                  style={{ width: `${row.plant}%` }}
                  aria-hidden="true"
                />
              </div>
              <span className="font-mono text-[11px] text-muted-foreground sm:text-right tabular">
                {row.insect}% / {row.plant}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Wild-Diät: nach Anzahl vs. Volumen */}
      <section className="my-8 border-l-2 border-accent pl-4">
        <h3 className="folio-kicker mb-4">
          {isDe ? "Freilandnahrung: nach Anzahl vs. Volumen" : "Wild diet: by count vs. volume"}
        </h3>
        <div className="flex gap-6 items-start">
          <div className="max-w-48 flex-1">
            <div className="h-4 bg-accent rounded-tight" style={{ width: "95%" }} aria-hidden="true" />
            <p className="mt-1 text-[10px] font-mono text-muted-foreground">
              {isDe ? "Nach Anzahl · 95 % Termiten" : "By count · 95 % termites"}
            </p>
          </div>
          <div className="max-w-48 flex-1">
            <div className="h-4 bg-forest rounded-tight" style={{ width: "54%" }} aria-hidden="true" />
            <p className="mt-1 text-[10px] font-mono text-muted-foreground">
              {isDe ? "Nach Volumen · 54 % Pflanzenmaterial" : "By volume · 54 % plant matter"}
            </p>
          </div>
        </div>
        <p className="mt-3 text-caption text-muted-foreground max-w-[100ch] mx-auto leading-relaxed">
          {isDe
            ? "In einer australischen Freilandstudie entfielen rund 95 Prozent der gezählten Beutetiere auf geflügelte Termiten. Nach Volumen nahm dagegen pflanzliches Material mit rund 54 Prozent den größten Raum ein. Die Stichprobe zeigt, wie Bartagamen ein zeitweises reiches Angebot nutzen – ganzjährige Futterquoten lassen sich daraus nicht ableiten."
            : "In an Australian field study, winged termites accounted for about 95 percent of individual prey counted. Measured by volume, plant matter occupied the largest share at about 54 percent. The sample illustrates how dragons exploit a seasonal abundance of food. It cannot establish a year-round feeding ratio."}
        </p>
      </section>

      {/* Plant Foods */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-foreground/20 mb-5">
          <h3 className="font-serif text-heading-lg text-foreground">
            {isDe ? "Empfohlene Pflanzennahrung" : "Recommended Plant Matter"}
          </h3>
          <Badge variant="spinifex">{isDe ? "Blattgrün als Basis" : "Leafy greens first"}</Badge>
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

      <section aria-labelledby="unsafe-plants" className="border-t border-border pt-7">
        <div className="flex flex-wrap items-baseline gap-3 justify-between">
          <h3 id="unsafe-plants" className="font-serif text-heading-lg text-foreground">
            {isDe ? "Diese Pflanzen nicht verfüttern" : "Plants to keep out of the food bowl"}
          </h3>
          <Badge variant="terracotta">{isDe ? "Nicht verfüttern" : "Do not feed"}</Badge>
        </div>
        <p className="mt-3 max-w-[72ch] text-body-sm text-muted-foreground">
          {isDe
            ? "Prüfe Salatmischungen, Küchenreste und selbst gepflückte Kräuter vor dem Füttern. Achte auch auf Pflanzen in Reichweite deiner Bartagame. Die Liste zeigt Beispiele und ist nicht vollständig."
            : "Check salad mixes, kitchen scraps and freshly picked greens before feeding. Check plants within reach of your dragon too. This list gives examples and is not exhaustive."}
        </p>
        {plantWarningGroups.map((group) => (
          <div key={group.de} className="mt-8">
            <h4 className="folio-kicker mb-3">{group[lang]}</h4>
            <dl className="grid gap-x-9 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => {
                const [name, reason] = item[lang]
                return (
                  <div key={item.de[0]} className="min-w-0 border-t border-border py-5">
                    <dt className="font-serif text-heading-md text-foreground [overflow-wrap:anywhere]">
                      <span className="mr-2 text-accent" aria-hidden="true">×</span>{name}
                    </dt>
                    <dd className="mt-2 text-body-sm leading-relaxed text-foreground/85">{reason}</dd>
                  </div>
                )
              })}
            </dl>
          </div>
        ))}
        <div className="my-4 border-l-2 border-ochre pl-5">
          <p className="folio-kicker mb-2">{isDe ? "Nur selten anbieten" : "Offer sparingly"}</p>
          <h4 className="font-serif text-heading-md text-foreground">{limitedGreens[lang][0]}</h4>
          <p className="mt-2 max-w-[75ch] text-body-sm leading-relaxed">{limitedGreens[lang][1]}</p>
        </div>
        <p className="mt-6 max-w-[75ch] text-body-sm leading-relaxed">
          <strong>{isDe ? "Verdacht auf Vergiftung? " : "Suspect poisoning? "}</strong>
          {isDe
            ? "Entferne die Futterreste und ruf sofort eine reptilienkundige Tierarztpraxis oder den tierärztlichen Notdienst an. Halte ein Foto oder eine Probe der Pflanze bereit."
            : "Remove the remaining food and call a reptile vet or emergency clinic immediately. Keep a photo or sample of the plant for identification."}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-body-sm text-muted-foreground">
          <span>{isDe ? "Quellen" : "Sources"}</span>
          {Object.values(plantSources).map(([label, url]) => (
            <a key={url} href={url} className="underline underline-offset-4">{label}</a>
          ))}
        </div>
      </section>

      {/* Feeder Insects Table */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-foreground/20 mb-2">
          <h3 className="font-serif text-heading-lg text-foreground">
            {isDe ? "Futterinsekten" : "Feeder Insects"}
          </h3>
          <Badge variant="ochre">{isDe ? "Arten abwechseln" : "Rotate species"}</Badge>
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
          <AccordionTrigger>{isDe ? "Kalzium und Vitamine" : "Supplementation Protocol"}</AccordionTrigger>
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
                    <th className="py-2 pr-4 font-normal">{isDe ? "Futterangebot" : "Food offered"}</th>
                    <th className="py-2 pr-4 font-normal">{isDe ? "Schwerpunkt" : "Focus"}</th>
                    <th className="py-2 font-normal text-right">{isDe ? "Beobachtung" : "Monitor"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 text-body-sm">
                  {feedingSchedule.map((row) => (
                    <tr key={row.age}>
                      <td className="py-3 pr-4 font-serif text-foreground ">{row.age}</td>
                      <td className="py-3 pr-4 font-mono text-data-sm text-accent  tabular">{row.offer}</td>
                      <td className="py-3 pr-4 text-muted-foreground ">{row.focus}</td>
                      <td className="py-3 font-mono text-data-sm text-muted-foreground text-right  tabular">{row.monitor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="toxic">
          <AccordionTrigger>{isDe ? "Weitere ungeeignete Lebensmittel" : "Other foods to avoid"}</AccordionTrigger>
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
          {isDe ? "Krankheiten und Warnzeichen" : "Common Health Reference"}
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
            <p className="folio-kicker mb-3">02 · {isDe ? "Naturgeschichte" : "Natural History"}</p>
              <h2 className="font-serif text-display-md text-foreground font-normal">
                {isDe ? "Lebensweise & Biologie" : "Ecology, Diet & Physiology"}
              </h2>
          </div>
          <p className="lg:col-span-5 text-body text-muted-foreground max-w-[46ch]">
            {isDe ? "Wie lebt die Bartagame im australischen Inland? Entdecke, was sie frisst, wie sie sich verständigt und woran du gesundheitliche Probleme erkennst." : "Explore life in the Australian interior, how diet changes with age, how dragons communicate and when to seek veterinary care."}
          </p>
        </header>

        <NoteSearch />
        <Tabs
          value={activeTab}
          onValueChange={(value) => onTabChange(value as InfoTabId)}
          className="w-full"
        >
          <TabsList className="max-sm:grid max-sm:grid-cols-2 max-sm:gap-1" aria-label={isDe ? "Kapitel zur Naturgeschichte" : "Natural history chapters"}>
            {tabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="habitat"><ResearchNote chapter="habitat" /><HabitatPanel /><FieldNotes chapter="habitat" /></TabsContent>
          <TabsContent value="diet"><ResearchNote chapter="diet" /><DietPanel /><FieldNotes chapter="diet" /></TabsContent>
          <TabsContent value="behavior"><BehaviorPanel /><ResearchNote chapter="behavior" /><FieldNotes chapter="behavior" /></TabsContent>
          <TabsContent value="biology"><ResearchNote chapter="biology" /><BiologyPanel /><FieldNotes chapter="biology" /></TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
