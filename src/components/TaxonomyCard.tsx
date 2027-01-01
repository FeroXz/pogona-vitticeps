"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Globe, Thermometer } from "lucide-react"
import { taxonomy, quickFacts, temperatureZones } from "@/data/taxonomy"
import { cn } from "@/lib/utils"

export function TaxonomyCard() {
  return (
    <section id="taxonomy" className="py-20 scroll-mt-24">
      <div className="container-wide">
        <div className="grid lg:grid-cols-[1fr_320px] gap-10">
          <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-tight bg-terracotta-100 dark:bg-terracotta-900/30 flex items-center justify-center">
                  <span className="text-terracotta-500 dark:text-terracotta-400 text-2xl font-display">◈</span>
                </span>
                <span>Taxonomy &amp; Systematics</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {taxonomy.map((item, index) => (
                  <div
                    key={item.rank}
                    className={cn(
                      "flex items-center justify-between py-3 px-4 rounded-tight bg-[rgb(var(--muted))]/50 border border-border/50 transition-colors",
                      "hover:bg-[rgb(var(--muted))] hover:border-border",
                      index === taxonomy.length - 1 && "bg-terracotta-50 dark:bg-terracotta-950/50 border-terracotta-200 dark:border-terracotta-800"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-sans text-label-sm text-[rgb(var(--muted-foreground))] w-24 uppercase tracking-wide">{item.rank}</span>
                      <Separator orientation="vertical" className="h-6 bg-border" />
                      <span className="font-display text-body font-medium text-[rgb(var(--foreground))]">
                        {index === taxonomy.length - 1 ? (
                          <i className="species-name">{item.value}</i>
                        ) : (
                          item.value
                        )}
                      </span>
                    </div>
                    <Badge
                      variant={index === taxonomy.length - 1 ? "terracotta" : "default"}
                      className="text-caption-sm px-2 py-0.5"
                    >
                      {index === taxonomy.length - 1 ? "Species" : "Rank"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-tight bg-spinifex-100 dark:bg-spinifex-900/30 flex items-center justify-center">
                    <Globe className="h-5 w-5 text-spinifex-500 dark:text-spinifex-400" />
                  </span>
                  <span>Quick Facts</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {quickFacts.map((fact) => (
                  <div key={fact.label} className="flex items-start gap-3 p-3 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
                    <div className="flex-shrink-0 w-9 h-9 rounded-tight bg-spinifex-100 dark:bg-spinifex-900/30 flex items-center justify-center">
                      <Globe className="h-4 w-4 text-spinifex-500 dark:text-spinifex-400" />
                    </div>
                    <div>
                      <p className="font-sans text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">{fact.label}</p>
                      <p className="font-display text-label font-medium text-[rgb(var(--foreground))]">{fact.value}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-[rgb(var(--card))]/50 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-tight bg-ochre-100 dark:bg-ochre-900/30 flex items-center justify-center">
                    <Thermometer className="h-5 w-5 text-ochre-500 dark:text-ochre-400" />
                  </span>
                  <span>Temperature Zones</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {temperatureZones.map((zone) => (
                  <div key={zone.zone} className="p-3 rounded-tight bg-[rgb(var(--muted))]/30 border border-border/50">
                    <div className="flex items-baseline justify-between gap-4 mb-1">
                      <span className="font-display text-label font-medium text-[rgb(var(--foreground))]">{zone.zone}</span>
                      <span className="font-mono text-data font-medium text-terracotta-500 dark:text-terracotta-400">{zone.temp}</span>
                    </div>
                    <p className="font-sans text-caption text-[rgb(var(--muted-foreground))]">{zone.note}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}