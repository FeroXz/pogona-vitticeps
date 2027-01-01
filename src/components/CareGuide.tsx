"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import {
  Home, Droplets, Lightbulb, Leaf, Shield,
  AlertTriangle, CheckCircle, XCircle
} from "lucide-react"
import { enclosureSpecs, lightingSpecs, substrateOptions, furniture, dosAndDonts, legalDE } from "@/data/care"
import { cn } from "@/lib/utils"

export function CareGuide() {
  return (
    <section id="care" className="py-20 scroll-mt-24">
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="txt-display-md font-display font-medium tracking-tight text-[rgb(var(--foreground))] mb-4">
            Husbandry Guide
          </h2>
          <p className="txt-body-lg text-[rgb(var(--muted-foreground))]">
            Evidence-based parameters for maintaining <i className="species-name">Pogona vitticeps</i> in captivity.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-heading-md">
                <Home className="h-5 w-5 text-terracotta-500" />
                Enclosure
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {enclosureSpecs.map((spec) => (
                  <div key={spec.label} className="flex items-start gap-3 p-3 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
                    <Home className="h-5 w-5 text-terracotta-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">{spec.label}</p>
                      <p className="font-display text-label font-medium text-[rgb(var(--foreground))]">{spec.value}</p>
                      <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-0.5">{spec.note}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="enclosure-details">
                  <AccordionTrigger className="font-sans text-label text-terracotta-500 hover:text-terracotta-600">
                    Detailed setup specifications
                  </AccordionTrigger>
                  <AccordionContent className="prose-custom pt-2 space-y-3">
                    <p><strong>Rear wall:</strong> 3D background (cork, foam-cement) for climbing enrichment.</p>
                    <p><strong>Substrate:</strong> Sand-loam (70/30) or Excavator clay, 10–15 cm depth for burrowing.</p>
                    <p><strong>Basking platform:</strong> Flat stone (slate/flagstone) directly under heat lamp — surface 40–45 °C.</p>
                    <p><strong>UVB perch:</strong> Branch/cork tube at manufacturer-specified UVB distance (typically 30–40 cm).</p>
                    <p><strong>Hides:</strong> Minimum two (warm + cool), cork tubes or caves.</p>
                    <p><strong>Humid hide:</strong> Plastic container with damp sphagnum moss, entrance hole.</p>
                    <p><strong>Water:</strong> Shallow ceramic bowl, changed daily.</p>
                    <p><strong>Feeding:</strong> Low-profile dish for greens; insects offered via tongs.</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-heading-md">
                <Lightbulb className="h-5 w-5 text-terracotta-500" />
                Lighting &amp; Heating
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {lightingSpecs.map((spec) => (
                  <div key={spec.component} className="flex items-start gap-3 p-3 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
                    <Lightbulb className="h-5 w-5 text-terracotta-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">{spec.component}</p>
                      <p className="font-display text-label font-medium text-[rgb(var(--foreground))]">{spec.spec}</p>
                      {spec.distance && <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-0.5">Distance: {spec.distance}</p>}
                      {spec.replacement && <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-0.5">Replace: {spec.replacement}</p>}
                      {spec.schedule && <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-0.5">Schedule: {spec.schedule}</p>}
                      {spec.control && <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-0.5">Control: {spec.control}</p>}
                      {spec.note && <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-0.5">{spec.note}</p>}
                    </div>
                  </div>
                ))}
              </div>

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="lighting-details">
                  <AccordionTrigger className="font-sans text-label text-terracotta-500 hover:text-terracotta-600">
                    Technical specifications
                  </AccordionTrigger>
                  <AccordionContent className="prose-custom pt-2 space-y-3">
                    <p><strong>UVB:</strong> T5 HO (High Output) tubes only. Compact/coil UVB is insufficient.</p>
                    <p><strong>Brands:</strong> Arcadia ProT5 12% Desert, ZooMed ReptiSun 10.0 T5 HO.</p>
                    <p><strong>Replacement:</strong> Every 12 months — UVB output degrades invisibly.</p>
                    <p><strong>Heat source:</strong> Halogen flood (par38, 50–75 W) or ceramic + halogen for visible light.</p>
                    <p><strong>Control:</strong> Dimming thermostat for basking lamp; digital timer for photoperiod.</p>
                    <p><strong>Measurement:</strong> IR thermometer for surface temps; digital probe for air temps.</p>
                    <p><strong>Night heat:</strong> Ceramic heat emitter only if ambient drops below 18 °C.</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-heading-md">
                <Droplets className="h-5 w-5 text-terracotta-500" />
                Humidity &amp; Hygiene
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3">
                <div className="p-3 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
                  <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">Day RH</p>
                  <p className="font-display text-heading-sm font-medium text-[rgb(var(--foreground))]">30–40%</p>
                </div>
                <div className="p-3 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
                  <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">Night RH</p>
                  <p className="font-display text-heading-sm font-medium text-[rgb(var(--foreground))]">50–60%</p>
                </div>
                <div className="p-3 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
                  <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">Humid Hide</p>
                  <p className="font-display text-heading-sm font-medium text-[rgb(var(--foreground))]">Always available (sphagnum)</p>
                </div>
                <div className="p-3 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
                  <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">Soaking</p>
                  <p className="font-display text-heading-sm font-medium text-[rgb(var(--foreground))]">1–2× weekly, lukewarm</p>
                </div>
              </div>

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="hygiene">
                  <AccordionTrigger className="font-sans text-label text-terracotta-500 hover:text-terracotta-600">
                    Hygiene schedule
                  </AccordionTrigger>
                  <AccordionContent className="prose-custom pt-2 space-y-2">
                    <p className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-spinifex-500" /> Daily: Remove feces, change water, remove uneaten food</p>
                    <p className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-spinifex-500" /> Weekly: Clean water bowl, wipe glass, check humid hide moisture</p>
                    <p className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-spinifex-500" /> Monthly: Spot-clean substrate, inspect decor, verify temperatures</p>
                    <p className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-spinifex-500" /> Annually: Full substrate replacement, UVB tube swap, enclosure disinfection</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </div>

        <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-heading-md">
              <Leaf className="h-5 w-5 text-terracotta-500" />
              Substrate Selection
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {substrateOptions.map((opt) => (
                <div key={opt.name} className={cn(
                  "flex items-start gap-3 p-4 rounded-tight border transition-colors",
                  opt.recommended
                    ? "bg-spinifex-50 dark:bg-spinifex-950/50 border-spinifex-200 dark:border-spinifex-800"
                    : "bg-terracotta-50 dark:bg-terracotta-950/50 border-terracotta-200 dark:border-terracotta-800"
                )}>
                  <div className="flex-shrink-0 w-9 h-9 rounded-tight flex items-center justify-center">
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
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-heading-md">
              <Shield className="h-5 w-5 text-terracotta-500" />
              Furniture Checklist
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-3">
              {furniture.map((item) => (
                <div key={item.item} className="flex items-start gap-3 p-3 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
                  <div className="flex-shrink-0 w-9 h-9 rounded-tight bg-terracotta-100 dark:bg-terracotta-900/30 flex items-center justify-center">
                    <Shield className="h-4 w-4 text-terracotta-500" />
                  </div>
                  <div>
                    <p className="font-display text-label font-medium text-[rgb(var(--foreground))]">{item.item}</p>
                    <p className="font-sans text-caption text-[rgb(var(--muted-foreground))]">{item.spec}</p>
                    <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] mt-0.5">→ {item.purpose}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-heading-md">
              <AlertTriangle className="h-5 w-5 text-terracotta-500" />
              Do's &amp; Don'ts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="flex items-center gap-2 text-spinifex-600 dark:text-spinifex-400 font-display text-heading-sm mb-5">
                  <CheckCircle className="h-5 w-5" /> Do
                </h4>
                <ul className="space-y-3">
                  {dosAndDonts.do.map((item) => (
                    <li key={item} className="p-3 rounded-tight bg-spinifex-50 dark:bg-spinifex-950/50 border border-spinifex-200 dark:border-spinifex-800 flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-spinifex-500 flex-shrink-0" />
                      <span className="font-sans text-body-sm text-[rgb(var(--foreground))]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-terracotta-600 dark:text-terracotta-400 font-display text-heading-sm mb-5">
                  <XCircle className="h-5 w-5" /> Don't
                </h4>
                <ul className="space-y-3">
                  {dosAndDonts.dont.map((item) => (
                    <li key={item} className="p-3 rounded-tight bg-terracotta-50 dark:bg-terracotta-950/50 border border-terracotta-200 dark:border-terracotta-800 flex items-start gap-2">
                      <XCircle className="h-4 w-4 text-terracotta-500 flex-shrink-0" />
                      <span className="font-sans text-body-sm text-[rgb(var(--foreground))]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-heading-md">
              <Shield className="h-5 w-5 text-terracotta-500" />
              Legal Requirements (Germany)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-body-sm text-[rgb(var(--muted-foreground))]">
              {legalDE.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-terracotta-500 flex-shrink-0">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}