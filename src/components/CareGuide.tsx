"use client"

import { useEffect, useRef, useState } from "react"
import { Badge } from "@/components/ui/badge"
import {
  Home, Droplets, Lightbulb, Leaf, Shield,
  CheckCircle, XCircle, Wrench, Sparkles, Layers,
  ChevronDown
} from "lucide-react"
import { enclosureSpecs, lightingSpecs, substrateOptions, furniture, dosAndDonts, legalDE } from "@/data/care"

const sections = [
  {
    key: "enclosure",
    label: "Enclosure",
    icon: Home,
    specs: enclosureSpecs,
    gradient: "from-terracotta-500/20 to-ochre-500/20",
    iconColor: "text-terracotta-500",
    details: "enclosure-details",
    detailsTitle: "Detailed setup specifications",
    detailsContent: (
      <>
        <p><strong>Rear wall:</strong> 3D background (cork, foam-cement) for climbing enrichment.</p>
        <p><strong>Substrate:</strong> Sand-loam (70/30) or Excavator clay, 10–15 cm depth for burrowing.</p>
        <p><strong>Basking platform:</strong> Flat stone (slate/flagstone) directly under heat lamp — surface 40–45 °C.</p>
        <p><strong>UVB perch:</strong> Branch/cork tube at manufacturer-specified UVB distance (typically 30–40 cm).</p>
        <p><strong>Hides:</strong> Minimum two (warm + cool), cork tubes or caves.</p>
        <p><strong>Humid hide:</strong> Plastic container with damp sphagnum moss, entrance hole.</p>
        <p><strong>Water:</strong> Shallow ceramic bowl, changed daily.</p>
        <p><strong>Feeding:</strong> Low-profile dish for greens; insects offered via tongs.</p>
      </>
    )
  },
  {
    key: "lighting",
    label: "Lighting &amp; Heating",
    icon: Lightbulb,
    specs: lightingSpecs,
    gradient: "from-ochre-500/20 to-amber-500/20",
    iconColor: "text-ochre-500",
    details: "lighting-details",
    detailsTitle: "Technical specifications",
    detailsContent: (
      <>
        <p><strong>UVB:</strong> T5 HO (High Output) tubes only. Compact/coil UVB is insufficient.</p>
        <p><strong>Brands:</strong> Arcadia ProT5 12% Desert, ZooMed ReptiSun 10.0 T5 HO.</p>
        <p><strong>Replacement:</strong> Every 12 months — UVB output degrades invisibly.</p>
        <p><strong>Heat source:</strong> Halogen flood (par38, 50–75 W) or ceramic + halogen for visible light.</p>
        <p><strong>Control:</strong> Dimming thermostat for basking lamp; digital timer for photoperiod.</p>
        <p><strong>Measurement:</strong> IR thermometer for surface temps; digital probe for air temps.</p>
        <p><strong>Night heat:</strong> Ceramic heat emitter only if ambient drops below 18 °C.</p>
      </>
    )
  },
  {
    key: "humidity",
    label: "Humidity &amp; Hygiene",
    icon: Droplets,
    specs: [
      { component: "Day RH", spec: "30–40%", distance: "", replacement: "", schedule: "", control: "", note: "" },
      { component: "Night RH", spec: "50–60%", distance: "", replacement: "", schedule: "", control: "", note: "" },
      { component: "Humid Hide", spec: "Always available (sphagnum)", distance: "", replacement: "", schedule: "", control: "", note: "" },
      { component: "Soaking", spec: "1–2× weekly, lukewarm", distance: "", replacement: "", schedule: "", control: "", note: "" },
    ],
    gradient: "from-spinifex-500/20 to-emerald-500/20",
    iconColor: "text-spinifex-500",
    details: "hygiene",
    detailsTitle: "Hygiene schedule",
    detailsContent: (
      <>
        <p className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-spinifex-500" /> Daily: Remove feces, change water, remove uneaten food</p>
        <p className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-spinifex-500" /> Weekly: Clean water bowl, wipe glass, check humid hide moisture</p>
        <p className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-spinifex-500" /> Monthly: Spot-clean substrate, inspect decor, verify temperatures</p>
        <p className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-spinifex-500" /> Annually: Full substrate replacement, UVB tube swap, enclosure disinfection</p>
      </>
    )
  }
] as const

