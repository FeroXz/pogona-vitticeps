"use client"

import { FieldNotes } from "./FieldNotes"
import { HumidityCycle } from "./HumidityCycle"
import { PhotoperiodChart } from "./PhotoperiodChart"
import { sources } from "@/data/sources"

import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Check, X } from "lucide-react"
import { getCareData } from "@/data/care"
import { useReveal } from "@/hooks/useReveal"
import { useLanguage } from "@/i18n/language-provider"

interface SpecRow {
  title: string
  value: string
  meta?: string[]
  note?: string
}

export function CareGuide() {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>()
  const { lang, isDe } = useLanguage()
  const { enclosureSpecs, lightingSpecs, substrateOptions, furniture, dosAndDonts, legalDE } = getCareData(lang)

  const careColumns: Array<{
    key: string
    index: string
    label: string
    subtitle: string
    specs: SpecRow[]
    detailsId: string
    detailsTitle: string
    detailsContent: React.ReactNode
  }> = [
    {
      key: "enclosure",
      index: "A",
      label: isDe ? "Gehege" : "Enclosure",
      subtitle: isDe ? "Abmessungen, Struktur und Belüftung" : "Dimensions, structure, and ventilation",
      specs: enclosureSpecs.map((item) => ({
        title: item.label,
        value: item.value,
        note: item.note,
      })),
      detailsId: "enclosure-details",
      detailsTitle: isDe ? "Einrichtungs-Hinweise" : "Setup notes",
      detailsContent: (
        <div className="space-y-2 text-body-sm">
          <p><strong className="text-foreground">{isDe ? "Rückwand:" : "Rear wall:"}</strong> {isDe ? "Eine strukturierte Rückwand aus Kork oder Felsoptik schafft zusätzliche Kletterflächen." : "A textured cork or rock-style background provides extra climbing surfaces."}</p>
          <p><strong className="text-foreground">{isDe ? "Bodengrund:" : "Substrate:"}</strong> {isDe ? "Sand-Lehm (70/30) oder Excavator Clay, 10–15 cm Tiefe zum Graben." : "Sand-loam (70/30) or Excavator clay, 10–15 cm depth for burrowing."}</p>
          <p><strong className="text-foreground">{isDe ? "Sonnenplatz:" : "Basking platform:"}</strong> {isDe ? "Flacher Stein (Schiefer/Flagstone) unter Wärmelampe — Oberfläche mit IR-Thermometer prüfen." : "Flat stone (slate/flagstone) under heat lamp — check the surface with an IR thermometer."}</p>
          <p><strong className="text-foreground">{isDe ? "UVB-Platz:" : "UVB perch:"}</strong> {isDe ? "Ast oder Korkröhre im herstellerspezifischen Abstand." : "Branch or cork tube at manufacturer-specified distance."}</p>
          <p><strong className="text-foreground">{isDe ? "Verstecke:" : "Hides:"}</strong> {isDe ? "Mindestens zwei (warm und kühl), plus Feuchtversteck mit feuchtem Sphagnum." : "Minimum two (warm and cool), plus a humid hide with damp sphagnum."}</p>
          <p><strong className="text-foreground">{isDe ? "Wasser & Futter:" : "Water & feeding:"}</strong> {isDe ? "Flache Keramikschale, täglich wechseln; niedrige Schale für Grünfutter." : "Shallow ceramic bowl changed daily; low dish for greens."}</p>
        </div>
      ),
    },
    {
      key: "lighting",
      index: "B",
      label: isDe ? "Beleuchtung & Heizung" : "Lighting & Heating",
      subtitle: isDe ? "UVB-Ausbeute, Wärme und Photoperiode" : "UVB output, heat, and photoperiod",
      specs: lightingSpecs.map((item) => ({
        title: item.component,
        value: item.spec,
        meta: [
          item.distance ? `${isDe ? "Abstand:" : "Distance:"} ${item.distance}` : "",
          item.replacement ? `${isDe ? "Wechsel:" : "Replace:"} ${item.replacement}` : "",
          item.schedule ? `${isDe ? "Plan:" : "Schedule:"} ${item.schedule}` : "",
          item.control ? `${isDe ? "Steuerung:" : "Control:"} ${item.control}` : "",
        ].filter(Boolean),
        note: item.note || item.purpose || undefined,
      })),
      detailsId: "lighting-details",
      detailsTitle: isDe ? "Technische Hinweise" : "Technical notes",
      detailsContent: (
        <div className="space-y-2 text-body-sm">
          <p><strong className="text-foreground">{isDe ? "UVB:" : "UVB:"}</strong> {isDe ? "Eine längliche UVB-Röhre kann einen breiten Sonnenplatz abdecken." : "A linear UVB tube can cover a wide basking area."}</p>
          <p><strong className="text-foreground">{isDe ? "Empfohlen:" : "Recommended:"}</strong> {isDe ? "Arcadia ProT5 12% Desert oder ZooMed ReptiSun 10.0 T5 HO." : "Arcadia ProT5 12% Desert or ZooMed ReptiSun 10.0 T5 HO."}</p>
          <p><strong className="text-foreground">{isDe ? "Wechsel:" : "Replacement:"}</strong> {isDe ? "Nach Messwert und Herstellerangaben. Sichtbares Licht verrät wenig über die UVB-Leistung." : "Use measurements and manufacturer guidance. Visible light cannot indicate UVB output."}</p>
          <p><strong className="text-foreground">{isDe ? "Steuerung:" : "Control:"}</strong> {isDe ? "Dimm-Thermostat für Wärmespot; digitaler Timer für Photoperiode." : "Dimming thermostat for basking lamp; digital timer for photoperiod."}</p>
          <p><strong className="text-foreground">{isDe ? "Messung:" : "Measurement:"}</strong> {isDe ? "IR-Thermometer für Oberflächentemperaturen; Fühler für Lufttemperaturen." : "IR thermometer for surface temps; probe for air temps."}</p>
          <LightingGradient />
        </div>
      ),
    },
    {
      key: "humidity",
      index: "C",
      label: isDe ? "Feuchte & Hygiene" : "Humidity & Hygiene",
      subtitle: isDe ? "Feuchtigkeit, Häutung und Wartung" : "Moisture, shedding, and maintenance",
      specs: [
        { title: isDe ? "Tag rF" : "Day RH", value: "30–40%", note: isDe ? "Querlüftung verhindert Stagnation" : "Cross-ventilation prevents stagnation" },
        { title: isDe ? "Nacht rF" : "Night RH", value: isDe ? "Kein eigener Zielwert" : "No separate target", note: isDe ? "Beim Abkühlen steigt die relative Feuchte an" : "Relative humidity rises as air cools" },
        { title: isDe ? "Feuchtversteck" : "Humid hide", value: isDe ? "Immer verfügbar" : "Always available", note: isDe ? "Feuchtes Sphagnum für saubere Häutung" : "Damp sphagnum moss for clean shedding" },
        { title: isDe ? "Trinkwasser" : "Drinking water", value: isDe ? "Täglich frisch" : "Fresh daily", note: isDe ? "Flache Schale reinigen und neu befüllen" : "Wash and refill a shallow bowl" },
      ],
      detailsId: "hygiene-details",
      detailsTitle: isDe ? "Hygiene-Plan" : "Hygiene schedule",
      detailsContent: (
        <dl className="space-y-2 text-body-sm">
          <div><dt className="inline font-semibold text-foreground">{isDe ? "Täglich: " : "Daily: "}</dt><dd className="inline">{isDe ? "Kot entfernen, Wasser erneuern, Grünfutterreste beseitigen." : "Remove feces, refresh water, clear uneaten greens."}</dd></div>
          <div><dt className="inline font-semibold text-foreground">{isDe ? "Wöchentlich: " : "Weekly: "}</dt><dd className="inline">{isDe ? "Wasserschale reinigen, Glasscheiben wischen, Feuchtversteck nachfeuchten." : "Clean water bowl, wipe glass, re-moisten humid hide."}</dd></div>
          <div><dt className="inline font-semibold text-foreground">{isDe ? "Monatlich: " : "Monthly: "}</dt><dd className="inline">{isDe ? "Bodengrund punktuell reinigen, Einrichtung prüfen, Temperaturgradient verifizieren." : "Spot-clean substrate, inspect decor, verify thermal gradient."}</dd></div>
          <div><dt className="inline font-semibold text-foreground">{isDe ? "Jährlich: " : "Annually: "}</dt><dd className="inline">{isDe ? "Kompletter Bodengrund-Wechsel, UVB-Leistung prüfen, Terrarium desinfizieren." : "Full substrate swap, check UVB output, disinfect enclosure."}</dd></div>
        </dl>
      ),
    },
  ]

  return (
    <section
      id="care"
      ref={sectionRef}
      className={`editorial-section bg-surface-warm/70 scroll-mt-16 reveal ${isVisible ? "active" : ""}`}
    >
      <div className="editorial-container">
        <header className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <p className="folio-kicker mb-3">03 · {isDe ? "Haltung" : "Husbandry"}</p>
            <h2 className="font-serif text-display-md text-foreground font-normal">
              {isDe ? "Haltungsparameter" : "Captive Care Specifications"}
            </h2>
          </div>
          <p className="lg:col-span-5 text-body text-muted-foreground max-w-[46ch]">
            {isDe
              ? "Evidenzbasierte Umgebungsparameter für die langfristige Gesundheit von "
              : "Evidence-based environmental parameters for maintaining "}
            <em className="species-italic text-foreground">Pogona vitticeps</em>
            {isDe ? " in der Haltung." : " in long-term health."}
          </p>
        </header>
        <FieldNotes chapter="care" />

        {/* 3-Column Open Specification Sheets */}
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-0 lg:divide-x lg:divide-border pb-14 border-b border-border">
          {careColumns.map((col, idx) => (
            <div
              key={col.key}
              className={`flex flex-col ${
                idx === 0 ? "lg:pr-8" : idx === 1 ? "lg:px-8" : "lg:pl-8"
              }`}
            >
              <div className="pb-4 border-b border-foreground/20 mb-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent mb-1">
                  Spec {col.index}
                </p>
                <h3 className="font-serif text-heading-lg text-foreground">{col.label}</h3>
                <p className="text-caption text-muted-foreground mt-0.5">{col.subtitle}</p>
              </div>

              <dl className="divide-y divide-border/70 flex-1">
                {col.specs.map((spec) => (
                  <div key={spec.title} className="py-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                      {spec.title}
                    </dt>
                    <dd className="font-serif text-[1.1rem] text-foreground mt-0.5 leading-snug">
                      {spec.value}
                    </dd>
                    {spec.meta && spec.meta.length > 0 && (
                      <div className="mt-1 space-y-0.5 text-caption text-muted-foreground">
                        {spec.meta.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    )}
                    {spec.note && (
                      <p className="mt-1 text-caption text-accent/90">{spec.note}</p>
                    )}
                  </div>
                ))}
              </dl>

              <Accordion type="single" collapsible className="mt-2">
                <AccordionItem value={col.detailsId}>
                  <AccordionTrigger className="py-3 text-heading-sm font-sans font-medium">
                    {col.detailsTitle}
                  </AccordionTrigger>
                  <AccordionContent>{col.detailsContent}</AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          ))}
        </div>

        <HumidityCycle />
        <PhotoperiodChart />

        {/* Substrate Selection Table */}
        <div className="py-14 border-b border-border">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <h3 className="font-serif text-display-sm text-foreground font-normal">
              {isDe ? "Bodengrund-Vergleich" : "Substrate Comparison"}
            </h3>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
              {isDe ? "Grabfähige Tiefe: 10–15 cm" : "Diggable depth: 10–15 cm"}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-foreground/20 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                  <th className="py-3 pr-5 font-normal">{isDe ? "Bodengrund" : "Substrate"}</th>
                  <th className="py-3 pr-5 font-normal">{isDe ? "Bewertung" : "Verdict"}</th>
                  <th className="py-3 font-normal">{isDe ? "Hinweise" : "Notes"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 text-body-sm">
                {substrateOptions.map((opt) => (
                  <tr key={opt.name}>
                    <td className="py-3.5 pr-5 font-serif text-[1.05rem] text-foreground whitespace-nowrap">
                      {opt.name}
                    </td>
                    <td className="py-3.5 pr-5 whitespace-nowrap">
                      <Badge variant={opt.recommended ? "spinifex" : "terracotta"}>
                        {opt.recommended ? (isDe ? "Empfohlen" : "Recommended") : (isDe ? "Meiden" : "Avoid")}
                      </Badge>
                    </td>
                    <td className="py-3.5 text-muted-foreground">{opt.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-caption text-muted-foreground max-w-[82ch] leading-relaxed">
            {isDe
              ? "Zur Studienlage: Naturnahe, strukturierte Terrarien bieten stabilere Temperaturvielfalt und fördern Erkundungsverhalten; die Gesamtgröße kann den Nutzen von Einrichtung jedoch begrenzen. Bei Verstopfungsrisiken auf losem Substrat wirken Partikelgröße, Hydration, Temperatur und UVB/Kalziumversorgung zusammen."
              : "Research context: Naturalistic, structured enclosures offer greater thermal heterogeneity and support exploratory behaviour, though overall size may limit the benefit of enrichment. Impaction risk on loose substrate reflects the combined effects of particle size, hydration, heat, and UVB/calcium status."}{" "}
            <a className="underline underline-offset-4 text-foreground/80" href={sources.enclosureDesign[1]} target="_blank" rel="noopener noreferrer">
              {sources.enclosureDesign[0]}
            </a>
            {" · "}
            <a className="underline underline-offset-4 text-foreground/80" href={sources.enrichment[1]} target="_blank" rel="noopener noreferrer">
              {sources.enrichment[0]}
            </a>
          </p>
        </div>

        {/* Furniture Checklist */}
        <div className="py-14 border-b border-border">
          <h3 className="font-serif text-display-sm text-foreground font-normal mb-6">
            {isDe ? "Einrichtungs- & Anreicherungs-Checkliste" : "Furniture & Enrichment Checklist"}
          </h3>
          <dl className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {furniture.map((item, idx) => (
              <div key={item.item} className="border-t border-border pt-4">
                <span className="font-mono text-[11px] text-muted-foreground tabular">
                  0{idx + 1}
                </span>
                <dt className="font-serif text-heading-md text-foreground mt-1">
                  {item.item}
                </dt>
                <dd className="text-caption text-muted-foreground mt-1 leading-snug">
                  {item.spec}
                </dd>
                <dd className="text-caption text-forest font-medium mt-1.5">
                  → {item.purpose}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Do / Don't Ledger */}
        <div className="py-14 grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="flex items-center gap-2 font-serif text-heading-lg text-forest pb-3 border-b-2 border-forest/40 mb-4">
              <Check className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              <span>{isDe ? "Wesentliche Maßnahmen" : "Essential Practices"}</span>
            </h3>
            <ul className="divide-y divide-border/70 text-body-sm">
              {dosAndDonts.do.map((item) => (
                <li key={item} className="py-3 flex items-baseline gap-3 text-foreground/90">
                  <span className="text-forest font-mono text-xs shrink-0" aria-hidden="true">+</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-serif text-heading-lg text-accent pb-3 border-b-2 border-accent/40 mb-4">
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              <span>{isDe ? "Häufige Fehler" : "Common Pitfalls"}</span>
            </h3>
            <ul className="divide-y divide-border/70 text-body-sm">
              {dosAndDonts.dont.map((item) => (
                <li key={item} className="py-3 flex items-baseline gap-3 text-foreground/90">
                  <span className="text-accent font-mono text-xs shrink-0" aria-hidden="true">−</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal DE Band */}
        <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8">
          <p className="folio-kicker mb-2">{isDe ? "Rechtliches · Deutschland" : "Legal Requirements · Germany"}</p>
          <h3 className="font-serif text-heading-lg text-foreground mb-5">
            {isDe ? "Vor der Anschaffung" : "Before acquiring a dragon"}
          </h3>
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 text-body-sm text-foreground/90">
            {legalDE.map((item) => (
              <li key={item} className="flex items-baseline gap-2.5">
                <span className="font-mono text-[11px] text-accent shrink-0" aria-hidden="true">§</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function LightingGradient() {
  const { isDe } = useLanguage()
  return (
    <div className="space-y-2 mt-4">
      <p className="text-body-sm text-muted-foreground">
        {isDe ? "Temperaturgradient im Terrarium:" : "Temperature gradient in the enclosure:"}
      </p>
      <div
        className="flex h-3 rounded-full overflow-hidden border border-border/50"
        role="img"
        aria-label={isDe ? "Temperaturgradient: heißes Ende (38–42 °C, RSPCA), kühlerer Bereich (22–26 °C)" : "Temperature gradient: hot end (38–42 °C, RSPCA), cooler area (22–26 °C)"}
      >
        <div className="bg-gradient-to-r from-accent via-ochre to-ochre/70" style={{ width: "65%" }} />
        <div className="bg-forest/50" style={{ width: "35%" }} />
      </div>
      <div className="flex justify-between text-[11px] text-muted-foreground font-mono">
        <span>{isDe ? "Heißes Ende (38–42 °C, RSPCA)" : "Hot end (38–42 °C, RSPCA)"}</span>
        <span>{isDe ? "Abkühlender Bereich (22–26 °C)" : "Cool area (22–26 °C)"}</span>
      </div>
      <p className="text-caption text-muted-foreground leading-relaxed">
        {isDe
          ? "Miss die Oberflächentemperatur mit einem Infrarot-Thermometer. Der Gradient zeigt, wozu Schatten- und Versteckplätze dienen."
          : "Measure surface temperature with an IR thermometer. The gradient shows why shaded retreats exist."}
      </p>
    </div>
  )
}
