"use client"

import { useEffect, useState } from "react"
import { Separator } from "@/components/ui/separator"
import {
  Globe, Shield, TrendingUp, AlertTriangle, Users,
  Award, BookOpen, CheckCircle, Target, Search,
  LifeBuoy
} from "lucide-react"
import { conservationStatus, threats, researchProjects, howToHelp, purchasingChecklist } from "@/data/conservation"
import { useReveal } from "@/hooks/useReveal"

const stabilizingFactors = [
  "Vast distribution across central Australia",
  "High ecological plasticity (multiple biotopes)",
  "High reproductive output (multiple clutches/year)",
  "No major habitat loss at range core",
  "Present in numerous protected areas",
  "Captive population reduces wild collection pressure",
] as const

export function ConservationStatus() {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>()
  const [riskProgress, setRiskProgress] = useState(0)

  useEffect(() => {
    if (!isVisible) return
    const timer = window.setTimeout(() => setRiskProgress(15), 250)
    return () => window.clearTimeout(timer)
  }, [isVisible])

  return (
    <section
      id="conservation"
      ref={sectionRef}
      className={`py-20 sm:py-24 scroll-mt-20 reveal ${isVisible ? "active" : ""}`}
    >
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-5">
            <span className="font-sans text-label-sm font-medium gradient-text">Conservation</span>
          </div>
          <h2 className="txt-display-md font-display font-semibold tracking-tight text-foreground mb-4">
            Conservation &amp; Responsible Keeping
          </h2>
          <p className="txt-body-lg text-muted-foreground max-w-prose mx-auto">
            Status, legal framework, and how keepers contribute to species preservation.
          </p>
        </div>

        <div className="card-elevated p-5 sm:p-8 mb-8">
          <div className="flex items-center gap-3.5 mb-6 pb-5 border-b border-border/60">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-spinifex-500/15 to-emerald-500/15 flex items-center justify-center shrink-0">
              <Globe className="h-6 w-6 text-spinifex-600 dark:text-spinifex-400" aria-hidden="true" />
            </div>
            <div>
              <h3 className="txt-heading-xl font-display font-semibold text-foreground">
                IUCN Red List Assessment
              </h3>
              <p className="text-caption text-muted-foreground">
                Global conservation status evaluation
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-gradient-to-r from-spinifex-600 to-spinifex-700 text-white mb-4 shadow-sm">
                <span className="font-mono text-label font-bold">{conservationStatus.iucn.category}</span>
                <span className="font-display font-medium">{conservationStatus.iucn.label}</span>
              </div>
              <div className="space-y-1.5 text-body-sm text-muted-foreground">
                <p>
                  Last assessed:{" "}
                  <span className="font-display font-semibold text-foreground">
                    {conservationStatus.iucn.year}
                  </span>
                </p>
                <p>
                  Population trend:{" "}
                  <span className="font-display font-semibold text-spinifex-600 dark:text-spinifex-400">
                    {conservationStatus.iucn.trend}
                  </span>
                </p>
                <p>{conservationStatus.iucn.criteria}</p>
              </div>
            </div>

            <div className="w-full md:w-72 shrink-0">
              <div className="h-3 bg-muted rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-spinifex-500 via-ochre-500 to-terracotta-500 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${riskProgress}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-caption-sm font-mono text-muted-foreground">
                <span className="font-semibold text-spinifex-600 dark:text-spinifex-400">LC</span>
                <span>NT</span>
                <span>VU</span>
                <span>EN</span>
                <span>CR</span>
                <span>EX</span>
              </div>
              <p className="font-sans text-caption text-muted-foreground text-center mt-1.5">
                Extinction risk: Low (Least Concern)
              </p>
            </div>
          </div>

          <Separator className="my-8" />

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <TrendingUp className="h-5 w-5 text-spinifex-600 dark:text-spinifex-400" aria-hidden="true" />
                <h4 className="font-display text-heading-sm font-semibold text-foreground">
                  Stabilizing Factors
                </h4>
              </div>
              <ul className="space-y-2">
                {stabilizingFactors.map((factor) => (
                  <li
                    key={factor}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-muted/35 border border-border/50 text-body-sm text-foreground"
                  >
                    <CheckCircle className="h-4 w-4 text-spinifex-600 dark:text-spinifex-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <AlertTriangle className="h-5 w-5 text-ochre-600 dark:text-ochre-400" aria-hidden="true" />
                <h4 className="font-display text-heading-sm font-semibold text-foreground">
                  Emerging Pressures
                </h4>
              </div>
              <ul className="space-y-2">
                {threats.map((t) => (
                  <li
                    key={t.threat}
                    className="flex items-start gap-3 p-3 rounded-xl bg-muted/35 border border-border/50"
                  >
                    <span className="font-mono text-caption-sm font-semibold px-2 py-0.5 rounded bg-ochre-500/15 text-ochre-800 dark:text-ochre-300 shrink-0 mt-0.5">
                      {t.severity}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-label font-semibold text-foreground">{t.threat}</p>
                      <p className="font-sans text-caption text-muted-foreground">{t.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8 items-start">
          <div className="card-surface p-5 sm:p-7 card-hover">
            <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center shrink-0">
                <Shield className="h-5 w-5 text-terracotta-500" aria-hidden="true" />
              </div>
              <div>
                <h3 className="txt-heading-lg font-display font-semibold text-foreground">
                  Legal Protection
                </h3>
                <p className="text-caption text-muted-foreground">
                  International and national frameworks
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { label: "IUCN", value: conservationStatus.iucn.category, icon: BookOpen },
                { label: "CITES", value: conservationStatus.cites, icon: Award },
                { label: "EU Wildlife Trade", value: conservationStatus.eu, icon: Shield },
                { label: "Germany (BArtSchV)", value: conservationStatus.german, icon: Shield },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-muted/35 border border-border/50"
                >
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-terracotta-500/12 to-ochre-500/12 flex items-center justify-center shrink-0">
                    <item.icon className="h-4 w-4 text-terracotta-500" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-sans text-caption-sm text-muted-foreground uppercase tracking-wide">
                      {item.label}
                    </p>
                    <p className="font-display text-label font-semibold text-foreground">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface p-5 sm:p-7 card-hover">
            <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-spinifex-500/15 to-emerald-500/15 flex items-center justify-center shrink-0">
                <Users className="h-5 w-5 text-spinifex-600 dark:text-spinifex-400" aria-hidden="true" />
              </div>
              <div>
                <h3 className="txt-heading-lg font-display font-semibold text-foreground">
                  Captive Breeding &amp; Purchasing
                </h3>
                <p className="text-caption text-muted-foreground">
                  Responsible sourcing checklist
                </p>
              </div>
            </div>

            <p className="text-body-sm text-muted-foreground mb-5">
              <i className="species-name gradient-text font-medium">Pogona vitticeps</i> is among the most widely kept reptiles globally.
              The pet trade is supplied almost entirely by captive breeding — wild collection is illegal in Australia.
            </p>

            <h4 className="font-display text-label font-semibold text-spinifex-700 dark:text-spinifex-400 mb-3 flex items-center gap-2">
              <Target className="h-4 w-4" aria-hidden="true" />
              <span>Purchasing Checklist</span>
            </h4>
            <ul className="space-y-2">
              {purchasingChecklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl bg-muted/35 border border-border/50 text-body-sm text-foreground"
                >
                  <CheckCircle className="h-4 w-4 text-spinifex-600 dark:text-spinifex-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <div className="card-surface p-5 sm:p-7 card-hover">
            <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-ochre-500/15 to-amber-500/15 flex items-center justify-center shrink-0">
                <Search className="h-5 w-5 text-ochre-600 dark:text-ochre-400" aria-hidden="true" />
              </div>
              <div>
                <h3 className="txt-heading-lg font-display font-semibold text-foreground">
                  Active Research Projects
                </h3>
                <p className="text-caption text-muted-foreground">Current scientific investigations</p>
              </div>
            </div>

            <div className="space-y-3">
              {researchProjects.map((proj) => (
                <div
                  key={proj.title}
                  className="p-4 rounded-xl bg-muted/35 border border-border/50 hover:border-ochre-500/35 transition-colors"
                >
                  <p className="font-display text-label font-semibold text-foreground">{proj.title}</p>
                  <p className="font-sans text-caption text-terracotta-600 dark:text-terracotta-400 mt-0.5">
                    {proj.institution}
                  </p>
                  <p className="font-sans text-caption text-muted-foreground mt-1">
                    Focus: {proj.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface p-5 sm:p-7 card-hover">
            <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-border/60">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center shrink-0">
                <LifeBuoy className="h-5 w-5 text-terracotta-500" aria-hidden="true" />
              </div>
              <div>
                <h3 className="txt-heading-lg font-display font-semibold text-foreground">
                  How Keepers Can Help
                </h3>
                <p className="text-caption text-muted-foreground">Actionable conservation contributions</p>
              </div>
            </div>

            <ol className="space-y-2.5">
              {howToHelp.map((action, i) => (
                <li
                  key={action}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-muted/35 border border-border/50"
                >
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-terracotta-500/15 to-ochre-500/15 flex items-center justify-center font-display text-label-sm font-semibold text-terracotta-600 dark:text-terracotta-400">
                    {i + 1}
                  </span>
                  <p className="font-sans text-body-sm text-foreground mt-0.5">{action}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
