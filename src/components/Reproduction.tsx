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
                  ? "Die Entwicklungsdauer hängt von der Temperatur ab. Whiteley und Kollegen verglichen 265 Eier bei 28 und 36 °C, um die Embryonalentwicklung zu untersuchen. Dies sind Versuchsbedingungen, keine Brutempfehlung."
                  : "Development time depends on temperature. Whiteley and colleagues compared 265 eggs at 28 and 36 °C to study embryonic development. These are experimental conditions, not incubation advice."}
              </p>
              <a className="underline" href={sources.sexDevelopment[1]}>{sources.sexDevelopment[0]}</a>
              <p className="mt-3 text-body-sm text-muted-foreground leading-relaxed">
                {isDe
                  ? "Bei dieser Art tragen Weibchen meist die Geschlechtschromosomen ZW und Männchen ZZ. Hohe Bruttemperaturen können dazu führen, dass sich ZZ-Embryonen zu fruchtbaren Weibchen entwickeln (Holleley et al. 2015). Eine Temperaturangabe allein erlaubt daher keine sichere Vorhersage für ein einzelnes Ei."
                  : "Females usually carry ZW chromosomes and males ZZ. High incubation temperatures can cause ZZ embryos to develop as females (Holleley et al. 2015). Temperature alone cannot reliably predict the sex of an individual hatchling."}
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
                { value: isDe ? "variabel" : "variable", label: isDe ? "Inkubationsdauer" : "Incubation period" },
                { value: isDe ? "mehrere" : "several", label: isDe ? "Gelege pro Saison" : "Clutches per season" },
              ].map(({ value, label }, i) => (
                <div key={i} className="border-t border-border pt-4">
                  <span className="text-[1.75rem] font-serif text-accent block tabular-nums leading-tight">{value}</span>
                  <p className="[overflow-wrap:anywhere] text-xs uppercase tracking-[0.1em] text-muted-foreground mt-1">{label}</p>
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
