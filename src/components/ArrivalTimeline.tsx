import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"

export function ArrivalTimeline() {
  const { isDe } = useLanguage()

  const steps = isDe
    ? [
        {
          when: "Vor dem Einzug",
          title: "Technik einlaufen lassen & messen",
          text: "Terrarium mehrere Tage im vollen Tag-Nacht-Zyklus betreiben. Sonnenplatz-Oberfläche (IR-Thermometer), kühle Zone (Fühler) und UVB-Abstand prüfen. Reptilienkundige Praxis heraussuchen.",
        },
        {
          when: "Tag 1",
          title: "Ruhig umsetzen",
          text: "Transportbox sichern, Tier vorsichtig von unten mit beiden Händen stützen und ruhig ins vorbereitete Quarantäne- oder Zielterrarium setzen. Frisches Wasser und Verstecke bereitstellen.",
        },
        {
          when: "Woche 1",
          title: "Eingewöhnung ohne unnötigen Stress",
          text: "Pflegeabläufe vorhersehbar halten und auf unnötiges Hochnehmen verzichten. Aus der Entfernung beobachten, ob das Tier selbstständig Sonnenplatz, Schatten und Futter erreicht.",
        },
        {
          when: "Quarantäne",
          title: "Getrennte Hygiene & Tierarzt-Check",
          text: "Neuzugänge getrennt vom Bestand versorgen (eigene Schalen, Pinzette, Bürste). Das Merck Veterinary Manual nennt 3–6 Monate als grobe Orientierung – Dauer und Tests mit der Praxis abstimmen.",
        },
      ]
    : [
        {
          when: "Before arrival",
          title: "Test equipment & measure",
          text: "Run the enclosure for several full day-night cycles. Check basking surface (IR gun), cool-side air (probe) and UVB distance. Identify a reptile vet and emergency clinic.",
        },
        {
          when: "Day 1",
          title: "Calm transfer",
          text: "Keep the carrier secure, support the dragon from below with both hands, and place it gently into the prepared quarantine or main enclosure with fresh water and hides.",
        },
        {
          when: "Week 1",
          title: "Settle in quietly",
          text: "Keep care predictable and avoid unnecessary handling. Watch from a distance to confirm the dragon reaches heat, shade and food independently.",
        },
        {
          when: "Quarantine",
          title: "Separate hygiene & vet check",
          text: "Care for newcomers separately (own bowls, tongs, brushes). The Merck Veterinary Manual gives 3–6 months as general guidance – agree duration and testing with your vet.",
        },
      ]

  return (
    <div>
      <p className="folio-kicker mb-2">{isDe ? "Eingewöhnung & Quarantäne" : "Settling in & quarantine"}</p>
      <h3 className="font-serif text-display-sm text-foreground font-normal mb-6">
        {isDe ? "Zeitstrahl für den Einzug" : "Arrival timeline"}
      </h3>
      <ol className="relative border-l-2 border-accent/60 pl-6 space-y-6">
        {steps.map((s) => (
          <li key={s.when} className="relative">
            <span
              className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full border-2 border-accent bg-background"
              aria-hidden="true"
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent">{s.when}</p>
            <h4 className="font-serif text-heading-md text-foreground mt-0.5">{s.title}</h4>
            <p className="text-body-sm text-muted-foreground mt-1 leading-relaxed max-w-[60ch]">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-caption text-muted-foreground">
        {isDe ? "Quelle: " : "Source: "}
        <a className="underline underline-offset-4" href={sources.quarantine[1]} target="_blank" rel="noopener noreferrer">
          {sources.quarantine[0]}
        </a>
        {" · "}
        <a className="underline underline-offset-4" href={sources.rspca[1]} target="_blank" rel="noopener noreferrer">
          {sources.rspca[0]}
        </a>
      </p>
    </div>
  )
}
