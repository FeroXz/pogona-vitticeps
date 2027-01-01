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
          {/* incubation temperature & sex determination */}
          <div className="space-y-5">
            <h4 className="font-serif text-heading-md text-foreground">
              {isDe ? "Bruttemperatur & Geschlecht" : "Incubation temperature & sex"}
            </h4>
            <div className="bg-surface border border-border rounded-xl p-5">
              <p className="text-body-sm text-muted-foreground mb-4">
                {isDe
                  ? "Die Inkubation erfolgt bei 28–31 °C über 55–75 Tage. Ab etwa 32 °C kann sich bei ZZ-Embryonen eine Geschlechtsumkehr zu fruchtbaren Weibchen vollziehen (Holleley et al. 2015). Temperaturen unterhalb 28 °C verlängern die Entwicklung und werden nicht empfohlen."
                  : "Incubation takes place at 28–31 °C for 55–75 days. From ~32 °C, ZZ embryos can undergo sex reversal to develop as fertile females (Holleley et al. 2015). Temperatures below 28 °C prolong development and are not recommended."}
              </p>
              <div className="relative w-full h-6 bg-border/50 rounded-tight overflow-hidden">
                <div
                  className="absolute inset-0 bg-gradient-to-r from-blue-400 via-blue-600 to-blue-900"
                  style={{ width: "100%" }}
                  aria-hidden="true"
                />
                <div
                  className="absolute top-0 right-0 h-full w-[12%] bg-gradient-to-r from-accent/20 to-accent/50 border-l border-accent/50"
                  aria-hidden="true"
                />
              </div>
              <div className="flex justify-between text-[11px] text-muted-foreground font-mono mt-1">
                <span>{isDe ? "28 °C" : "28 °C"}</span>
                <span>{isDe ? "31 °C" : "31 °C"}</span>
                <span className="text-accent">{isDe ? "≥32 °C" : "≥32 °C"}</span>
              </div>
              <p className="mt-3 text-body-sm text-muted-foreground leading-relaxed">
                {isDe
                  ? "Bei dieser Art tragen Weibchen meist die Geschlechtschromosomen ZW und Männchen ZZ. Hohe Bruttemperaturen (≥32 °C) können dazu führen, dass sich ZZ-Embryonen zu fruchtbaren Weibchen entwickeln. Eine Temperaturangabe allein erlaubt daher keine sichere Vorhersage für ein einzelnes Ei."
                  : "Females usually carry ZW chromosomes and males ZZ. High incubation temperatures (≥32 °C) can cause ZZ embryos to develop as females. Temperature alone cannot reliably predict the sex of an individual hatchling."}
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
                { value: "55–75 Tage", label: isDe ? "Inkubationsdauer" : "Incubation period" },
                { value: "mehrere", label: isDe ? "Gelege pro Saison" : "Clutches per season" },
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
