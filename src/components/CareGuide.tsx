"use client"

import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import {
  Home, Droplets, Lightbulb, Leaf, Shield,
  CheckCircle, XCircle, Wrench, Sparkles, Layers,
} from "lucide-react"
import { enclosureSpecs, lightingSpecs, substrateOptions, furniture, dosAndDonts, legalDE } from "@/data/care"
import { useReveal } from "@/hooks/useReveal"

interface SpecRow {
  title: string
  value: string
  meta?: string[]
  note?: string
}

const careCategories: Array<{
  key: string
  label: string
  subtitle: string
  icon: typeof Home
  gradient: string
  iconColor: string
  specs: SpecRow[]
  detailsId: string
  detailsTitle: string
  detailsContent: React.ReactNode
}> = [
  {
    key: "enclosure",
    label: "Enclosure",
    subtitle: "Space, structure, and security",
    icon: Home,
    gradient: "from-terracotta-500/15 to-ochre-500/15",
    iconColor: "text-terracotta-500",
    specs: enclosureSpecs.map((item) => ({
      title: item.label,
      value: item.value,
      note: item.note,
    })),
    detailsId: "enclosure-details",
    detailsTitle: "Detailed setup specifications",
    detailsContent: (
      <div className="prose-custom space-y-2 text-body-sm">
        <p><strong>Rear wall:</strong> 3D background (cork, foam-cement) for climbing enrichment.</p>
        <p><strong>Substrate:</strong> Sand-loam (70/30) or Excavator clay, 10–15 cm depth for burrowing.</p>
        <p><strong>Basking platform:</strong> Flat stone (slate/flagstone) directly under heat lamp — surface 40–45 °C.</p>
        <p><strong>UVB perch:</strong> Branch/cork tube at manufacturer-specified UVB distance (typically 30–40 cm).</p>
        <p><strong>Hides:</strong> Minimum two (warm + cool), cork tubes or caves.</p>
        <p><strong>Humid hide:</strong> Plastic container with damp sphagnum moss, entrance hole.</p>
        <p><strong>Water:</strong> Shallow ceramic bowl, changed daily.</p>
        <p><strong>Feeding:</strong> Low-profile dish for greens; insects offered via tongs.</p>
      </div>
    ),
  },
  {
    key: "lighting",
    label: "Lighting & Heating",
    subtitle: "UVB, heat, and photoperiod",
    icon: Lightbulb,
    gradient: "from-ochre-500/15 to-amber-500/15",
    iconColor: "text-ochre-600 dark:text-ochre-400",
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
    detailsTitle: "Technical specifications",
    detailsContent: (
      <div className="prose-custom space-y-2 text-body-sm">
        <p><strong>UVB:</strong> T5 HO (High Output) tubes only. Compact/coil UVB is insufficient.</p>
        <p><strong>Brands:</strong> Arcadia ProT5 12% Desert, ZooMed ReptiSun 10.0 T5 HO.</p>
        <p><strong>Replacement:</strong> Every 12 months — UVB output degrades invisibly.</p>
        <p><strong>Heat source:</strong> Halogen flood (PAR38, 50–75 W) for visible light and IR-A warmth.</p>
        <p><strong>Control:</strong> Dimming thermostat for basking lamp; digital timer for photoperiod.</p>
        <p><strong>Measurement:</strong> IR thermometer for surface temps; digital probe for air temps.</p>
        <p><strong>Night heat:</strong> Ceramic heat emitter only if ambient drops below 18 °C.</p>
      </div>
    ),
  },
  {
    key: "humidity",
    label: "Humidity & Hygiene",
    subtitle: "Moisture, shedding, and hygiene",
    icon: Droplets,
    gradient: "from-spinifex-500/15 to-emerald-500/15",
    iconColor: "text-spinifex-600 dark:text-spinifex-400",
    specs: [
      { title: "Day RH", value: "30–40%", note: "Cross-ventilation prevents stagnation" },
      { title: "Night RH", value: "50–60%", note: "Natural rise as temperatures drop" },
      { title: "Humid Hide", value: "Always available", note: "Damp sphagnum moss for clean shedding" },
      { title: "Soaking", value: "1–2× weekly, lukewarm", note: "Supports hydration and shedding" },
    ],
    detailsId: "hygiene",
    detailsTitle: "Hygiene schedule",
    detailsContent: (
      <ul className="space-y-2.5 text-body-sm">
        <li className="flex items-start gap-2">
          <CheckCircle className="h-4 w-4 text-spinifex-500 shrink-0 mt-0.5" aria-hidden="true" />
          <span><strong className="text-foreground">Daily:</strong> Remove feces, change water, remove uneaten food</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle className="h-4 w-4 text-spinifex-500 shrink-0 mt-0.5" aria-hidden="true" />
          <span><strong className="text-foreground">Weekly:</strong> Clean water bowl, wipe glass, check humid hide moisture</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle className="h-4 w-4 text-spinifex-500 shrink-0 mt-0.5" aria-hidden="true" />
          <span><strong className="text-foreground">Monthly:</strong> Spot-clean substrate, inspect decor, verify temperatures</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle className="h-4 w-4 text-spinifex-500 shrink-0 mt-0.5" aria-hidden="true" />
          <span><strong className="text-foreground">Annually:</strong> Full substrate replacement, UVB tube swap, enclosure disinfection</span>
        </li>
      </ul>
    ),
  },
]

