"use client"

import { useEffect, useRef, useState } from "react"
import { Separator } from "@/components/ui/separator"
import {
  Globe, Shield, TrendingUp, AlertTriangle, Users,
  Award, BookOpen, CheckCircle, Target, Search,
  LifeBuoy
} from "lucide-react"
import { conservationStatus, threats, researchProjects, howToHelp, purchasingChecklist } from "@/data/conservation"

export function ConservationStatus() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const [riskProgress, setRiskProgress] = useState(0)

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    e.currentTarget.style.setProperty('--mouse-x', `${x}%`)
    e.currentTarget.style.setProperty('--mouse-y', `${y}%`)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          setTimeout(() => setRiskProgress(15), 500)
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="conservation" ref={sectionRef} className="py-24 scroll-mt-24 reveal" style={{ transitionDelay: isVisible ? "0ms" : "200ms" }}>
      <div className="container-wide">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16 reveal reveal-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="font-sans text-label-sm text-[rgb(var(--foreground))]">
              <span className="shiny-text">Conservation</span>
            </span>
          </div>
          <h2 className="txt-display-md font-display font-medium tracking-tight text-[rgb(var(--foreground))] mb-4 shiny-text">
            Conservation &amp; Responsible Keeping
          </h2>
          <p className="txt-body-lg text-[rgb(var(--muted-foreground))] max-w-prose mx-auto">
            Status, legal framework, and how keepers contribute to species preservation.
          </p>
        </div>

        {/* Main IUCN Card - Spotlight Card */}
        <div className="spotlight-card p-8 mb-12 stagger-children reveal reveal-left" style={{ transitionDelay: "200ms" }} onMouseMove={handleMouseMove}>
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/20">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-terracotta-500/30 to-ochre-500/30 flex items-center justify-center shadow-[0_0_30px_-5px_rgba(var(--accent),0.3)]">
              <Globe className="h-7 w-7 text-terracotta-500" />
            </div>
            <div>
              <h3 className="txt-heading-xl font-display font-medium text-[rgb(var(--foreground))] shiny-text">IUCN Red List Assessment</h3>
              <p className="text-caption text-[rgb(var(--muted-foreground))] mt-1">Global conservation status evaluation</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-8">
            <div className="flex-1 relative z-10">
              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-gradient-to-r from-terracotta-500 to-ochre-500 text-white mb-4">
                <span className="font-display text-label font-medium">{conservationStatus.iucn.category}</span>
                <span className="font-medium">{conservationStatus.iucn.label}</span>
              </div>
              <div className="space-y-2 text-body-sm text-[rgb(var(--muted-foreground))]">
                <p>Last assessed: <span className="font-display font-medium text-[rgb(var(--foreground))] shiny-text">{conservationStatus.iucn.year}</span></p>
                <p>Population trend: <span className="font-display font-medium text-spinifex-500 shiny-text">{conservationStatus.iucn.trend}</span></p>
                <p>{conservationStatus.iucn.criteria}</p>
              </div>
            </div>

            <div className="w-full md:w-56 relative z-10">
              <div className="h-3 bg-[rgb(var(--muted))] rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-terracotta-500 to-ochre-500 rounded-full transition-all duration-1500 ease-out"
                  style={{ width: `${riskProgress}%` }}
                />
                {/* Risk indicator */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2 border-terracotta-500 shadow-lg"
                  style={{ left: `${riskProgress}%`, transform: "translate(-50%, -50%)" }}
                />
              </div>
              <div className="flex justify-between mt-2 text-caption text-[rgb(var(--muted-foreground))]">
                <span>LC</span>
                <span>NT</span>
                <span>VU</span>
                <span>EN</span>
                <span>CR</span>
                <span>EX</span>
              </div>
              <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] text-center mt-1 shiny-text">Risk level — 15%</p>
            </div>
          </div>

          <Separator className="my-8 border-white/20" />

          <div className="grid md:grid-cols-2 gap-6 stagger-children">
            <div className="liquid-glass-card p-6 card-hover group hover:border-terracotta-500/30 transition-all duration-300 relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-spinifex-500/25 to-emerald-500/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <TrendingUp className="h-5 w-5 text-spinifex-500" />
                </div>
                <h5 className="font-display text-label font-medium text-spinifex-700 dark:text-spinifex-300 shiny-text">Stabilizing Factors</h5>
              </div>
              <ul className="space-y-3 stagger-children">
                <li className="relative group p-3 rounded-lg liquid-glass-card hover:border-spinifex-500/30 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-spinifex-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-center gap-3 z-10">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-spinifex-500/25 to-emerald-500/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <CheckCircle className="h-4 w-4 text-spinifex-500" />
                    </div>
                    <span className="font-sans text-body-sm text-[rgb(var(--foreground))] shiny-text">Vast distribution across central Australia</span>
                  </div>
                </li>
                <li className="relative group p-3 rounded-lg liquid-glass-card hover:border-spinifex-500/30 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-spinifex-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-center gap-3 z-10">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-spinifex-500/25 to-emerald-500/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <CheckCircle className="h-4 w-4 text-spinifex-500" />
                    </div>
                    <span className="font-sans text-body-sm text-[rgb(var(--foreground))] shiny-text">High ecological plasticity (multiple biotopes)</span>
                  </div>
                </li>
                <li className="relative group p-3 rounded-lg liquid-glass-card hover:border-spinifex-500/30 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-spinifex-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-center gap-3 z-10">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-spinifex-500/25 to-emerald-500/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <CheckCircle className="h-4 w-4 text-spinifex-500" />
                    </div>
                    <span className="font-sans text-body-sm text-[rgb(var(--foreground))] shiny-text">High reproductive output (multiple clutches/year)</span>
                  </div>
                </li>
                <li className="relative group p-3 rounded-lg liquid-glass-card hover:border-spinifex-500/30 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-spinifex-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-center gap-3 z-10">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-spinifex-500/25 to-emerald-500/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <CheckCircle className="h-4 w-4 text-spinifex-500" />
                    </div>
                    <span className="font-sans text-body-sm text-[rgb(var(--foreground))] shiny-text">No major habitat loss at range core</span>
                  </div>
                </li>
                <li className="relative group p-3 rounded-lg liquid-glass-card hover:border-spinifex-500/30 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-spinifex-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-center gap-3 z-10">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-spinifex-500/25 to-emerald-500/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <CheckCircle className="h-4 w-4 text-spinifex-500" />
                    </div>
                    <span className="font-sans text-body-sm text-[rgb(var(--foreground))] shiny-text">Present in numerous protected areas</span>
                  </div>
                </li>
                <li className="relative group p-3 rounded-lg liquid-glass-card hover:border-spinifex-500/30 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-spinifex-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-center gap-3 z-10">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-spinifex-500/25 to-emerald-500/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <CheckCircle className="h-4 w-4 text-spinifex-500" />
                    </div>
                    <span className="font-sans text-body-sm text-[rgb(var(--foreground))] shiny-text">Captive population reduces wild collection pressure</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="liquid-glass-card p-6 card-hover group hover:border-terracotta-500/30 transition-all duration-300 relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-ochre-500/25 to-amber-500/25 flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-ochre-500" />
                </div>
                <h5 className="font-display text-label font-medium text-ochre-700 dark:text-ochre-300 shiny-text">Emerging Pressures</h5>
              </div>
              <ul className="space-y-3 stagger-children">
                {threats.map((t, index) => (
                  <li key={t.threat} className="relative group p-3 rounded-lg liquid-glass-card hover:border-ochre-500/30 transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
                    <div className="absolute inset-0 bg-gradient-to-r from-ochre-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative flex items-center gap-3 z-10">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-ochre-500/25 to-amber-500/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <AlertTriangle className="h-4 w-4 text-ochre-500" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-data-sm text-ochre-500 shiny-text">{t.severity}</span>
                          <span className="font-display text-label font-medium text-[rgb(var(--foreground))]">{t.threat}</span>
                        </div>
                        <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-0.5">{t.detail}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Legal Protection & Sidebar Cards */}
        <div className="grid lg:grid-cols-[1fr_320px] gap-8 mb-12 stagger-children">
          <div className="liquid-glass-card p-6 card-hover reveal reveal-left" onMouseMove={handleMouseMove}>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500/30 to-ochre-500/30 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(var(--accent),0.3)]">
                <Shield className="h-5 w-5 text-terracotta-500" />
              </div>
              <div>
                <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">Legal Protection</h3>
                <p className="text-caption text-[rgb(var(--muted-foreground))]">International and national frameworks</p>
              </div>
            </div>

            <div className="space-y-3 stagger-children">
              {[
                { label: "IUCN", value: conservationStatus.iucn.category, icon: BookOpen },
                { label: "CITES", value: conservationStatus.cites, icon: Award },
                { label: "EU", value: conservationStatus.eu, icon: Shield },
                { label: "Germany (BArtSchV)", value: conservationStatus.german, icon: Shield },
              ].map((item, index) => (
                <div key={item.label} className="relative group p-4 rounded-xl liquid-glass-card hover:border-terracotta-500/30 transition-all duration-300" style={{ transitionDelay: `${index * 50}ms` }}>
                  <div className="absolute inset-0 bg-gradient-to-r from-terracotta-500/5 to-ochre-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-center gap-4 z-10">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <item.icon className="h-5 w-5 text-terracotta-500" />
                    </div>
                    <div className="flex-1">
                      <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">{item.label}</p>
                      <p className="font-display text-label font-medium text-[rgb(var(--foreground))] group-hover:text-terracotta-500 transition-colors shiny-text">{item.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {/* Captive Breeding - Spotlight Card */}
            <div className="spotlight-card p-6 card-hover reveal reveal-right" onMouseMove={handleMouseMove}>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-spinifex-500/30 to-emerald-500/30 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(100,140,100,0.4)]">
                  <Users className="h-5 w-5 text-spinifex-500" />
                </div>
                <div>
                  <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">Captive Breeding &amp; Trade</h3>
                  <p className="text-caption text-[rgb(var(--muted-foreground))]">Responsible sourcing and purchasing</p>
                </div>
              </div>

              <div className="prose-custom mb-6 stagger-children">
                <p>
                  <i className="species-name shiny-text">Pogona vitticeps</i> is among the most widely kept reptiles globally.
                  The pet trade is supplied almost entirely by captive breeding — wild collection is negligible
                  and illegal in Australia.
                </p>
              </div>

              <div className="liquid-glass-card p-6 stagger-children">
                <h5 className="font-display text-label font-medium text-spinifex-700 dark:text-spinifex-300 mb-4 flex items-center gap-2 shiny-text">
                  <Target className="h-5 w-5 text-spinifex-500" />
                  Purchasing Checklist
                </h5>
                <ul className="space-y-3 stagger-children">
                  {purchasingChecklist.map((item, i) => (
                    <li key={item} className="relative group p-3 rounded-lg liquid-glass-card hover:border-spinifex-500/30 transition-all duration-300" style={{ transitionDelay: `${i * 50}ms` }}>
                      <div className="absolute inset-0 bg-gradient-to-r from-spinifex-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative flex items-center gap-3 z-10">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-spinifex-500/25 to-emerald-500/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <CheckCircle className="h-4 w-4 text-spinifex-500" />
                        </div>
                        <span className="font-sans text-body-sm text-[rgb(var(--foreground))] group-hover:text-spinifex-600 transition-colors shiny-text">{item}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Research Projects - Tilted Card */}
            <div className="perspective-1000">
              <div className="tilted-card reveal reveal-right" onMouseMove={handleMouseMove}>
                <div className="tilted-card-glare" />
                <div className="tilted-card-inner liquid-glass-card">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ochre-500/30 to-amber-500/30 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(var(--ochre),0.3)]">
                      <Search className="h-5 w-5 text-ochre-500" />
                    </div>
                    <div>
                      <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">Active Research Projects</h3>
                      <p className="text-caption text-[rgb(var(--muted-foreground))]">Current scientific investigations</p>
                    </div>
                  </div>

                  <div className="space-y-4 stagger-children">
                    {researchProjects.map((proj, i) => (
                      <div key={proj.title} className="relative group p-4 rounded-xl liquid-glass-card hover:border-ochre-500/30 transition-all duration-300" style={{ transitionDelay: `${i * 50}ms` }}>
                        <div className="absolute inset-0 bg-gradient-to-r from-ochre-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative flex items-start gap-4 z-10">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-ochre-500/20 to-amber-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Search className="h-5 w-5 text-ochre-500" />
                          </div>
                          <div className="flex-1">
                            <p className="font-display text-label font-medium text-[rgb(var(--foreground))] group-hover:text-ochre-500 transition-colors shiny-text">{proj.title}</p>
                            <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-0.5">{proj.institution}</p>
                            <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] mt-1">Focus: {proj.focus}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* How to Help - Liquid Glass Card */}
            <div className="liquid-glass-card p-6 card-hover reveal reveal-right" onMouseMove={handleMouseMove}>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500/30 to-ochre-500/30 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(var(--accent),0.3)]">
                  <LifeBuoy className="h-5 w-5 text-terracotta-500" />
                </div>
                <div>
                  <h3 className="txt-heading-lg font-display font-medium text-[rgb(var(--foreground))] shiny-text">How Keepers Can Help</h3>
                  <p className="text-caption text-[rgb(var(--muted-foreground))]">Actionable conservation contributions</p>
                </div>
              </div>

              <ol className="space-y-3 stagger-children">
                {howToHelp.map((action, i) => (
                  <li key={action} className="relative group p-4 rounded-xl liquid-glass-card hover:border-terracotta-500/30 transition-all duration-300" style={{ transitionDelay: `${i * 50}ms` }}>
                    <div className="absolute inset-0 bg-gradient-to-r from-terracotta-500/5 to-ochre-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative flex items-start gap-4 z-10">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-terracotta-500/25 to-ochre-500/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="font-display text-label font-medium text-terracotta-500">{i + 1}</span>
                      </div>
                      <p className="font-sans text-body-sm text-[rgb(var(--foreground))] mt-0.5 group-hover:text-terracotta-500 transition-colors shiny-text">{action}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}