"use client"

import { Button } from "@/components/ui/button"
import { GitBranch, Mail, Heart, Sparkles, Leaf, Sun, Moon, ExternalLink } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { useTheme } from "@/components/theme-provider"
import { useReveal } from "@/hooks/useReveal"

interface FooterProps {
  onNavigate: (href: string) => void
}

const navLinks = [
  { label: "Taxonomy", href: "#taxonomy" },
  { label: "Habitat", href: "#habitat" },
  { label: "Diet", href: "#diet" },
  { label: "Behavior", href: "#behavior" },
  { label: "Biology", href: "#biology" },
  { label: "Care", href: "#care" },
  { label: "Conservation", href: "#conservation" },
] as const

const resources = [
  { label: "DGHT AG Bartagamen", href: "https://www.dght.de" },
  { label: "IUCN Red List", href: "https://www.iucnredlist.org" },
  { label: "CITES Species Database", href: "https://cites.org" },
  { label: "Reptile Vet Directory (ARAV)", href: "https://www.arav.org" },
] as const

const legalItems = [
  "Meldevorschrift: Haltung anzeigen",
  "Herkunftsnachweis aufbewahren (CB)",
  "Sachkunde je nach Bundesland",
  "Reptilienkundiger Tierarzt suchen",
] as const

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ onNavigate }: FooterProps) {
  const { setTheme, resolvedTheme } = useTheme()
  const { ref, isVisible } = useReveal<HTMLElement>()

  return (
    <footer
      ref={ref}
      className={`border-t border-border/60 bg-gradient-to-t from-muted/60 to-transparent reveal ${isVisible ? "active" : ""}`}
      role="contentinfo"
    >
      <div className="container-wide py-16 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-terracotta-500 to-ochre-500 flex items-center justify-center shadow-sm">
                <span className="text-white font-display text-xl leading-none">◈</span>
              </div>
              <div>
                <span className="block font-display text-heading-lg text-foreground">
                  <i className="species-name gradient-text">Pogona vitticeps</i>
                </span>
                <p className="font-sans text-caption text-muted-foreground">Zentralbartagame</p>
              </div>
            </div>

            <p className="txt-body-sm text-muted-foreground max-w-[46ch] leading-relaxed">
              A digital field guide for the Central Bearded Dragon. Built with the rigor of
              herpetological science and the care of dedicated keepers.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl bg-muted/50 border border-border/60 hover:bg-muted hover:border-terracotta-500/40"
                asChild
              >
                <a
                  href="https://github.com/FeroXz/pogona-vitticeps"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub repository"
                >
                  <GitBranch className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl bg-muted/50 border border-border/60 hover:bg-muted hover:border-terracotta-500/40"
                asChild
              >
                <a href="mailto:hello@pogona-vitticeps.example" aria-label="Contact via email">
                  <Mail className="h-4 w-4 text-terracotta-500" aria-hidden="true" />
                </a>
              </Button>
            </div>

            <div className="flex items-center gap-2 text-caption text-muted-foreground">
              <Heart className="h-3.5 w-3.5 text-terracotta-500" aria-hidden="true" />
              <span>Built with scientific rigor &amp; care</span>
            </div>
          </div>

          <nav className="space-y-3" aria-label="Footer navigation">
            <h4 className="font-display text-heading-sm text-foreground">Navigation</h4>
            <ul className="space-y-1.5">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(item.href)
                    }}
                    className="inline-flex items-center text-body-sm text-muted-foreground hover:text-terracotta-600 dark:hover:text-terracotta-400 transition-colors py-1"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="space-y-3" aria-label="External resources">
            <h4 className="font-display text-heading-sm text-foreground">Resources</h4>
            <ul className="space-y-1.5">
              {resources.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-body-sm text-muted-foreground hover:text-terracotta-600 dark:hover:text-terracotta-400 transition-colors py-1"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="h-3 w-3 opacity-60 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3">
            <h4 className="font-display text-heading-sm text-foreground">Legal (DE)</h4>
            <ul className="space-y-2.5">
              {legalItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-body-sm text-muted-foreground">
                  <Leaf className="h-4 w-4 text-terracotta-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-caption text-muted-foreground text-center md:text-left">
            © {CURRENT_YEAR} <span className="species-name">Pogona vitticeps</span> Field Guide.
            <span className="hidden sm:inline"> Crafted for herpetoculture.</span>
          </p>

          <div className="flex items-center gap-2.5">
            <span className="text-caption text-muted-foreground">Theme</span>
            <Button
              variant="ghost"
              size="icon"
              className="group relative rounded-xl bg-muted/50 border border-border/60 hover:bg-muted hover:border-terracotta-500/40"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              aria-label={resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={resolvedTheme === "dark"}
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4 text-terracotta-400 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-terracotta-600 transition-transform duration-300 group-hover:-rotate-12" aria-hidden="true" />
              )}
            </Button>
          </div>

          <p className="text-caption-sm text-muted-foreground/80 text-center md:text-right flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-terracotta-500 shrink-0" aria-hidden="true" />
            <span>Not veterinary advice · Consult a reptile veterinarian</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
