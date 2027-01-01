import { useLanguage } from "@/i18n/language-provider"

export function Reproduction() {
  const { isDe } = useLanguage()

  return (
    <section id="reproduction" className="my-12 bg-surface-warm/60 rounded-3xl border border-border p-6 sm:p-10">
      <div className="max-w-3xl mx-auto">
        <h2 className="folio-kicker text-center mb-4 text-accent">
          {isDe ? "Fortpflanzung & Nachzucht" : "Reproduction & breeding"}
        </h2>
        <h3 className="font-serif text-heading-lg text-center text-foreground mb-8">
          {isDe ? "Von der Paarung zum Schlupf" : "From pairing to hatchling"}
        </h3>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* incubation temperature */}
          <div className="space-y-5">
            <h4 className="font-serif text-heading-md text-foreground">
              {isDe ? "Bruttemperatur & Geschlecht" : "Incubation temperature & sex"}
            </h4>
            <div className="bg-surface border border-border rounded-xl p-5">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{isDe ? "High (>30–32 °C)" : "High (>30–32 °C)"}</span>
                </div>
                <div className="w-full bg-border/50 rounded-tight overflow-hidden h-3 mt-1">
                  <div className="h-full bg-gradient-to-r from-orange-400 via-orange-600 to-orange-800" style={{ width: "60%" }} />
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-forest shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{isDe ? "Intermediate" : "Intermediate"}</span>
                </div>
                <div className="w-full bg-border/50 rounded-tight overflow-hidden h-3 mt-1">
                  <div className="h-full bg-gradient-to-r from-yellow-400 via-yellow-700 to-amber-900" style={{ width: "40%" }} />
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-surface-warm shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{isDe ? "Low (<28 °C)" : "Low (<28 °C)"}</span>
                </div>
                <div className="w-full bg-border/50 rounded-tight overflow-hidden h-3 mt-1">
                  <div className="h-full bg-gradient-to-r from-blue-400 via-blue-700 to-blue-900" style={{ width: "25%" }} />
                </div>
              </div>
              <p className="mt-3 text-body-sm text-muted-foreground leading-relaxed">
                {isDe
                  ? "Bei dieser Art tragen Weibchen meist die Geschlechtschromosomen ZW und Männchen ZZ. Bei hohen Bruttemperaturen können sich auch ZZ-Embryonen zu fruchtbaren Weibchen entwickeln. Eine Temperaturangabe allein erlaubt daher keine sichere Vorhersage für ein einzelnes Ei."
                  : "Females usually carry ZW chromosomes and males ZZ. At high incubation temperatures some ZZ embryos can develop into fertile females. Temperature alone cannot reliably predict the sex of an individual hatchling."}
              </p>
            </div>
          </div>

          {/* nesting */}
          <div className="space-y-5">
            <h4 className="font-serif text-heading-md text-foreground">
              {isDe ? "Nest & Eiablage" : "Nest & laying"}
            </h4>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "11–30", label: isDe ? "Eier pro Gelege" : "Eggs per clutch" },
                { value: "60 Tage", label: isDe ? "Durchschnittlicher Schlupf" : "Average incubation" },
                { value: "mehrere", label: isDe ? "Gelege pro Saison" : "Clutches per season" },
                { value: "5–10 cm", label: isDe ? "Nesttunnel-Tiefe" : "Nest tunnel depth" },
              ].map(({ value, label }, i) => (
                <div key={i} className="border-t border-border pt-4">
                  <span className="text-[2rem] font-serif text-accent block tabular-nums">{value}</span>
                  <p className="text-xs uppercase tracking-[0.1em] text-muted-foreground mt-0.5">{label}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-body-sm text-muted-foreground leading-relaxed">
              {isDe
                ? "Das Weibchen gräbt einen Tunnel, legt die Eier in einer Kammer ab und verschließt den Zugang wieder mit Erde. Ein Weibchen kann innerhalb einer Saison mehrfach Eier legen."
                : "The female digs a tunnel, lays her eggs in a chamber, and refills the entrance with soil. She can lay several clutches in one season."}
            </p>
          </div>
        </div>

        <p className="mt-8 text-center text-body-sm text-muted-foreground">
          {isDe
            ? "Nachzucht erfordert Erfahrung, Zeit und finanzielle Mittel. Überlege vor der Zucht, wer die Jungtiere aufnimmt, und halte nur Tiere mit bekannter Herkunft."
            : "Breeding requires experience, time and resources. Before breeding, consider who will receive the young animals, and keep only animals with known origin."}
        </p>
      </div>
    </section>
  )
}
