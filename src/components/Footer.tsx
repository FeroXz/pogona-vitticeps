"use client"

import { Button } from "@/components/ui/button"
import { GitBranch, X, Sun, Moon, Mail } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { useTheme } from "@/components/theme-provider"

export function Footer() {
  const { setTheme, resolvedTheme } = useTheme()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-[rgb(var(--muted))]/30">
      <div className="container-wide py-16">
        <div className="grid gap-10 md:grid-cols-4 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <span className="font-display text-heading-lg text-[rgb(var(--foreground))]">
                <i className="species-name">Pogona vitticeps</i>
              </span>
            </div>
            <p className="text-body text-[rgb(var(--muted-foreground))] max-w-[55ch]">
              A digital field guide for the Central Bearded Dragon.
              Built with the rigor of herpetological science and the care of dedicated keepers.
            </p>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="gap-1.5 px-3 py-1.5" asChild>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <GitBranch className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
              </Button>
              <Button variant="ghost" size="sm" className="gap-1.5 px-3 py-1.5" asChild>
                <a href="https://x.com" target="_blank" rel="noopener noreferrer">
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">X / Twitter</span>
                </a>
              </Button>
              <Button variant="ghost" size="sm" className="gap-1.5 px-3 py-1.5" asChild>
                <a href="mailto:hello@pogona-vitticeps.example" target="_blank" rel="noopener noreferrer">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Contact</span>
                </a>
              </Button>
            </div>
          </div>

          <nav className="space-y-3" aria-label="Navigation">
            <h4 className="font-display text-heading-sm text-[rgb(var(--foreground))]">Navigation</h4>
            <ul className="space-y-2">
              {["Taxonomy", "Habitat", "Diet", "Behavior", "Biology", "Care", "Conservation"].map((item) => (
                <li key={item}>
                  <Button
                    variant="ghost"
                    className="justify-start gap-2 px-2 py-1 text-body-sm hover:text-[rgb(var(--accent))]"
                    asChild
                  >
                    <a href={`#${item.toLowerCase()}`}>{item}</a>
                  </Button>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="space-y-3" aria-label="Resources">
            <h4 className="font-display text-heading-sm text-[rgb(var(--foreground))]">Resources</h4>
            <ul className="space-y-2">
              {[
                { label: "DGHT AG Bartagamen", href: "https://www.dght.de" },
                { label: "IUCN Red List", href: "https://www.iucnredlist.org" },
                { label: "CITES Species Database", href: "https://cites.org" },
                { label: "Reptile Veterinarian Directory", href: "https://www.arav.org" },
              ].map((item) => (
                <li key={item.label}>
                  <Button
                    variant="ghost"
                    className="justify-start gap-2 px-2 py-1 text-body-sm hover:text-[rgb(var(--accent))]"
                    asChild
                  >
                    <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>
                  </Button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3" aria-label="Legal">
            <h4 className="font-display text-heading-sm text-[rgb(var(--foreground))]">Legal (DE)</h4>
            <ul className="space-y-2 text-body-sm text-[rgb(var(--muted-foreground))]">
              {[
                "Meldevorschrift: Haltung anzeigen",
                "Herkunftsnachweis aufbewahren (CB)",
                "Sachkunde je nach Bundesland",
                "Reptilienkundiger Tierarzt suchen",
              ].map((item) => (
                <li key={item} className="flex items-start gap-1.5">
                  <span className="text-terracotta-500 shrink-0">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-caption text-[rgb(var(--muted-foreground))] text-center md:text-left">
            © {currentYear} Pogona vitticeps Field Guide.
            Crafted for herpetoculture.
          </p>

          <div className="flex items-center gap-2">
            <span className="text-caption text-[rgb(var(--muted-foreground))]">Theme</span>
            <Button
              variant="ghost"
              size="sm"
              className="h-9 w-9 p-0"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              aria-label={resolvedTheme === "dark" ? "Light mode" : "Dark mode"}
            >
              {resolvedTheme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>

          <p className="text-caption-sm text-[rgb(var(--muted-foreground))]/60 text-center md:text-right">
            Not veterinary advice · Consult a qualified reptile veterinarian
          </p>
        </div>
      </div>
    </footer>
  )
}