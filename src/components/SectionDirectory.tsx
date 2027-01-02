import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"

export type PageId = "overview" | "naturgeschichte" | "genetik" | "haltung" | "gesundheit" | "praxis"

interface SectionDirectoryProps {
  onNavigate: (href: string) => void
}

export function SectionDirectory({ onNavigate }: SectionDirectoryProps) {
  const { isDe } = useLanguage()

  const chapters: {
    id: PageId
    num: string
    title: string
    desc: string
    highlights: string[]
    href: string
  }[] = isDe
    ? [
        {
          id: "naturgeschichte",
          num: "01",
          title: "Naturgeschichte & Biologie",
          desc: "Lebensraum in Australien, Futter- & Giftpflanzen-Schnellcheck, Körpersprache, Anatomie und Embryonalentwicklung.",
          highlights: ["Lebensraum", "Ernährung", "Verhalten", "Biologie"],
          href: "#/naturgeschichte",
        },
        {
          id: "genetik",
          num: "02",
          title: "Genetik & Morphen",
          desc: "Interaktiver 9-Genort-Rechner, 42 bebilderte Morph-Profile, Bild- und Merkmalsvergleich sowie Kreuzungsschema.",
          highlights: ["Genetik-Rechner", "42 Morphen", "Punnett-Quadrat"],
          href: "#/genetik",
        },
        {
          id: "haltung",
          num: "03",
          title: "Haltung & Jahreslauf",
          desc: "Terrarienmaße, Beleuchtung, Luftfeuchte, Photoperiode, Bodengrund, Winterruhe-Kalender, Einzug & Geschlechtsbestimmung.",
          highlights: ["Terrarium & UVB", "Winterruhe", "Einzug & Quarantäne"],
          href: "#/haltung",
        },
        {
          id: "gesundheit",
          num: "04",
          title: "Gesundheit, Notfall & Nachzucht",
          desc: "Symptom-Checkliste nach Dringlichkeit, druckbare Notfallkarte und Hinweise zu Bruttemperatur & Geschlechtsumkehr.",
          highlights: ["Gesundheits-Check", "Notfallkarte", "Fortpflanzung"],
          href: "#/gesundheit",
        },
        {
          id: "praxis",
          num: "05",
          title: "Praxis, Artenschutz & Quellen",
          desc: "Abhakbare Kauf- & Einzugs-Checklisten, lokales Gewichtsprotokoll (CSV), IUCN-Status und filterbare Quellenbibliothek.",
          highlights: ["Checklisten", "Protokoll", "Artenschutz", "Studien"],
          href: "#/praxis",
        },
      ]
    : [
        {
          id: "naturgeschichte",
          num: "01",
          title: "Natural History & Biology",
          desc: "Australian habitat, food & toxic plant quick lookup, body language, anatomy and embryonic development.",
          highlights: ["Habitat", "Diet", "Behavior", "Biology"],
          href: "#/naturgeschichte",
        },
        {
          id: "genetik",
          num: "02",
          title: "Genetics & Morphs",
          desc: "Interactive 9-locus calculator, 42 illustrated morph profiles, visual & trait comparisons and Punnett square.",
          highlights: ["Calculator", "42 Morphs", "Punnett square"],
          href: "#/genetik",
        },
        {
          id: "haltung",
          num: "03",
          title: "Husbandry & Annual Cycle",
          desc: "Enclosure specs, lighting, humidity, photoperiod, substrates, brumation calendar, arrival timeline & sexing.",
          highlights: ["Enclosure & UVB", "Brumation", "Arrival & Quarantine"],
          href: "#/haltung",
        },
        {
          id: "gesundheit",
          num: "04",
          title: "Health, Emergency & Breeding",
          desc: "Warning signs by severity, printable emergency quick card, and notes on incubation temperature & sex reversal.",
          highlights: ["Health check", "Emergency card", "Reproduction"],
          href: "#/gesundheit",
        },
        {
          id: "praxis",
          num: "05",
          title: "Tools, Conservation & Sources",
          desc: "Interactive checklists, local weight log with CSV export, IUCN status and filterable sources library.",
          highlights: ["Checklists", "Care log", "Conservation", "Sources"],
          href: "#/praxis",
        },
      ]

  return (
    <section id="directory" className="editorial-section scroll-mt-16">
      <div className="editorial-container">
        <header className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="folio-kicker mb-3">
              {isDe ? "02 · Kapitel & Unterseiten" : "02 · Chapters & subpages"}
            </p>
            <h2 className="font-serif text-display-md text-foreground font-normal">
              {isDe ? "Feldführer im Überblick" : "Explore the field guide"}
            </h2>
          </div>
          <p className="lg:col-span-5 text-body text-muted-foreground max-w-[46ch]">
            {isDe
              ? "Jeder Themenbereich liegt auf einer eigenen, ruhigen Unterseite – so findest du Inhalte schneller, ohne endlos zu scrollen."
              : "Each topic lives on its own focused subpage so you can find answers quickly without endless scrolling."}
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onNavigate(ch.href)}
              className="group text-left flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 hover:border-accent/60 hover:bg-surface-warm/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent tabular">
                    {isDe ? "Unterseite" : "Page"} {ch.num}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 transition-all"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-serif text-heading-lg text-foreground group-hover:text-accent transition-colors">
                  {ch.title}
                </h3>
                <p className="mt-2 text-body-sm text-muted-foreground leading-relaxed">
                  {ch.desc}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border/70 flex flex-wrap gap-2">
                {ch.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] uppercase tracking-[0.06em] px-2 py-0.5 rounded-tight bg-surface-warm text-muted-foreground border border-border/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          ))}

          {/* Direct Emergency quick-link tile */}
          <button
            type="button"
            onClick={() => onNavigate("#emergency")}
            className="group text-left flex flex-col justify-between rounded-2xl border border-accent/40 bg-accent/5 p-6 hover:border-accent hover:bg-accent/10 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  {isDe ? "Sofortzugriff" : "Quick access"}
                </span>
                <ArrowRight
                  className="h-4 w-4 text-accent group-hover:translate-x-0.5 transition-transform"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-serif text-heading-lg text-accent">
                {isDe ? "Notfall-Kurzansicht" : "Emergency quick card"}
              </h3>
              <p className="mt-2 text-body-sm text-foreground/80 leading-relaxed">
                {isDe
                  ? "Akute Warnzeichen, Telefon-Checkliste für die Tierklinik und sichere Transport-Hinweise – direkt druckbar."
                  : "Urgent warning signs, phone checklist for the emergency vet and safe transport steps – ready to print."}
              </p>
            </div>
            <p className="mt-5 pt-4 border-t border-accent/20 font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
              {isDe ? "Zur Notfallkarte springen" : "Jump to emergency card"}
            </p>
          </button>
        </div>
      </div>
    </section>
  )
}
