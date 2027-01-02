"use client"

import { getConservationData } from "@/data/conservation"
import { useReveal } from "@/hooks/useReveal"
import { useLanguage } from "@/i18n/language-provider"
import { ThreatSeverityChart } from "./ThreatSeverityChart"

export function ConservationStatus() {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>()
  const { lang, isDe } = useLanguage()
  const { conservationStatus, threats, researchProjects, howToHelp, purchasingChecklist } = getConservationData(lang)

  const iucnCategoriesEn = [
    { code: "LC", label: "Least Concern", active: true },
    { code: "NT", label: "Near Threatened", active: false },
    { code: "VU", label: "Vulnerable", active: false },
    { code: "EN", label: "Endangered", active: false },
    { code: "CR", label: "Critically Endangered", active: false },
    { code: "EW", label: "Extinct in Wild", active: false },
    { code: "EX", label: "Extinct", active: false },
  ]
  const iucnCategoriesDe = [
    { code: "LC", label: "Nicht gefährdet", active: true },
    { code: "NT", label: "Potenziell gefährdet", active: false },
    { code: "VU", label: "Gefährdet", active: false },
    { code: "EN", label: "Stark gefährdet", active: false },
    { code: "CR", label: "Vom Aussterben bedroht", active: false },
    { code: "EW", label: "In der Natur ausgestorben", active: false },
    { code: "EX", label: "Ausgestorben", active: false },
  ]

  const stabilizingFactorsDe = [
    "Weite Verbreitung über Zentralaustralien",
    "Hohe ökologische Anpassungsfähigkeit in verschiedenen Biotopen",
    "Hohe Reproduktionsrate (mehrere Gelege jährlich)",
    "Kein flächiger Lebensraumverlust im Kerngebiet",
    "Vorkommen in zahlreichen Schutzgebieten und Nationalparks",
    "Etablierte Nachzuchten verringern Wildentnahmen",
  ]
  const stabilizingFactorsEn = [
    "Vast distribution across central Australia",
    "High ecological plasticity across multiple biotopes",
    "High reproductive output (multiple clutches annually)",
    "No major habitat loss at range core",
    "Present in numerous protected national parks",
    "Established captive population minimizes wild collection",
  ]

  const iucnCategories = isDe ? iucnCategoriesDe : iucnCategoriesEn
  const stabilizingFactors = isDe ? stabilizingFactorsDe : stabilizingFactorsEn

  const legalItems = [
    { label: isDe ? "IUCN-Kategorie" : "IUCN Category", value: conservationStatus.iucn.category },
    { label: "CITES", value: conservationStatus.cites },
    { label: isDe ? "EU-Wildtierhandel" : "EU Wildlife Trade", value: conservationStatus.eu },
    { label: isDe ? "Deutschland (BArtSchV)" : "Germany (BArtSchV)", value: conservationStatus.german },
  ]

  return (
    <section
      id="conservation"
      ref={sectionRef}
      className={`py-20 sm:py-24 lg:py-28 bg-surface-dark text-[#faf9f5] scroll-mt-16 reveal ${isVisible ? "active" : ""}`}
    >
      <div className="editorial-container">
        <header className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-meta uppercase tracking-[0.14em] text-[#a8a49c] mb-3">
              04 · {isDe ? "Artenschutz" : "Conservation"}
            </p>
            <h2 className="font-serif text-display-md text-[#faf9f5] font-normal">
              {isDe ? "Status & verantwortungsvolle Haltung" : "Status & Responsible Keeping"}
            </h2>
          </div>
          <p className="lg:col-span-5 text-body text-[#b5b0a6] max-w-[46ch]">
            {isDe
              ? "Globaler Schutzstatus, rechtliche Rahmenbedingungen und praktische Ethik für Nachzucht und Anschaffung."
              : "Global protection status, legal frameworks, and practical ethics for captive breeding and acquisition."}
          </p>
        </header>

        {/* IUCN Dark Feature Spread */}
        <div className="bg-surface-dark-elevated border border-white/10 rounded-[24px] p-6 sm:p-10 mb-16">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex items-baseline gap-5">
              <span className="font-serif text-[4.5rem] sm:text-[5.5rem] leading-none tracking-[-0.04em] text-[#5db8a6] font-normal">
                {conservationStatus.iucn.category}
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#a8a49c] mb-1">
                  IUCN Red List
                </p>
                <p className="font-serif text-display-sm text-[#faf9f5] leading-tight">
                  {conservationStatus.iucn.label}
                </p>
                <p className="font-mono text-[11px] text-[#a8a49c] mt-2 tabular">
                  {isDe ? "Bewertet" : "Assessed"} {conservationStatus.iucn.year} ·{" "}
                  {isDe ? "Trend:" : "Trend:"} {conservationStatus.iucn.trend}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-body text-[#c7c2b8] mb-6 max-w-[52ch]">
                {conservationStatus.iucn.criteria}.
              </p>

              {/* Stepped IUCN Scale */}
              <div
                className="grid grid-cols-7 gap-1.5"
                role="img"
                aria-label={isDe
                  ? "IUCN-Rote-Liste-Skala mit LC (Nicht gefährdet) als aktueller Status"
                  : "IUCN Red List scale showing Least Concern (LC) as current status"}
              >
                {iucnCategories.map((cat) => (
                  <div key={cat.code} className="text-center">
                    <div
                      className={`h-2.5 rounded-tight mb-2 ${
                        cat.active ? "bg-[#5db8a6]" : "bg-white/10"
                      }`}
                    />
                    <span
                      className={`font-mono text-[11px] ${
                        cat.active ? "text-[#5db8a6] font-medium" : "text-[#8e8a81]"
                      }`}
                    >
                      {cat.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="font-mono text-meta uppercase tracking-[0.14em] text-[#5db8a6] pb-3 border-b border-[#5db8a6]/35 mb-4">
                {isDe ? "Stabilisierende Faktoren" : "Stabilizing Factors"}
              </h3>
              <ul className="space-y-2.5 text-body-sm text-[#e6e1d7]">
                {stabilizingFactors.map((factor) => (
                  <li key={factor} className="flex items-baseline gap-2.5">
                    <span className="text-[#5db8a6] font-mono text-xs shrink-0" aria-hidden="true">+</span>
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-meta uppercase tracking-[0.14em] text-[#ddaa61] pb-3 border-b border-[#ddaa61]/35 mb-4">
                {isDe ? "Aufkommende Belastungen" : "Emerging Pressures"}
              </h3>
              <dl className="divide-y divide-white/10">
                {threats.map((t) => (
                  <div key={t.threat} className="py-2.5 flex items-baseline justify-between gap-4">
                    <div>
                      <dt className="font-serif text-heading-sm text-[#faf9f5]">{t.threat}</dt>
                      <dd className="text-caption text-[#a8a49c]">{t.detail}</dd>
                    </div>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 rounded-tight border shrink-0 ${
                        t.severity === "Medium" || t.severity === "Mittel"
                          ? "border-[#cc785c]/60 text-[#cc785c] bg-[#cc785c]/10"
                          : t.severity === "Low–Medium" || t.severity === "Gering–Mittel"
                          ? "border-[#ddaa61]/50 text-[#ddaa61] bg-[#ddaa61]/10"
                          : "border-white/15 text-[#b5b0a6]"
                      }`}
                    >
                      {t.severity}
                    </span>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <ThreatSeverityChart />

        {/* Legal + Purchasing */}
        <div className="grid lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-5">
            <h3 className="font-mono text-meta uppercase tracking-[0.14em] text-[#a8a49c] pb-3 border-b border-white/20 mb-0">
              {isDe ? "Schutzstatus" : "Legal Protection"}
            </h3>
            <dl className="divide-y divide-white/10">
              {legalItems.map((item) => (
                <div key={item.label} className="py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#a8a49c]">
                    {item.label}
                  </dt>
                  <dd className="font-serif text-[1.1rem] text-[#faf9f5] mt-1">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-10">
            <h3 className="font-mono text-meta uppercase tracking-[0.14em] text-[#a8a49c] pb-3 border-b border-white/20 mb-4">
              {isDe
                ? "Kauf-Checkliste (nur Nachzuchten)"
                : "Purchasing Checklist (Captive-Bred Only)"}
            </h3>
            <p className="text-body-sm text-[#b5b0a6] mb-5 max-w-[60ch]">
              {isDe
                ? "Bevorzuge Tiere mit nachvollziehbarer Herkunft. Frage auch bei Auffangstationen nach und lass dir Fütterung, Gesundheitsgeschichte und bisherige Haltung erklären."
                : "Choose animals with a documented origin. Consider rescues and ask about diet, medical history and previous housing."}
            </p>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-body-sm text-[#e6e1d7]">
              {purchasingChecklist.map((item) => (
                <li key={item} className="flex items-baseline gap-2.5 border-b border-white/10 pb-2.5">
                  <span className="text-[#5db8a6] font-mono text-xs shrink-0" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Research + How to Help */}
        <div className="pt-14 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <h3 className="font-mono text-meta uppercase tracking-[0.14em] text-[#a8a49c] pb-3 border-b border-white/20 mb-0">
              {isDe ? "Studien zur Bartagame" : "Published research"}
            </h3>
            <div className="divide-y divide-white/10">
              {researchProjects.map((proj) => (
                <article key={proj.title} className="py-5">
                  <h4 className="font-serif text-heading-md text-[#faf9f5]"><a className="underline underline-offset-4" href={proj.url}>{proj.title}</a></h4>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#cc785c] mt-1">
                    {proj.institution}
                  </p>
                  <p className="text-body-sm text-[#b5b0a6] mt-1.5">
                    {isDe ? "Fokus:" : "Focus:"} {proj.focus}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-white/10 lg:pl-10">
            <h3 className="font-mono text-meta uppercase tracking-[0.14em] text-[#a8a49c] pb-3 border-b border-white/20 mb-0">
              {isDe ? "Wie Halter helfen können" : "How Keepers Can Help"}
            </h3>
            <ol className="divide-y divide-white/10">
              {howToHelp.map((action, i) => (
                <li key={action} className="py-4 flex items-baseline gap-5">
                  <span className="font-serif text-[1.4rem] leading-none text-[#cc785c] tabular w-7 shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-body-sm text-[#e6e1d7] leading-relaxed">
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
