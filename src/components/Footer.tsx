"use client"

import { Sun, Moon, ArrowUpRight } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { useReveal } from "@/hooks/useReveal"
import { useLanguage } from "@/i18n/language-provider"

interface FooterProps {
  onNavigate: (href: string) => void
}

const CURRENT_YEAR = new Date().getFullYear()

const legalNotes = [
  "§ 2 TierSchG beachten",
  "Herkunftsnachweis (CB) dauerhaft aufbewahren",
  "Versorgung bei Abwesenheit sicherstellen",
  "Reptilienkundigen Tierarzt vor Anschaffung finden",
] as const

const legalNotesEn = [
  "Review section 2 of the German Animal Welfare Act",
  "Keep captive-bred (CB) proof of origin permanently",
  "Arrange care during absences",
  "Locate a qualified reptile veterinarian prior to purchase",
] as const

export function Footer({ onNavigate }: FooterProps) {
  const { setTheme, resolvedTheme } = useTheme()
  const { lang, setLang, isDe } = useLanguage()
  const { ref, isVisible } = useReveal<HTMLElement>()

  const contentsLinks = isDe
    ? [
        { num: "01", label: "Taxonomie & Temperaturprofil", href: "#taxonomy" },
        { num: "02", label: "Lebensraum & Klima", href: "#habitat" },
        { num: "02", label: "Ernährung & Fütterung", href: "#diet" },
        { num: "02", label: "Verhalten & Signale", href: "#behavior" },
        { num: "02", label: "Anatomie & Gesundheit", href: "#biology" },
        { num: "02b", label: "Genetik-Rechner", href: "#genetics" },
        { num: "02c", label: "Morphenlexikon", href: "#morphs" },
        { num: "03", label: "Haltungsparameter", href: "#care" },
        { num: "03b", label: "Winterruhe & Kalender", href: "#brumation" },
        { num: "03c", label: "Einzug & Geschlecht", href: "#arrival" },
        { num: "04", label: "Artenschutz & Verantwortung", href: "#conservation" },
        { num: "05", label: "Gesundheits-Check", href: "#health" },
        { num: "05b", label: "Notfall-Kurzansicht", href: "#emergency" },
        { num: "06", label: "Checklisten & Protokoll", href: "#tools" },
        { num: "07", label: "Fortpflanzung & Nachzucht", href: "#reproduction" },
        { num: "08", label: "Quellenbibliothek", href: "#sources" },
      ]
    : [
        { num: "01", label: "Taxonomy & Thermal Profile", href: "#taxonomy" },
        { num: "02", label: "Natural Habitat", href: "#habitat" },
        { num: "02", label: "Diet & Nutrition", href: "#diet" },
        { num: "02", label: "Behavior & Signals", href: "#behavior" },
        { num: "02", label: "Anatomy & Health", href: "#biology" },
        { num: "02b", label: "Genetics Calculator", href: "#genetics" },
        { num: "02c", label: "Morph Guide", href: "#morphs" },
        { num: "03", label: "Husbandry Specifications", href: "#care" },
        { num: "03b", label: "Brumation & Calendar", href: "#brumation" },
        { num: "03c", label: "Arrival & Sexing", href: "#arrival" },
        { num: "04", label: "Conservation & Ethics", href: "#conservation" },
        { num: "05", label: "Health Check", href: "#health" },
        { num: "05b", label: "Emergency Quick Card", href: "#emergency" },
        { num: "06", label: "Checklists & Care Log", href: "#tools" },
        { num: "07", label: "Reproduction & Breeding", href: "#reproduction" },
        { num: "08", label: "Sources Library", href: "#sources" },
      ]

  const references = [
    { label: "§ 2 TierSchG", href: "https://www.gesetze-im-internet.de/tierschg/__2.html" },
    { label: "IUCN Red List", href: "https://www.iucnredlist.org" },
    { label: "CITES Species Database", href: "https://cites.org" },
    { label: isDe ? "Reptilien-Tierärzte (ARAV)" : "ARAV Reptile Vet Directory", href: "https://www.arav.org" },
    { label: isDe ? "Quellcode (GitHub)" : "Source Repository (GitHub)", href: "https://github.com/FeroXz/pogona-vitticeps" },
  ]

  const notes = isDe ? legalNotes : legalNotesEn

  return (
    <footer
      ref={ref}
      className={`border-t border-border bg-surface-card reveal ${isVisible ? "active" : ""}`}
      role="contentinfo"
    >
      <div className="editorial-container py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="folio-kicker">{isDe ? "Kolophon" : "Colophon"}</p>
            <h2 className="font-serif text-display-sm text-foreground leading-tight">
              <em className="italic font-normal text-accent">Pogona vitticeps</em>
              <span className="block text-heading-md font-sans font-normal text-muted-foreground mt-1">
                {isDe
                  ? "Zentralbartagame · Digitaler Feldführer"
                  : "Central Bearded Dragon · Digital Field Guide"}
              </span>
            </h2>
            <p className="text-body-sm text-muted-foreground max-w-[38ch] leading-relaxed">
              {isDe
                ? "Zusammengestellt als ruhiges, gut lesbares Nachschlagewerk für Halter und Naturinteressierte. Gesetzt in Newsreader, Geist und JetBrains Mono."
                : "Compiled as a calm, printable reference for keepers and naturalists. Set in Newsreader, Geist, and JetBrains Mono on warm off-white paper."}
            </p>
          </div>

          <nav className="lg:col-span-3 space-y-4" aria-label={isDe ? "Inhaltsverzeichnis" : "Guide contents"}>
            <h3 className="folio-kicker">{isDe ? "Inhalt" : "Contents"}</h3>
            <ul className="space-y-2">
              {contentsLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
                  e.preventDefault()
                      onNavigate(item.href)
                    }}
                    className="group flex items-baseline gap-3 text-body-sm text-foreground/85 hover:text-accent transition-colors"
                  >
                    <span className="font-mono text-[11px] text-muted-foreground tabular">
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2 space-y-4" aria-label={isDe ? "Externe Quellen" : "External references"}>
            <h3 className="folio-kicker">{isDe ? "Quellen" : "References"}</h3>
            <ul className="space-y-2">
              {references.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-body-sm text-foreground/85 hover:text-accent transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="folio-kicker">{isDe ? "Rechtliches (DE)" : "Legal Notes (DE)"}</h3>
            <ul className="space-y-2 text-body-sm text-muted-foreground">
              {notes.map((note) => (
                <li key={note} className="leading-snug">
                  — {note}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground tabular">
            © {CURRENT_YEAR} Pogona vitticeps {isDe ? "Feldführer" : "Field Guide"}
          </p>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLang(lang === "de" ? "en" : "de")}
              className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground hover:text-foreground transition-colors"
            >
              {isDe ? "Switch to English (EN)" : "Auf Deutsch wechseln (DE)"}
            </button>

            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground hover:text-foreground transition-colors"
            >
              {resolvedTheme === "dark" ? (
                <>
                  <Sun className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>{isDe ? "Papier-Modus" : "Paper Mode"}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>{isDe ? "Nacht-Notizbuch" : "Night Notebook"}</span>
                </>
              )}
            </button>
          </div>

          <p className="text-caption text-muted-foreground">
            {isDe
              ? "Keine tierärztliche Beratung — bei Krankheit reptilienkundigen Tierarzt aufsuchen."
              : "Not veterinary advice — consult a qualified reptile veterinarian."}
          </p>
        </div>
      </div>
    </footer>
  )
}