export function CareGuide() {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>()

  return (
    <section
      id="care"
      ref={sectionRef}
      className={`py-20 sm:py-24 scroll-mt-20 reveal ${isVisible ? "active" : ""}`}
    >
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-5">
            <span className="font-sans text-label-sm font-medium gradient-text">Husbandry</span>
          </div>
          <h2 className="txt-display-md font-display font-semibold tracking-tight text-foreground mb-4">
            Husbandry Guide
          </h2>
          <p className="txt-body-lg text-muted-foreground max-w-prose mx-auto">
            Evidence-based parameters for maintaining{" "}
            <i className="species-name gradient-text font-medium">Pogona vitticeps</i> in captivity.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8 items-start">
          {careCategories.map((category) => (
            <div key={category.key} className="card-surface p-5 sm:p-6 card-hover flex flex-col">
              <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shrink-0`}>
                  <category.icon className={`h-5 w-5 ${category.iconColor}`} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="txt-heading-lg font-display font-semibold text-foreground">
                    {category.label}
                  </h3>
                  <p className="text-caption text-muted-foreground">{category.subtitle}</p>
                </div>
              </div>

              <div className="space-y-3 flex-1">
                {category.specs.map((spec) => (
                  <div
                    key={spec.title}
                    className="p-3.5 rounded-xl bg-muted/35 border border-border/50 hover:border-terracotta-500/30 transition-colors"
                  >
                    <p className="font-sans text-caption-sm text-muted-foreground uppercase tracking-wide mb-0.5">
                      {spec.title}
                    </p>
                    <p className="font-display text-label font-semibold text-foreground">
                      {spec.value}
                    </p>
                    {spec.meta && spec.meta.length > 0 && (
                      <div className="mt-1.5 space-y-0.5">
                        {spec.meta.map((line) => (
                          <p key={line} className="font-sans text-caption text-muted-foreground">
                            {line}
                          </p>
                        ))}
                      </div>
                    )}
                    {spec.note && (
                      <p className="font-sans text-caption-sm text-terracotta-600 dark:text-terracotta-400 mt-1">
                        {spec.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <Accordion type="single" collapsible className="w-full mt-4">
                <AccordionItem value={category.detailsId}>
                  <AccordionTrigger className="py-3 text-label-sm">
                    <Sparkles className="h-4 w-4 text-terracotta-500 shrink-0" aria-hidden="true" />
                    <span>{category.detailsTitle}</span>
                  </AccordionTrigger>
                  <AccordionContent>{category.detailsContent}</AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="card-surface p-5 sm:p-7 card-hover">
            <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-spinifex-500/15 to-emerald-500/15 flex items-center justify-center shrink-0">
                <Layers className="h-5 w-5 text-spinifex-600 dark:text-spinifex-400" aria-hidden="true" />
              </div>
              <div>
                <h3 className="txt-heading-lg font-display font-semibold text-foreground">
                  Substrate Selection
                </h3>
                <p className="text-caption text-muted-foreground">
                  Foundation for natural burrowing behavior and health
                </p>
              </div>
            </div>
            <div className="space-y-2.5">
              {substrateOptions.map((opt) => (
                <div
                  key={opt.name}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border transition-colors ${
                    opt.recommended
                      ? "bg-spinifex-500/8 border-spinifex-500/25"
                      : "bg-terracotta-500/8 border-terracotta-500/25"
                  }`}
                >
                  {opt.recommended ? (
                    <CheckCircle className="h-5 w-5 text-spinifex-600 dark:text-spinifex-400 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-5 w-5 text-terracotta-600 dark:text-terracotta-400 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-label font-semibold text-foreground">{opt.name}</span>
                      <Badge variant={opt.recommended ? "spinifex" : "terracotta"} className="text-caption-sm">
                        {opt.recommended ? "Recommended" : "Avoid"}
                      </Badge>
                    </div>
                    <p className="font-sans text-caption text-muted-foreground mt-0.5">{opt.notes}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface p-5 sm:p-7 card-hover">
            <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-ochre-500/15 to-amber-500/15 flex items-center justify-center shrink-0">
                <Wrench className="h-5 w-5 text-ochre-600 dark:text-ochre-400" aria-hidden="true" />
              </div>
              <div>
                <h3 className="txt-heading-lg font-display font-semibold text-foreground">
                  Furniture Checklist
                </h3>
                <p className="text-caption text-muted-foreground">
                  Essential enclosure elements for welfare
                </p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {furniture.map((item) => (
                <div
                  key={item.item}
                  className="p-3.5 rounded-xl bg-muted/35 border border-border/50 hover:border-ochre-500/35 transition-colors"
                >
                  <p className="font-display text-label font-semibold text-foreground">{item.item}</p>
                  <p className="font-sans text-caption text-muted-foreground mt-0.5">{item.spec}</p>
                  <p className="font-sans text-caption-sm text-terracotta-600 dark:text-terracotta-400 mt-1">
                    → {item.purpose}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="card-surface p-5 sm:p-7 card-hover">
            <h4 className="flex items-center gap-2.5 text-spinifex-700 dark:text-spinifex-400 font-display text-heading-md font-semibold mb-5">
              <CheckCircle className="h-5 w-5" aria-hidden="true" />
              <span>Do</span>
            </h4>
            <ul className="space-y-2.5">
              {dosAndDonts.do.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-3 rounded-xl bg-muted/35 border border-border/50 text-body-sm text-foreground"
                >
                  <CheckCircle className="h-4 w-4 text-spinifex-600 dark:text-spinifex-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-surface p-5 sm:p-7 card-hover">
            <h4 className="flex items-center gap-2.5 text-terracotta-700 dark:text-terracotta-400 font-display text-heading-md font-semibold mb-5">
              <XCircle className="h-5 w-5" aria-hidden="true" />
              <span>Don&apos;t</span>
            </h4>
            <ul className="space-y-2.5">
              {dosAndDonts.dont.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-3 rounded-xl bg-muted/35 border border-border/50 text-body-sm text-foreground"
                >
                  <XCircle className="h-4 w-4 text-terracotta-600 dark:text-terracotta-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="card-surface p-5 sm:p-7 card-hover">
          <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center shrink-0">
              <Shield className="h-5 w-5 text-terracotta-500" aria-hidden="true" />
            </div>
            <div>
              <h3 className="txt-heading-lg font-display font-semibold text-foreground">
                Legal Requirements (Germany)
              </h3>
              <p className="text-caption text-muted-foreground">Compliance checklist for keepers</p>
            </div>
          </div>
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {legalDE.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 p-3.5 rounded-xl bg-muted/35 border border-border/50 text-body-sm text-foreground"
              >
                <Leaf className="h-4 w-4 text-terracotta-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
