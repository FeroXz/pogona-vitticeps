import { useLanguage } from "@/i18n/language-provider"
import { Badge } from "@/components/ui/badge"

type HealthItem = {
  deKey: string
  enKey: string
  high: boolean
  deDesc: string
  enDesc: string
}

const items: HealthItem[] = [
  {
    deKey: "Atemwegsinfektion",
    enKey: "Respiratory infection",
    high: true,
    deDesc: "Maulatmung, Bläschen an den Nasenlöchern, pfeifende Geräusche.",
    enDesc: "Open-mouth breathing, bubbles at the nares, wheezing.",
  },
  {
    deKey: "Stoffwechselknochenerkrankung (MBD)",
    enKey: "Metabolic bone disease (MBD)",
    high: true,
    deDesc: "Weicher Kiefer, Zittern, unsichere Bewegungen.",
    enDesc: "Soft jaw, tremors, unsteady movement.",
  },
  {
    deKey: "Verstopfung (Impaktion)",
    enKey: "Impaction",
    high: false,
    deDesc: "Kein Kotabsatz, gespannter Bauch, Futterverweigerung.",
    enDesc: "No feces, distended abdomen, anorexia.",
  },
  {
    deKey: "Adenovirus (Atadenovirus)",
    enKey: "Adenovirus (Atadenovirus)",
    high: true,
    deDesc: "Sterngucken, Krämpfe, plötzliche Todesfälle.",
    enDesc: "Stargazing, seizures, sudden death.",
  },
  {
    deKey: "Parasiten",
    enKey: "Parasites",
    high: false,
    deDesc: "Gewichtsverlust, übelriechender Kot, Appetitlosigkeit.",
    enDesc: "Weight loss, foul-smelling stool, anorexia.",
  },
  {
    deKey: "Häutungsprobleme (Dysecdysis)",
    enKey: "Dysecdysis (stuck shed)",
    high: false,
    deDesc: "Haftende Hautreste, abgeschnürte Zehen oder Schwanzspitze.",
    enDesc: "Retained shed, constricted digits or tail tip.",
  },
  {
    deKey: "Schuppenfäule (Scale rot)",
    enKey: "Scale rot",
    high: false,
    deDesc: "Schwarze, weiche Hautstellen, unangenehmer Geruch.",
    enDesc: "Black, soft skin patches, foul odor.",
  },
  {
    deKey: "Gelbliche Pilzkrankheit (Yellow fungus disease)",
    enKey: "Yellow fungus disease",
    high: true,
    deDesc: "Gelblich-braune Beläge, tiefe Läsionen.",
    enDesc: "Yellow-brown plaques, deep sores.",
  },
]

export function HealthAmpel() {
  const { isDe, lang } = useLanguage()
  const highCount = items.filter((item) => item.high).length
  const mediumCount = items.length - highCount

  return (
    <section id="health" className="my-12 border-y border-border/60 py-8 bg-surface">
      <div className="editorial-container">
        <h2 className="folio-kicker text-center mb-6 text-accent">
          {isDe ? "Gesundheits-Check" : "Health check"}
        </h2>
        <p className="text-center text-muted-foreground mb-6 max-w-xl mx-auto">
          {isDe ? "Prüfe dein Tier täglich auf diese Warnsignale. Bei hoher Dringlichkeit sofort tierärztlichen Rat einholen." : "Check your dragon daily for these warning signs. At high severity contact a vet immediately."}
        </p>
        <div className="max-w-md mx-auto mb-8">
          <div className="flex h-3 w-full rounded-full overflow-hidden border border-border/60" role="img" aria-label={isDe ? `${highCount} Warnzeichen mit hoher und ${mediumCount} mit mittlerer Dringlichkeit` : `${highCount} high-severity and ${mediumCount} medium-severity warning signs`}>
            <div className="bg-accent h-full" style={{ width: `${(highCount / items.length) * 100}%` }} />
            <div className="bg-ochre/80 h-full" style={{ width: `${(mediumCount / items.length) * 100}%` }} />
          </div>
          <div className="flex justify-between mt-2 font-mono text-[11px] text-muted-foreground tabular">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              {highCount} {isDe ? "hoch" : "high"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-ochre/80" aria-hidden="true" />
              {mediumCount} {isDe ? "mittel" : "medium"}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <div
              key={i}
              className={`min-w-0 p-4 rounded-xl border ${item.high ? "border-accent bg-accent/10" : "border-border/40 bg-surface"} transition-colors`}
            >
              <div className="flex flex-col items-start gap-2 mb-2">
                <Badge variant={item.high ? "terracotta" : "ochre"}>
                  {isDe ? (item.high ? "hoch" : "mittel") : (item.high ? "high" : "medium")}
                </Badge>
                <strong className="text-foreground [overflow-wrap:anywhere] hyphens-auto">{lang === "de" ? item.deKey : item.enKey}</strong>
              </div>
              <p className="text-body-sm text-muted-foreground">{lang === "de" ? item.deDesc : item.enDesc}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 pt-8 border-t border-border/40 text-center">
          <p className="text-body-sm text-muted-foreground">
            {isDe ? "Bei mehreren Warnsignalen oder hoher Dringlichkeit sofort eine reptilienkundige Praxis kontaktieren." : "If multiple warning signs appear or at high severity, contact a reptile vet immediately."}
          </p>
          <a
            href="https://vcahospitals.com/know-your-pet/bearded-dragons-diseases"
            className="mt-3 inline-block text-body-sm underline underline-offset-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            {isDe ? "VCA · Krankheitszeichen" : "VCA · Disease signs"}
          </a>
        </div>
      </div>
    </section>
  )
}
