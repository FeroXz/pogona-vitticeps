"use client"

import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Check, X } from "lucide-react"
import { enclosureSpecs, lightingSpecs, substrateOptions, furniture, dosAndDonts, legalDE } from "@/data/care"
import { useReveal } from "@/hooks/useReveal"

interface SpecRow {
  title: string
  value: string
  meta?: string[]
  note?: string
}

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
    label: "Enclosure",
    subtitle: "Dimensions, structure, and ventilation",
    specs: enclosureSpecs.map((item) => ({
      title: item.label,
      value: item.value,
      note: item.note,
    })),
    detailsId: "enclosure-details",
    detailsTitle: "Setup notes",
    detailsContent: (
      <div className="space-y-2 text-body-sm">
        <p><strong className="text-foreground">Rear wall:</strong> 3D background (cork, foam-cement) for climbing enrichment.</p>
        <p><strong className="text-foreground">Substrate:</strong> Sand-loam (70/30) or Excavator clay, 10–15 cm depth for burrowing.</p>
        <p><strong className="text-foreground">Basking platform:</strong> Flat stone (slate/flagstone) under heat lamp — surface 40–45 °C.</p>
        <p><strong className="text-foreground">UVB perch:</strong> Branch or cork tube at manufacturer-specified distance (30–40 cm).</p>
        <p><strong className="text-foreground">Hides:</strong> Minimum two (warm and cool), plus a humid hide with damp sphagnum.</p>
        <p><strong className="text-foreground">Water &amp; feeding:</strong> Shallow ceramic bowl changed daily; low dish for greens.</p>
      </div>
    ),
  },
  {
    key: "lighting",
    index: "B",
    label: "Lighting & Heating",
    subtitle: "UVB output, heat, and photoperiod",
    specs: lightingSpecs.map((item) => ({
      title: item.component,
      value: item.spec,
      meta: [
        item.distance ? `Distance: ${item.distance}` : "",
        item.replacement ? `Replace: ${item.replacement}` : "",
        item.schedule ? `Schedule: ${item.schedule}` : "",
        item.control ? `Control: ${item.control}` : "",
      ].filter(Boolean),
      note: item.note || item.purpose || undefined,
    })),
    detailsId: "lighting-details",
    detailsTitle: "Technical notes",
    detailsContent: (
      <div className="space-y-2 text-body-sm">
        <p><strong className="text-foreground">UVB:</strong> T5 HO tubes only — compact/coil bulbs provide insufficient output.</p>
        <p><strong className="text-foreground">Recommended:</strong> Arcadia ProT5 12% Desert or ZooMed ReptiSun 10.0 T5 HO.</p>
        <p><strong className="text-foreground">Replacement:</strong> Every 12 months — UV output degrades invisibly.</p>
        <p><strong className="text-foreground">Control:</strong> Dimming thermostat for basking lamp; digital timer for photoperiod.</p>
        <p><strong className="text-foreground">Measurement:</strong> IR thermometer for surface temps; probe for air temps.</p>
      </div>
    ),
  },
  {
    key: "humidity",
    index: "C",
    label: "Humidity & Hygiene",
    subtitle: "Moisture, shedding, and maintenance",
    specs: [
      { title: "Day RH", value: "30–40%", note: "Cross-ventilation prevents stagnation" },
      { title: "Night RH", value: "50–60%", note: "Natural rise as temperatures cool" },
      { title: "Humid hide", value: "Always available", note: "Damp sphagnum moss for clean shedding" },
      { title: "Soaking", value: "1–2× weekly, lukewarm", note: "Supports hydration and shedding" },
    ],
    detailsId: "hygiene-details",
    detailsTitle: "Hygiene schedule",
    detailsContent: (
      <dl className="space-y-2 text-body-sm">
        <div><dt className="inline font-semibold text-foreground">Daily: </dt><dd className="inline">Remove feces, refresh water, clear uneaten greens.</dd></div>
        <div><dt className="inline font-semibold text-foreground">Weekly: </dt><dd className="inline">Clean water bowl, wipe glass, re-moisten humid hide.</dd></div>
        <div><dt className="inline font-semibold text-foreground">Monthly: </dt><dd className="inline">Spot-clean substrate, inspect decor, verify thermal gradient.</dd></div>
        <div><dt className="inline font-semibold text-foreground">Annually: </dt><dd className="inline">Full substrate swap, replace T5 UVB tube, disinfect enclosure.</dd></div>
      </dl>
    ),
  },
]

export function CareGuide() {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>()

  return (
    <section
      id="care"
      ref={sectionRef}
      className={`editorial-section bg-surface-warm/70 scroll-mt-16 reveal ${isVisible ? "active" : ""}`}
    >
      <div className="editorial-container">
        <header className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <p className="folio-kicker mb-3">03 · Husbandry</p>
            <h2 className="font-serif text-display-md text-foreground font-normal">
              Captive Care Specifications
            </h2>
          </div>
          <p className="lg:col-span-5 text-body text-muted-foreground max-w-[46ch]">
            Evidence-based environmental parameters for maintaining{" "}
            <em className="species-italic text-foreground">Pogona vitticeps</em> in long-term health.
          </p>
        </header>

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

        {/* Substrate Selection Table */}
        <div className="py-14 border-b border-border">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <h3 className="font-serif text-display-sm text-foreground font-normal">
              Substrate Comparison
            </h3>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
              Diggable depth: 10–15 cm
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-foreground/20 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                  <th className="py-3 pr-5 font-normal">Substrate</th>
                  <th className="py-3 pr-5 font-normal">Verdict</th>
                  <th className="py-3 font-normal">Notes</th>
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
                        {opt.recommended ? "Recommended" : "Avoid"}
                      </Badge>
                    </td>
                    <td className="py-3.5 text-muted-foreground">{opt.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Furniture Checklist */}
        <div className="py-14 border-b border-border">
          <h3 className="font-serif text-display-sm text-foreground font-normal mb-6">
            Furniture &amp; Enrichment Checklist
          </h3>
          <dl className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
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
              <span>Essential Practices</span>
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
              <span>Common Pitfalls</span>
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
          <p className="folio-kicker mb-2">Legal Requirements · Germany</p>
          <h3 className="font-serif text-heading-lg text-foreground mb-5">
            Compliance Checklist for Keepers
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
