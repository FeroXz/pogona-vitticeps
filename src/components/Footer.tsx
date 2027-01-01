"use client"

import { Sun, Moon, ArrowUpRight } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { useReveal } from "@/hooks/useReveal"

interface FooterProps {
  onNavigate: (href: string) => void
}

const CURRENT_YEAR = new Date().getFullYear()

const contentsLinks = [
  { num: "01", label: "Taxonomy & Thermal Profile", href: "#taxonomy" },
  { num: "02", label: "Natural Habitat", href: "#habitat" },
  { num: "02", label: "Diet & Nutrition", href: "#diet" },
  { num: "02", label: "Behavior & Signals", href: "#behavior" },
  { num: "02", label: "Anatomy & Health", href: "#biology" },
  { num: "03", label: "Husbandry Specifications", href: "#care" },
  { num: "04", label: "Conservation & Ethics", href: "#conservation" },
] as const

const references = [
  { label: "DGHT AG Bartagamen", href: "https://www.dght.de" },
  { label: "IUCN Red List", href: "https://www.iucnredlist.org" },
  { label: "CITES Species Database", href: "https://cites.org" },
  { label: "ARAV Reptile Vet Directory", href: "https://www.arav.org" },
  { label: "Source Repository (GitHub)", href: "https://github.com/FeroXz/pogona-vitticeps" },
] as const

const legalNotes = [
  "Meldevorschrift: Haltung beim Landesamt anzeigen",
  "Herkunftsnachweis (CB) dauerhaft aufbewahren",
  "Sachkundenachweis je nach Bundesland prüfen",
  "Reptilienkundigen Tierarzt vor Anschaffung finden",
] as const

export function Footer({ onNavigate }: FooterProps) {
  const { setTheme, resolvedTheme } = useTheme()
  const { ref, isVisible } = useReveal<HTMLElement>()

  return (
    <footer
      ref={ref}
      className={`border-t border-border bg-surface-warm/60 reveal ${isVisible ? "active" : ""}`}
      role="contentinfo"
    >
      <div className="editorial-container py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="folio-kicker">Colophon</p>
            <h2 className="font-serif text-display-sm text-foreground leading-tight">
              <em className="italic font-normal text-accent">Pogona vitticeps</em>
              <span className="block text-heading-md font-sans font-normal text-muted-foreground mt-1">
                Zentralbartagame · Digital Field Guide
              </span>
            </h2>
            <p className="text-body-sm text-muted-foreground max-w-[38ch] leading-relaxed">
              Compiled as a calm, printable reference for keepers and naturalists.
              Set in Newsreader, Geist, and JetBrains Mono on warm off-white paper.
            </p>
          </div>

          <nav className="lg:col-span-3 space-y-4" aria-label="Guide contents">
            <h3 className="folio-kicker">Contents</h3>
            <ul className="space-y-2">
              {contentsLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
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

          <nav className="lg:col-span-2 space-y-4" aria-label="External references">
            <h3 className="folio-kicker">References</h3>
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
            <h3 className="folio-kicker">Legal Notes (DE)</h3>
            <ul className="space-y-2 text-body-sm text-muted-foreground">
              {legalNotes.map((note) => (
                <li key={note} className="leading-snug">
                  — {note}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground tabular">
            © {CURRENT_YEAR} Pogona vitticeps Field Guide
          </p>

          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground hover:text-foreground transition-colors"
          >
            {resolvedTheme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Paper Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Night Notebook</span>
              </>
            )}
          </button>

          <p className="text-caption text-muted-foreground">
            Not veterinary advice — consult a qualified reptile veterinarian.
          </p>
        </div>
      </div>
    </footer>
  )
}
