import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"

const months = [
  { de: "Jan", en: "Jan", au: "warm", capt: "rest" },
  { de: "Feb", en: "Feb", au: "warm", capt: "rest" },
  { de: "Mär", en: "Mar", au: "trans", capt: "trans" },
  { de: "Apr", en: "Apr", au: "trans", capt: "active" },
  { de: "Mai", en: "May", au: "cool", capt: "active" },
  { de: "Jun", en: "Jun", au: "cool", capt: "active" },
  { de: "Jul", en: "Jul", au: "cool", capt: "active" },
  { de: "Aug", en: "Aug", au: "cool", capt: "active" },
  { de: "Sep", en: "Sep", au: "breed", capt: "active" },
  { de: "Okt", en: "Oct", au: "breed", capt: "trans" },
  { de: "Nov", en: "Nov", au: "breed", capt: "rest" },
  { de: "Dez", en: "Dec", au: "breed", capt: "rest" },
] as const

const cellColor: Record<string, string> = {
  warm: "bg-accent/80",
  breed: "bg-ochre",
  active: "bg-accent/80",
  trans: "bg-ochre/55",
  cool: "bg-forest/55",
  rest: "bg-forest/55",
}

export function BrumationGuide() {
  const { isDe } = useLanguage()

  const phases = isDe
    ? [
        {
          step: "01",
          title: "Vorbereitung & Tierarzt-Check",
          text: "Nur gesunde, gut ernährte Tiere in die Winterruhe lassen. Vorab Gewicht notieren und nach Rücksprache mit einer reptilienkundigen Praxis eine Kotprobe auf Parasiten prüfen lassen.",
        },
        {
          step: "02",
          title: "Schrittweise Absenkung",
          text: "Beleuchtungsdauer und Temperaturen langsam über mehrere Tage bis Wochen reduzieren (z. B. Richtung Winterplan 10 h Licht). Fütterung einstellen, damit keine unverdaute Nahrung im Darm verbleibt.",
        },
        {
          step: "03",
          title: "Während der Ruhe",
          text: "Frisches Trinkwasser erreichbar halten und das Tier möglichst wenig stören. Gewicht und Zustand regelmäßig, aber ruhig kontrollieren. Ein deutlicher Gewichtsverlust oder Schwäche ist kein normales Zeichen.",
        },
        {
          step: "04",
          title: "Aufwachen & Übergang",
          text: "Wenn das Tier selbstständig aktiver wird, Lichtdauer und Wärme schrittweise erhöhen. Erst wenn der Sonnenplatz wieder genutzt wird, langsam mit frischem Blattgrün und kleinen Portionen starten.",
        },
      ]
    : [
        {
          step: "01",
          title: "Preparation & vet check",
          text: "Only healthy, well-conditioned dragons should brumate. Record baseline weight and arrange a faecal parasite check with a reptile vet beforehand.",
        },
        {
          step: "02",
          title: "Gradual reduction",
          text: "Lower photoperiod and temperatures gradually over days to weeks (towards the 10 h winter schedule). Stop feeding so undigested food does not remain in the gut.",
        },
        {
          step: "03",
          title: "During brumation",
          text: "Keep fresh water accessible and disturb the dragon as little as possible. Monitor weight and appearance calmly. Marked weight loss or weakness is not normal.",
        },
        {
          step: "04",
          title: "Waking & transition",
          text: "As activity increases voluntarily, gradually restore lighting duration and heat. Resume feeding slowly with leafy greens and small portions once basking returns.",
        },
      ]

  return (
    <section id="brumation" className="editorial-section scroll-mt-16">
      <div className="editorial-container">
        <header className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="folio-kicker mb-3">{isDe ? "Jahreslauf & Ruhephase" : "Annual cycle & rest"}</p>
            <h2 className="font-serif text-display-md text-foreground font-normal">
              {isDe ? "Winterruhe (Brumation) & Jahreskalender" : "Brumation & Seasonal Calendar"}
            </h2>
          </div>
          <p className="lg:col-span-5 text-body text-muted-foreground max-w-[46ch]">
            {isDe
              ? "Der Verlauf ist individuell und hängt von Licht, Temperatur und Gesundheitszustand ab. Unerwartete Trägheit sollte vor jeder Absenkung tierärztlich abgeklärt werden."
              : "Patterns differ between individuals and depend on light, temperature and health. Have unexpected lethargy checked by a vet before lowering heat or light."}
          </p>
        </header>

        {/* 12-month seasonal comparison graphic */}
        <figure className="border border-border rounded-2xl bg-surface p-5 sm:p-7 mb-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
            <h3 className="font-serif text-heading-md text-foreground">
              {isDe ? "Jahreszeiten im Vergleich (schematisch)" : "Seasonal phases compared (schematic)"}
            </h3>
            <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-tight bg-accent/80" />{isDe ? "Aktiv / warm" : "Active / warm"}</span>
              <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-tight bg-ochre" />{isDe ? "Paarung (Sep–Dez) / Übergang" : "Breeding (Sep–Dec) / transition"}</span>
              <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-tight bg-forest/55" />{isDe ? "Kühl / Ruhephase" : "Cool / brumation"}</span>
            </div>
          </div>

          <div className="space-y-3 overflow-x-auto pb-1">
            <div className="min-w-[540px] space-y-3">
              <div className="grid grid-cols-[150px_repeat(12,1fr)] gap-1.5 items-center font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                <span />
                {months.map((m) => (
                  <span key={m.en} className="text-center">{isDe ? m.de : m.en}</span>
                ))}
              </div>
              <div className="grid grid-cols-[150px_repeat(12,1fr)] gap-1.5 items-center">
                <span className="text-body-sm text-foreground pr-2">{isDe ? "Australien (Freiland)" : "Australia (wild)"}</span>
                {months.map((m) => (
                  <div key={`au-${m.en}`} className={`h-6 rounded-tight ${cellColor[m.au]}`} aria-hidden="true" />
                ))}
              </div>
              <div className="grid grid-cols-[150px_repeat(12,1fr)] gap-1.5 items-center">
                <span className="text-body-sm text-foreground pr-2">{isDe ? "Haltung (Nordhalbkugel)" : "Captivity (N. hem.)"}</span>
                {months.map((m) => (
                  <div key={`ca-${m.en}`} className={`h-6 rounded-tight ${cellColor[m.capt]}`} aria-hidden="true" />
                ))}
              </div>
            </div>
          </div>

          <figcaption className="mt-4 text-caption text-muted-foreground max-w-[78ch]">
            {isDe
              ? "Schematische Übersicht: Die Paarungszeit Sep–Dez entspricht der Angabe in der Biologie-Übersicht. In der Haltung auf der Nordhalbkugel verschieben sich Ruhe- und Übergangsphasen je nach Raumtemperatur und individuellem Tier."
              : "Schematic overview: the Sep–Dec breeding season matches the biology section. In northern-hemisphere captivity, rest and transition windows shift with room temperature and individual behaviour."}{" "}
            <a className="underline underline-offset-4 text-foreground/80" href={sources.rest[1]} target="_blank" rel="noopener noreferrer">
              {sources.rest[0]}
            </a>
          </figcaption>
        </figure>

        {/* 4-phase guide */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((p) => (
            <article key={p.step} className="border-t border-border pt-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent tabular">
                {p.step}
              </span>
              <h3 className="font-serif text-heading-md text-foreground mt-1 mb-2">{p.title}</h3>
              <p className="text-body-sm text-muted-foreground leading-relaxed">{p.text}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 border-l-2 border-accent pl-4 text-body-sm text-muted-foreground max-w-[76ch]">
          <strong className="text-foreground">{isDe ? "Winterruhe oder Krankheit? " : "Brumation or illness? "}</strong>
          {isDe
            ? "Verweigert ein Tier Futter, verliert es deutlich Gewicht, wirkt schwach oder hält tagsüber die Augen geschlossen, ist das kein sicherer Beleg für Winterruhe. Lass solche Veränderungen zeitnah tierärztlich abklären."
            : "Refusing food, marked weight loss, weakness or keeping the eyes closed during the day is not reliable proof of brumation. Have those changes assessed promptly by a reptile vet."}
        </p>
      </div>
    </section>
  )
}
