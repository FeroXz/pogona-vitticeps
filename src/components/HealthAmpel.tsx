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
    deKey: "Atemnot",
    enKey: "Breathing distress",
    high: true,
    deDesc: "Schnelle, flache Atemzüge, Keuchen, offen gehaltenes Maul in Ruhe, Schleim.",
    enDesc: "Rapid, shallow breathing, gaping, mucus.",
  },
  {
    deKey: "Kalziummangel",
    enKey: "Calcium deficiency / MBD",
    high: true,
    deDesc: "Zittern, unsicherer Gang, weicher Kiefer (Rubber jaw), Rückzug.",
    enDesc: "Tremors, unsteady gait, soft jaw (rubber jaw).",
  },
  {
    deKey: "Parasiten",
    enKey: "Parasites / worm load",
    high: false,
    deDesc: "Gewichtsverlust, Veränderungen des Kot, sichtbare Eier im Kot.",
    enDesc: "Weight loss, changes in stool, visible eggs in stool.",
  },
  {
    deKey: "Hautinfektion / Abszess",
    enKey: "Skin infection / abscess",
    high: false,
    deDesc: "Rote, geschwollene Stellen, harte Knoten, eitrige Ausflüsse.",
    enDesc: "Red, swollen areas, hard nodules, discharge.",
  },
  {
    deKey: "Appetitlosigkeit",
    enKey: "Loss of appetite",
    high: false,
    deDesc: "Mehrere Tage kein Fressen, schnelle Gewichtsabnahme.",
    enDesc: "Several days of not eating, rapid weight loss.",
  },
]

export function HealthAmpel() {
  const { isDe, lang } = useLanguage()

  return (
    <section id="health" className="my-12 border-y border-border/60 py-8 bg-surface">
      <div className="max-w-3xl mx-auto">
        <h2 className="folio-kicker text-center mb-6 text-accent">
          {isDe ? "Gesundheits-Check" : "Health check"}
        </h2>
        <p className="text-center text-muted-foreground mb-8 max-w-xl">
          {isDe ? "Prüfe dein Tier täglich auf diese Warnsignale. Bei high-Severity sofort tierärztlichen Rat einholen." : "Check your dragon daily for these warning signs. At high severity contact a vet immediately."}
        </p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {items.map((item, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl border ${item.high ? "border-accent bg-accent/10" : "border-border/40 bg-surface"} transition-colors`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Badge variant={item.high ? "spinifex" : "terracotta"} className="w-2 h-2 rounded-full">
                  {item.high ? "high" : "medium"}
                </Badge>
                <strong className="text-foreground">{lang === "de" ? item.deKey : item.enKey}</strong>
              </div>
              <p className="text-body-sm text-muted-foreground line-clamp-2">{lang === "de" ? item.deDesc : item.enDesc}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 pt-8 border-t border-border/40 text-center">
          <p className="text-body-sm text-muted-foreground">
            {isDe ? "Bei mehreren Warnsignalen oder high-Severity sofort eine reptilienkundige Praxis kontaktieren." : "If multiple warning signs appear or at high severity, contact a reptile vet immediately."}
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
