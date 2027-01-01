"use client"

import { Badge } from "@/components/ui/badge"
import { conservationStatus, threats, researchProjects, howToHelp, purchasingChecklist } from "@/data/conservation"
import { useReveal } from "@/hooks/useReveal"

const iucnCategories = [
  { code: "LC", label: "Least Concern", active: true },
  { code: "NT", label: "Near Threatened", active: false },
  { code: "VU", label: "Vulnerable", active: false },
  { code: "EN", label: "Endangered", active: false },
  { code: "CR", label: "Critically Endangered", active: false },
  { code: "EW", label: "Extinct in Wild", active: false },
  { code: "EX", label: "Extinct", active: false },
] as const

const stabilizingFactors = [
  "Vast distribution across central Australia",
  "High ecological plasticity across multiple biotopes",
  "High reproductive output (multiple clutches annually)",
  "No major habitat loss at range core",
  "Present in numerous protected national parks",
  "Established captive population minimizes wild collection",
] as const

export function ConservationStatus() {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>()

  return (
    <section
      id="conservation"
      ref={sectionRef}
      className={`editorial-section scroll-mt-16 reveal ${isVisible ? "active" : ""}`}
    >
      <div className="editorial-container">
        <header className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <p className="folio-kicker mb-3">04 · Conservation</p>
            <h2 className="font-serif text-display-md text-foreground font-normal">
              Status &amp; Responsible Keeping
            </h2>
          </div>
          <p className="lg:col-span-5 text-body text-muted-foreground max-w-[46ch]">
            Global protection status, legal frameworks, and practical ethics for
            captive breeding and acquisition.
          </p>
        </header>

        {/* IUCN Feature Spread */}
        <div className="editorial-panel p-6 sm:p-10 mb-14">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex items-baseline gap-5">
              <span className="font-serif text-[4.5rem] sm:text-[5.5rem] leading-none tracking-[-0.04em] text-forest font-normal">
                {conservationStatus.iucn.category}
              </span>
              <div>
                <p className="folio-kicker mb-1">IUCN Red List</p>
                <p className="font-serif text-display-sm text-foreground leading-tight">
                  {conservationStatus.iucn.label}
                </p>
                <p className="font-mono text-[11px] text-muted-foreground mt-2 tabular">
                  Assessed {conservationStatus.iucn.year} · Trend: {conservationStatus.iucn.trend}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-body text-muted-foreground mb-6 max-w-[52ch]">
                {conservationStatus.iucn.criteria}.
              </p>

              {/* Stepped IUCN Scale */}
              <div
                className="grid grid-cols-7 gap-1.5"
                role="img"
                aria-label="IUCN Red List scale showing Least Concern (LC) as current status"
              >
                {iucnCategories.map((cat) => (
                  <div key={cat.code} className="text-center">
                    <div
                      className={`h-2.5 rounded-tight mb-2 ${
                        cat.active ? "bg-forest" : "bg-surface-warm border border-border"
                      }`}
                    />
                    <span
                      className={`font-mono text-[11px] ${
                        cat.active ? "text-forest font-medium" : "text-muted-foreground"
                      }`}
                    >
                      {cat.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-border grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="folio-kicker pb-3 border-b border-forest/35 text-forest mb-4">
                Stabilizing Factors
              </h3>
              <ul className="space-y-2.5 text-body-sm text-foreground/90">
                {stabilizingFactors.map((factor) => (
                  <li key={factor} className="flex items-baseline gap-2.5">
                    <span className="text-forest font-mono text-xs shrink-0" aria-hidden="true">+</span>
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="folio-kicker pb-3 border-b border-ochre/35 text-ochre mb-4">
                Emerging Pressures
              </h3>
              <dl className="divide-y divide-border/70">
                {threats.map((t) => (
                  <div key={t.threat} className="py-2.5 flex items-baseline justify-between gap-4">
                    <div>
                      <dt className="font-serif text-heading-sm text-foreground">{t.threat}</dt>
                      <dd className="text-caption text-muted-foreground">{t.detail}</dd>
                    </div>
                    <Badge
                      variant={t.severity === "Medium" ? "ochre" : "default"}
                      className="shrink-0"
                    >
                      {t.severity}
                    </Badge>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Legal + Purchasing */}
        <div className="grid lg:grid-cols-12 gap-12 pb-14 border-b border-border">
          <div className="lg:col-span-5">
            <h3 className="folio-kicker pb-3 border-b border-foreground/20 mb-0">
              Legal Protection
            </h3>
            <dl className="divide-y divide-border/80">
              {[
                { label: "IUCN Category", value: conservationStatus.iucn.category },
                { label: "CITES", value: conservationStatus.cites },
                { label: "EU Wildlife Trade", value: conservationStatus.eu },
                { label: "Germany (BArtSchV)", value: conservationStatus.german },
              ].map((item) => (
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
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-border lg:pl-10">
            <h3 className="folio-kicker pb-3 border-b border-foreground/20 mb-4">
              Purchasing Checklist (Captive-Bred Only)
            </h3>
            <p className="text-body-sm text-muted-foreground mb-5 max-w-[60ch]">
              The international pet trade is supplied almost exclusively by captive breeding;
              wild collection is prohibited in Australia.
            </p>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-body-sm text-foreground/90">
              {purchasingChecklist.map((item) => (
                <li key={item} className="flex items-baseline gap-2.5 border-b border-border/60 pb-2.5">
                  <span className="text-forest font-mono text-xs shrink-0" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Research + How to Help */}
        <div className="pt-14 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <h3 className="folio-kicker pb-3 border-b border-foreground/20 mb-0">
              Active Research Projects
            </h3>
            <div className="divide-y divide-border/80">
              {researchProjects.map((proj) => (
                <article key={proj.title} className="py-5">
                  <h4 className="font-serif text-heading-md text-foreground">{proj.title}</h4>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent mt-1">
                    {proj.institution}
                  </p>
                  <p className="text-body-sm text-muted-foreground mt-1.5">
                    Focus: {proj.focus}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-border lg:pl-10">
            <h3 className="folio-kicker pb-3 border-b border-foreground/20 mb-0">
              How Keepers Can Help
            </h3>
            <ol className="divide-y divide-border/80">
              {howToHelp.map((action, i) => (
                <li key={action} className="py-4 flex items-baseline gap-5">
                  <span className="font-serif text-[1.4rem] leading-none text-accent tabular w-7 shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-body-sm text-foreground/90 leading-relaxed">
                    {action}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
