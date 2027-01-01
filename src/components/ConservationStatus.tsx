"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Globe, Shield, TrendingUp, AlertTriangle, Leaf, Users,
  Award, BookOpen, CheckCircle
} from "lucide-react"
import { conservationStatus, threats, researchProjects, howToHelp, purchasingChecklist } from "@/data/conservation"

export function ConservationStatus() {
  return (
    <section id="conservation" className="py-20 scroll-mt-24">
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="txt-display-md font-display font-medium tracking-tight text-[rgb(var(--foreground))] mb-4">
            Conservation &amp; Responsible Keeping
          </h2>
          <p className="txt-body-lg text-[rgb(var(--muted-foreground))]">
            Status, legal framework, and how keepers contribute to species preservation.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-8 mb-12">
          <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-heading-md">
                <Globe className="h-5 w-5 text-terracotta-500" />
                IUCN Red List Assessment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <Badge variant="terracotta" className="text-label px-4 py-2 text-[rgb(var(--foreground))]">
                    {conservationStatus.iucn.category} — {conservationStatus.iucn.label}
                  </Badge>
                  <p className="font-sans text-body-sm text-[rgb(var(--muted-foreground))] mt-3">
                    Last assessed: {conservationStatus.iucn.year} · Population trend: {conservationStatus.iucn.trend}
                  </p>
                  <p className="font-sans text-body-sm text-[rgb(var(--muted-foreground))] mt-2">
                    {conservationStatus.iucn.criteria}
                  </p>
                </div>
                <div className="w-full md:w-48">
                  <div className="h-2 bg-[rgb(var(--muted))] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-terracotta-500 rounded-full transition-all duration-1000"
                      style={{ width: "15%" }}
                    />
                  </div>
                  <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] text-right mt-1">Risk level</p>
                </div>
              </div>

              <Separator />

              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-5 rounded-card bg-spinifex-50 dark:bg-spinifex-950/50 border border-spinifex-200 dark:border-spinifex-800">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="h-5 w-5 text-spinifex-500" />
                    <h5 className="font-display text-label font-medium text-spinifex-700 dark:text-spinifex-300">Stabilizing Factors</h5>
                  </div>
                  <ul className="space-y-2 text-body-sm text-[rgb(var(--muted-foreground))]">
                    <li className="flex items-center gap-2">• Vast distribution across central Australia</li>
                    <li className="flex items-center gap-2">• High ecological plasticity (multiple biotopes)</li>
                    <li className="flex items-center gap-2">• High reproductive output (multiple clutches/year)</li>
                    <li className="flex items-center gap-2">• No major habitat loss at range core</li>
                    <li className="flex items-center gap-2">• Present in numerous protected areas</li>
                    <li className="flex items-center gap-2">• Captive population reduces wild collection pressure</li>
                  </ul>
                </div>

                <div className="p-5 rounded-card bg-ochre-50 dark:bg-ochre-950/50 border border-ochre-200 dark:border-ochre-800">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="h-5 w-5 text-ochre-500" />
                    <h5 className="font-display text-label font-medium text-ochre-700 dark:text-ochre-300">Emerging Pressures</h5>
                  </div>
                  <ul className="space-y-2 text-body-sm text-[rgb(var(--muted-foreground))]">
                    {threats.map((t) => (
                      <li key={t.threat} className="flex items-center gap-2">
                        <span className="font-mono text-data-sm text-ochre-500">{t.severity}</span>
                        <span>{t.threat}</span>
                        <span className="text-[rgb(var(--muted-foreground))]">— {t.detail}</span>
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
                Legal Protection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {[
                  { label: "IUCN", value: conservationStatus.iucn.category, icon: BookOpen },
                  { label: "CITES", value: conservationStatus.cites, icon: Award },
                  { label: "EU", value: conservationStatus.eu, icon: Shield },
                  { label: "Germany (BArtSchV)", value: conservationStatus.german, icon: Shield },
                ].map((item) => (
                  <div key={item.label} className="p-3 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
                    <div className="flex items-center gap-2 mb-1">
                      <item.icon className="h-4 w-4 text-terracotta-500" />
                      <span className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">{item.label}</span>
                    </div>
                    <p className="font-display text-label font-medium text-[rgb(var(--foreground))]">{item.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-heading-md">
                <Users className="h-5 w-5 text-terracotta-500" />
                Captive Breeding &amp; Trade
              </CardTitle>
            </CardHeader>
            <CardContent className="prose-custom">
              <p>
                <i className="species-name">Pogona vitticeps</i> is among the most widely kept reptiles globally.
                The pet trade is supplied almost entirely by captive breeding — wild collection is negligible
                and illegal in Australia.
              </p>
              <div className="p-4 rounded-card bg-spinifex-50 dark:bg-spinifex-950/50 border border-spinifex-200 dark:border-spinifex-800 mt-6">
                <h5 className="font-display text-label font-medium text-spinifex-700 dark:text-spinifex-300 mb-3">Purchasing Checklist</h5>
                <ul className="space-y-1.5 text-body-sm">
                  {purchasingChecklist.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-spinifex-500" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-heading-md">
                <Leaf className="h-5 w-5 text-terracotta-500" />
                Active Research Projects
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {researchProjects.map((proj, i) => (
                <div key={proj.title} className="flex items-start gap-3 p-4 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-terracotta-100 dark:bg-terracotta-900/30 flex items-center justify-center font-display text-label font-medium text-terracotta-500">{i + 1}</span>
                  <div>
                    <p className="font-display text-label font-medium text-[rgb(var(--foreground))]">{proj.title}</p>
                    <p className="font-sans text-caption text-[rgb(var(--muted-foreground))] mt-0.5">{proj.institution}</p>
                    <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] mt-0.5">Focus: {proj.focus}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-heading-md">
                <Award className="h-5 w-5 text-terracotta-500" />
                How Keepers Can Help
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3">
                {howToHelp.map((action, i) => (
                  <li key={action} className="flex items-start gap-3 p-3 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-terracotta-100 dark:bg-terracotta-900/30 flex items-center justify-center font-display text-label font-medium text-terracotta-500">{i + 1}</span>
                    <p className="font-sans text-body-sm text-[rgb(var(--foreground))] mt-0.5">{action}</p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}