export function CareGuide() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const [openAccordion, setOpenAccordion] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="care" ref={sectionRef} className="py-24 scroll-mt-24 reveal" style={{ transitionDelay: isVisible ? "0ms" : "200ms" }}>
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center mb-16 reveal reveal-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="font-sans text-label-sm text-[rgb(var(--foreground))]">
              <span className="gradient-text animate-gradient">Care</span>
            </span>
          </div>
          <h2 className="txt-display-md font-display font-medium tracking-tight text-[rgb(var(--foreground))] mb-4">
            Husbandry Guide
          </h2>
          <p className="txt-body-lg text-[rgb(var(--muted-foreground))] max-w-prose mx-auto">
            Evidence-based parameters for maintaining <i className="species-name gradient-text">Pogona vitticeps</i> in captivity.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12 stagger-children">
          {sections.map((section, index) => (
            <div
              key={section.key}
              className="group glass-strong rounded-2xl p-6 card-hover hover:border-terracotta-500/30 transition-all duration-300 stagger-children"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${section.gradient} flex items-center justify-center group-hover:opacity-80 transition-opacity`}>
                  <section.icon className={`h-6 w-6 ${section.iconColor}`} />
                </div>
                <div>
                  <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">{section.label}</h3>
                  <p className="text-caption text-[rgb(var(--muted-foreground))]">
                    {section.key === "enclosure" ? "Space, structure, and security" :
                     section.key === "lighting" ? "UVB, heat, and photoperiod" :
                     "Moisture, shedding, and hygiene"}
                  </p>
                </div>
              </div>

              <div className="space-y-3 stagger-children">
                {section.specs.map((spec: any, specIndex: number) => (
                  <div
                    key={spec.component}
                    className="group p-4 rounded-xl glass card-hover hover:border-terracotta-500/30 hover:translate-x-1 transition-all duration-300"
                    style={{ transitionDelay: `${specIndex * 50}ms` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center group-hover:from-terracotta-500/30 group-hover:to-ochre-500/30 transition-colors duration-300">
                        <Home className="h-5 w-5 text-terracotta-500 group-hover:text-terracotta-400 transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide mb-1">{spec.component}</p>
                        <p className="font-display text-label font-medium text-[rgb(var(--foreground))] gradient-text">{spec.spec}</p>
                        {spec.distance && <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-1">Distance: {spec.distance}</p>}
                        {spec.replacement && <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-1">Replace: {spec.replacement}</p>}
                        {spec.schedule && <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-1">Schedule: {spec.schedule}</p>}
                        {spec.control && <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-1">Control: {spec.control}</p>}
                        {spec.note && <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-1 text-terracotta-500">{spec.note}</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <button
                  onClick={() => setOpenAccordion(openAccordion === section.details ? null : section.details)}
                  className="w-full flex items-center justify-between gap-3 p-3 rounded-xl glass card-hover group hover:border-terracotta-500/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center group-hover:from-terracotta-500/30 group-hover:to-ochre-500/30 transition-colors duration-300">
                      <Sparkles className="h-4 w-4 text-terracotta-500" />
                    </div>
                    <span className="font-sans text-label text-terracotta-500 group-hover:text-terracotta-400 transition-colors">{section.detailsTitle}</span>
                  </div>
                  <ChevronDown className={`h-5 w-5 text-terracotta-500 transition-transform duration-300 ${openAccordion === section.details ? "rotate-180" : ""}`} />
                </button>
                <div className="overflow-hidden transition-all duration-500 ease-out" style={{ maxHeight: openAccordion === section.details ? "500px" : "0" }}>
                  <div className="prose-custom pt-2 stagger-children">
                    {section.detailsContent}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-strong rounded-2xl p-6 card-hover mb-10 stagger-children reveal reveal-left" style={{ transitionDelay: "400ms" }}>
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
              <Layers className="h-5 w-5 text-emerald-500" />
            </div>
            <div>
              <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Substrate Selection</h3>
              <p className="text-caption text-[rgb(var(--muted-foreground))]">Foundation for natural behavior and health</p>
            </div>
          </div>
          <div className="space-y-3 stagger-children">
            {substrateOptions.map((opt, index) => (
              <div
                key={opt.name}
                className={`group p-4 rounded-xl ${opt.recommended
                  ? "bg-gradient-to-r from-spinifex-500/10 to-emerald-500/10 border border-spinifex-200 dark:border-spinifex-800"
                  : "bg-gradient-to-r from-terracotta-500/10 to-ochre-500/10 border border-terracotta-200 dark:border-terracotta-800"} card-hover hover:border-terracotta-500/30 transition-all duration-300`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${opt.recommended
                    ? "bg-gradient-to-br from-spinifex-500/20 to-emerald-500/20"
                    : "bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20"}`}>
                    {opt.recommended ? (
                      <CheckCircle className="h-5 w-5 text-spinifex-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-terracotta-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-display text-label font-medium text-[rgb(var(--foreground))]">{opt.name}</span>
                      {opt.recommended && <Badge variant="spinifex" className="text-caption-sm">Recommended</Badge>}
                    </div>
                    <p className="font-sans text-body-sm text-[rgb(var(--muted-foreground))]">{opt.notes}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-strong rounded-2xl p-6 card-hover mb-10 stagger-children reveal reveal-right" style={{ transitionDelay: "500ms" }}>
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
              <Wrench className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Furniture Checklist</h3>
              <p className="text-caption text-[rgb(var(--muted-foreground))]">Essential enclosure elements for welfare</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-3 stagger-children">
            {furniture.map((item, index) => (
              <div
                key={item.item}
                className="group p-4 rounded-xl glass card-hover hover:border-terracotta-500/30 hover:translate-x-1 transition-all duration-300"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center group-hover:from-terracotta-500/30 group-hover:to-ochre-500/30 transition-colors duration-300">
                    <Wrench className="h-5 w-5 text-terracotta-500" />
                  </div>
                  <div>
                    <p className="font-display text-label font-medium text-[rgb(var(--foreground))] group-hover:text-terracotta-500 transition-colors">{item.item}</p>
                    <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-0.5">{item.spec}</p>
                    <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] mt-1">→ {item.purpose}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-10 stagger-children">
          <div className="glass-strong rounded-2xl p-6 card-hover reveal reveal-left">
            <h4 className="flex items-center gap-2 text-spinifex-600 dark:text-spinifex-400 font-display text-heading-sm mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-spinifex-500/20 to-emerald-500/20 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-spinifex-500" />
              </div>
              <span>Do</span>
            </h4>
            <ul className="space-y-3 stagger-children">
              {dosAndDonts.do.map((item, index) => (
                <li key={item} className="group p-3 rounded-xl glass card-hover hover:border-spinifex-500/30 hover:translate-x-1 transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-spinifex-500/20 to-emerald-500/20 flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-spinifex-500" />
                    </div>
                    <span className="font-sans text-body-sm text-[rgb(var(--foreground))] group-hover:text-spinifex-600 transition-colors">{item}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-strong rounded-2xl p-6 card-hover reveal reveal-right">
            <h4 className="flex items-center gap-2 text-terracotta-600 dark:text-terracotta-400 font-display text-heading-sm mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center">
                <XCircle className="h-5 w-5 text-terracotta-500" />
              </div>
              <span>Don't</span>
            </h4>
            <ul className="space-y-3 stagger-children">
              {dosAndDonts.dont.map((item, index) => (
                <li key={item} className="group p-3 rounded-xl glass card-hover hover:border-terracotta-500/30 hover:translate-x-[-2px] transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center">
                      <XCircle className="h-4 w-4 text-terracotta-500" />
                    </div>
                    <span className="font-sans text-body-sm text-[rgb(var(--foreground))] group-hover:text-terracotta-600 transition-colors">{item}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="glass-strong rounded-2xl p-6 card-hover stagger-children">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center">
              <Shield className="h-5 w-5 text-terracotta-500" />
            </div>
            <div>
              <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))]">Legal Requirements (Germany)</h3>
              <p className="text-caption text-[rgb(var(--muted-foreground))]">Compliance checklist for keepers</p>
            </div>
          </div>
          <ul className="space-y-3 stagger-children">
            {legalDE.map((item, index) => (
              <li key={item} className="group p-3 rounded-xl glass card-hover hover:border-terracotta-500/30 hover:translate-x-1 transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center">
                    <Leaf className="h-4 w-4 text-terracotta-500" />
                  </div>
                  <span className="font-sans text-body-sm text-[rgb(var(--foreground))] group-hover:text-terracotta-600 transition-colors">{item}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}