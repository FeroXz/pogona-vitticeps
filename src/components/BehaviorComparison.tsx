import { behaviors, topics, type Behavior } from "@/data/behavior"
import { useLanguage } from "@/i18n/language-provider"

export function findBehavior(title: string): Behavior | null {
  const normalized = title.trim().toLowerCase()
  return behaviors.find(b =>
    b.de[0].trim().toLowerCase() === normalized || b.en[0].trim().toLowerCase() === normalized
  ) ?? null
}

function BehaviorCard({ behavior }: { behavior: Behavior | null }) {
  const { lang } = useLanguage()
  if (!behavior) {
    return (
      <figure className="min-w-0 rounded-xl border border-dashed border-foreground/20 bg-surface p-4 sm:p-5 flex items-center justify-center min-h-[160px]">
        <p className="text-body-sm text-muted-foreground">—</p>
      </figure>
    )
  }
  const [name, observation, meaning] = behavior[lang]
  return (
    <figure className="min-w-0 rounded-xl border bg-surface p-4 sm:p-5">
      <p className="folio-kicker mb-2">{topics[behavior.topic][lang]}</p>
      <h4 className="font-serif text-heading-lg text-foreground [overflow-wrap:anywhere]">{name}</h4>
      <p className="mt-2 text-body-sm leading-relaxed">{observation}</p>
      <p className="mt-2 text-body-xs text-muted-foreground leading-relaxed">{meaning}</p>
    </figure>
  )
}

export function BehaviorComparison({ selectedA, selectedB }: { selectedA?: string; selectedB?: string }) {
  const { isDe: de } = useLanguage()
  const a = selectedA ? findBehavior(selectedA) : null
  const b = selectedB ? findBehavior(selectedB) : null

  const title = de ? "Verhaltensvergleich" : "Behaviour comparison"
  const caveat = de
    ? "Beobachtungen hängen von Haltung, Tageszeit und individueller Persönlichkeit ab. Der Vergleich dient der Einordnung, ersetzt aber keine tierärztliche Beurteilung."
    : "Observations depend on husbandry, time of day and individual personality. The comparison helps interpretation but is no substitute for veterinary assessment."

  return (
    <div className="my-5 border-y border-foreground/15 py-4">
      <p className="folio-kicker mb-4">{title}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5" aria-live="polite">
        <BehaviorCard behavior={a} />
        <BehaviorCard behavior={b} />
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{caveat}</p>
    </div>
  )
}
