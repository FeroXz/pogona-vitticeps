import { useState } from "react"
import { behaviors, responses, routine, topics, type Topic } from "@/data/behavior"
import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"

const filters = ["all", ...Object.keys(topics)] as ("all" | Topic)[]

export function BehaviorPanel() {
  const { lang, isDe } = useLanguage()
  const [filter, setFilter] = useState<"all" | Topic>("all")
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
              className="rounded-full border border-foreground/30 py-2.5 px-4 text-body-sm hover:border-foreground aria-pressed:bg-foreground aria-pressed:text-background focus-visible:outline-accent">
              {key === "all" ? (isDe ? "Alle" : "All") : topics[key][lang]}
            </button>
          ))}
        </div>
        <p role="status" className="folio-kicker mt-6 pb-3 border-b border-foreground/20">
          {isDe ? `${visible.length} von ${behaviors.length} Verhaltensweisen` : `${visible.length} of ${behaviors.length} behaviours`}
        </p>
        <div className="grid md:grid-cols-2 gap-x-12">
          {visible.map(item => {
            const [title, observation, meaning] = item[lang]
            const [label, href] = sources[item.source]
            return (
              <article key={item.de[0]} className="min-w-0 py-6 border-b border-border/80">
                <p className="folio-kicker mb-2">{topics[item.topic][lang]}</p>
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
      </section>
      <div className="grid lg:grid-cols-12 gap-12">
        <section className="lg:col-span-7">
          <h3 className="folio-kicker pb-3 border-b border-foreground/20">
            {isDe ? "Ein möglicher Tagesablauf" : "A typical day"}
          </h3>
          <p className="text-body-sm mt-4 mb-2">
            {isDe ? "Licht, Jahreszeit und Temperatur verschieben die aktiven Phasen. Vergleiche mehrere Tage im selben Terrarium." : "Light, season and temperature shift activity periods. Compare several days in the same enclosure."}
          </p>
          <ol className="divide-y divide-border/80">
            {routine[lang].map(([phase, description]) => (
              <li key={phase} className="grid sm:grid-cols-[1fr_2fr] gap-1 sm:gap-5 py-4 items-baseline">
                <span className="font-serif text-heading-sm text-foreground">{phase}</span>
                <span className="text-body-sm text-muted-foreground leading-relaxed">{description}</span>
              </li>
            ))}
          </ol>
          <a className="text-body-sm underline underline-offset-4" href={sources.activity[1]}>{sources.activity[0]}</a>
        </section>
        <section className="lg:col-span-5 lg:border-l lg:border-border lg:pl-10">
          <h3 className="folio-kicker pb-3 border-b border-foreground/20">
            {isDe ? "Wann muss ich reagieren?" : "When should I act?"}
          </h3>
          {responses[lang].map(([title, description], index) => (
            <div key={title} className="my-5">
              <h4 className={index === 2 ? "font-serif text-heading-lg text-accent" : "font-serif text-heading-lg"}>{title}</h4>
              <p className="text-body-sm leading-relaxed mt-2">{description}</p>
            </div>
          ))}
          <div className="flex flex-wrap gap-3 text-body-sm">
            {[sources.vet, sources.emergency].map(([label, url]) => (
              <a key={url} className="underline underline-offset-4" href={url}>{label}</a>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
