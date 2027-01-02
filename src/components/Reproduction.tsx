import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"

export function Reproduction() {
  const { isDe } = useLanguage()

  return (
    <section id="reproduction" className="editorial-container my-12"><div className="bg-surface-warm/60 rounded-3xl border border-border p-6 sm:p-10">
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
                  ? "Die Inkubation erfolgt bei 28–31 °C über 55–75 Tage. Temperaturen unterhalb 28 °C verlängern die Entwicklung und werden nicht empfohlen."
                  : "Incubation takes place at 28–31 °C for 55–75 days. Temperatures below 28 °C prolong development and are not recommended."}
              </p>
              <div
                className="relative w-full h-6 bg-border/50 rounded-tight overflow-hidden"
                role="img"
                aria-label={isDe ? "Bruttemperaturskala: 28 bis 31 °C normaler Brutbereich, ab 32 °C Geschlechtsumkehr bei ZZ möglich" : "Incubation temperature scale: 28 to 31 °C normal range, 32 °C and above ZZ sex reversal possible"}
              >
                <div className="absolute inset-y-0 left-0 w-1/2 bg-forest/70" />
                <div className="absolute inset-y-0 right-0 w-1/3 bg-accent" />
              </div>
              <div className="relative h-4 text-[11px] text-muted-foreground font-mono mt-1 tabular">
                <span className="absolute left-0">28 °C</span>
                <span className="absolute left-1/2 -translate-x-1/2">31 °C</span>
                <span className="absolute left-2/3 -translate-x-1/2 text-accent">≥32 °C</span>
                <span className="absolute right-0">34 °C</span>
              </div>
              <p className="mt-2 text-caption text-muted-foreground">
                {isDe ? "Grün: Brutbereich · Rot: Geschlechtsumkehr bei ZZ möglich" : "Green: incubation range · Red: ZZ sex reversal possible"}
              </p>
              <p className="mt-3 text-body-sm text-muted-foreground leading-relaxed">
                {isDe
                  ? "Bei dieser Art tragen Weibchen meist die Geschlechtschromosomen ZW und Männchen ZZ. Hohe Bruttemperaturen (≥32 °C) können dazu führen, dass sich ZZ-Embryonen zu fruchtbaren Weibchen entwickeln (Holleley et al. 2015). Eine Temperaturangabe allein erlaubt daher keine sichere Vorhersage für ein einzelnes Ei."
                  : "Females usually carry ZW chromosomes and males ZZ. High incubation temperatures (≥32 °C) can cause ZZ embryos to develop as females (Holleley et al. 2015). Temperature alone cannot reliably predict the sex of an individual hatchling."}
              </p>
            </div>
          </div>

          {/* nesting */}
          <div className="space-y-5">
            <h4 className="font-serif text-heading-md text-foreground">
              {isDe ? "Nest & Eiablage" : "Nest & laying"}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { value: "11–30", label: isDe ? "Eier pro Gelege" : "Eggs per clutch" },
                { value: isDe ? "55–75 Tage" : "55–75 days", label: isDe ? "Inkubationsdauer" : "Incubation period" },
                { value: isDe ? "mehrere" : "several", label: isDe ? "Gelege pro Saison" : "Clutches per season" },
              ].map(({ value, label }, i) => (
                <div key={i} className="border-t border-border pt-4">
                  <span className="text-[1.75rem] font-serif text-accent block tabular-nums leading-tight">{value}</span>
                  <p className="text-xs uppercase tracking-[0.1em] text-muted-foreground mt-1">{label}</p>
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
        <p className="mt-3 text-center text-caption text-muted-foreground flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a className="underline underline-offset-4 text-foreground/80" href={sources.genetics[1]} target="_blank" rel="noopener noreferrer">
            {sources.genetics[0]}
          </a>
          <a className="underline underline-offset-4 text-foreground/80" href={sources.sexDevelopment[1]} target="_blank" rel="noopener noreferrer">
            {sources.sexDevelopment[0]}
          </a>
          <a className="underline underline-offset-4 text-foreground/80" href={sources.incubationCognition[1]} target="_blank" rel="noopener noreferrer">
            {sources.incubationCognition[0]}
          </a>
        </p>
      </div>
    </div></section>
  )
}
