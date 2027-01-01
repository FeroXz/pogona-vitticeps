import { useState } from "react"
import { behaviors, responses, routine, topics, type Topic } from "@/data/behavior"
import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"
import { Badge } from "@/components/ui/badge"
import { BehaviorComparison } from "./BehaviorComparison"

const filters = ["all", ...Object.keys(topics)] as ("all" | Topic)[]

export function BehaviorPanel() {
  const { lang, isDe } = useLanguage()
  const [filter, setFilter] = useState<"all" | Topic>("all")
  const [compA, setCompA] = useState<string | undefined>()
  const [compB, setCompB] = useState<string | undefined>()
  const visible = behaviors.filter(item => filter === "all" || item.topic === filter)

  return (
    <div className="space-y-12">
      <section aria-labelledby="behavior-guide">
        <h3 id="behavior-guide" className="font-serif text-display-sm text-foreground">
          {isDe ? "Was macht meine Bartagame gerade?" : "What is my dragon doing?"}
        </h3>
        <p className="text-body mt-3 max-w-[70ch] leading-relaxed">
          {isDe
            ? "Ein offenes Maul am Sonnenplatz hat oft eine andere Bedeutung als ein offenes Maul beim Fauchen. Beobachte, was unmittelbar davor passiert ist, wo das Tier sitzt und wie es sich danach verhält."
            : "An open mouth under a basking lamp often means something different from an open mouth accompanied by hissing. Look at what happened just before, where the animal is and what it does next."}
        </p>
        <div role="group" aria-label={isDe ? "Verhalten nach Thema filtern" : "Filter behaviour by topic"}
          className="flex flex-wrap gap-2 mt-6">
          {filters.map(key => (
            <button type="button" key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}
              className="rounded-full border border-foreground/30 py-2.5 px-4 text-body-sm hover:border-foreground aria-pressed:bg-foreground aria-pressed:text-background focus-visible:outline-accent transition-all">
              {key === "all" ? (isDe ? "Alle" : "All") : topics[key][lang]}
            </button>
          ))}
        </div>
        <p role="status" className="folio-kicker mt-6 pb-3 border-b border-foreground/20">
          {isDe ? `${visible.length} von ${behaviors.length} Verhaltensweisen` : `${visible.length} of ${behaviors.length} behaviours`}
        </p>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          {visible.map(item => {
            const [title, observation, meaning] = item[lang]
            const [label, href] = sources[item.source]
            return (
              <article key={item.de[0]} className="min-w-0 py-6 border-b border-border/80 pl-4 border-l-2 border-l-transparent hover:border-l-accent transition-colors">
                <p className="folio-kicker mb-2 flex items-center gap-1.5">
                  <Badge variant="default">{topics[item.topic][lang]}</Badge>
                </p>
                <h4 className="font-serif text-heading-lg text-foreground [overflow-wrap:anywhere]">{title}</h4>
                <p className="mt-2 text-body leading-relaxed">{observation}</p>
                <p className="text-body-sm text-muted-foreground mt-2 leading-relaxed">{meaning}</p>
                <a className="inline-block mt-3 text-body-sm underline underline-offset-4" href={href}>
                  {isDe ? "Quelle" : "Source"} · {label}
                </a>
              </article>
            )
          })}
        </div>

        {/* Behavior comparison */}
        <div className="mt-8 border-t border-border pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
            <h3 className="folio-kicker mb-0">{isDe ? "Zwei Verhaltensweisen vergleichen" : "Compare two behaviours"}</h3>
          </div>
          <div className="flex gap-4 flex-wrap">
            <select value={compA ?? ""} onChange={e => setCompA(e.target.value || undefined)}
              className="min-w-[200px] rounded-lg border border-foreground/25 bg-surface px-2 py-2 text-base sm:text-body-sm">
              <option value="" disabled>{isDe ? "Verhalten A wählen" : "Choose behaviour A"}</option>
              {behaviors.map(b => <option key={b.de[0]} value={b.de[0]}>{b[lang][0]}</option>)}
            </select>
            <select value={compB ?? ""} onChange={e => setCompB(e.target.value || undefined)}
              className="min-w-[200px] rounded-lg border border-foreground/25 bg-surface px-2 py-2 text-base sm:text-body-sm">
              <option value="" disabled>{isDe ? "Verhalten B wählen" : "Choose behaviour B"}</option>
              {behaviors.map(b => <option key={b.de[0]} value={b.de[0]}>{b[lang][0]}</option>)}
            </select>
          </div>
          {(compA || compB) && <BehaviorComparison selectedA={compA} selectedB={compB} />}
        </div>
      </section>

      <div className="grid lg:grid-cols-12 gap-12">
        <section className="lg:col-span-7">
          <h3 className="folio-kicker pb-3 border-b border-foreground/20">
            {isDe ? "Ein möglicher Tagesablauf" : "A typical day"}
          </h3>
          <p className="text-body-sm mt-4 mb-2">
            {isDe ? "Licht, Jahreszeit und Temperatur verschieben die aktiven Phasen. Vergleiche mehrere Tage im selben Terrarium." : "Light, season and temperature shift activity periods. Compare several days in the same enclosure."}
          </p>
          <div className="relative space-y-6 border-l-2 border-accent pl-6">
            {routine[lang].map(([phase, description], i) => {
              const last = i === routine[lang].length - 1
              return (
                <div key={phase} className="relative grid sm:grid-cols-[1fr_2fr] gap-1 sm:gap-5 py-4 items-baseline">
                  <div className="absolute -left-[16px] top-4 w-3 h-3 rounded-full border-2 border-accent bg-surface-warm" />
                  <div className="absolute -left-[14px] top-5 w-1 h-1 bg-accent" />
                  {!last && <div className="absolute -left-[15px] top-5 bottom-[30px] w-[1px] bg-accent/30" />}
                  <span className="font-serif text-heading-sm text-foreground">{phase}</span>
                  <span className="text-body-sm text-muted-foreground leading-relaxed">{description}</span>
                </div>
              )
            })}
          </div>
          <a className="text-body-sm underline underline-offset-4 mt-6 block" href={sources.activity[1]}>{sources.activity[0]}</a>
        </section>
        <section className="lg:col-span-5 lg:border-l lg:border-border lg:pl-10">
          <h3 className="folio-kicker pb-3 border-b border-foreground/20">
            {isDe ? "Wann muss ich reagieren?" : "When should I act?"}
          </h3>
          {responses[lang].map(([title, description], index) => (
            <div key={title} className={`my-5 rounded-xl p-5 border ${index === 2 ? "border-accent bg-accent/10" : "border-border/40 bg-surface"}`}>
              <h4 className={`font-serif text-heading-lg ${index === 2 ? "text-accent" : "text-foreground"}`}>{title}</h4>
              <p className="text-body-sm leading-relaxed mt-2">{description}</p>
            </div>
          ))}
          <div className="flex flex-wrap gap-3 text-body-sm mt-4 pt-4 border-t border-border/40">
            {[sources.vet, sources.emergency].map(([label, url]) => (
              <a key={url} className="underline underline-offset-4" href={url}>{label}</a>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
