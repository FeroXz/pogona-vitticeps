"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { GitBranch, X, Mail, Heart, Sparkles, Leaf, Sun, Moon } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { useTheme } from "@/components/theme-provider"

export function Footer() {
  const { setTheme, resolvedTheme } = useTheme()
  const [isVisible, setIsVisible] = useState(false)
  const footerRef = useRef<HTMLElement>(null)
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    )
    if (footerRef.current) observer.observe(footerRef.current)
    return () => observer.disconnect()
  }, [])

  const socialLinks = [
    { label: "GitHub", href: "https://github.com", icon: GitBranch, color: "text-gray-400 hover:text-white" },
    { label: "X / Twitter", href: "https://x.com", icon: X, color: "text-gray-400 hover:text-white" },
    { label: "Contact", href: "mailto:hello@pogona-vitticeps.example", icon: Mail, color: "text-terracotta-400 hover:text-terracotta-300" },
  ] as const

  const navLinks = [
    "Taxonomy", "Habitat", "Diet", "Behavior", "Biology", "Care", "Conservation"
  ] as const

  const resources = [
    { label: "DGHT AG Bartagamen", href: "https://www.dght.de" },
    { label: "IUCN Red List", href: "https://www.iucnredlist.org" },
    { label: "CITES Species Database", href: "https://cites.org" },
    { label: "Reptile Veterinarian Directory", href: "https://www.arav.org" },
  ] as const

  const legalItems = [
    "Meldevorschrift: Haltung anzeigen",
    "Herkunftsnachweis aufbewahren (CB)",
    "Sachkunde je nach Bundesland",
    "Reptilienkundiger Tierarzt suchen",
  ] as const

  return (
    <footer
      ref={footerRef}
      className="border-t border-border/30 bg-gradient-to-t from-[rgb(var(--muted))]/50 to-transparent reveal reveal-up"
      style={{ transitionDelay: isVisible ? "0ms" : "200ms" }}
      role="contentinfo"
    >
      <div className="container-wide py-16 lg:py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5 stagger">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-terracotta-500 to-ochre-500 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                <span className="text-white font-display text-xl">◈</span>
              </div>
              <div>
                <span className="font-display text-heading-lg text-[rgb(var(--foreground))]">
                  <i className="species-name gradient-text">Pogona vitticeps</i>
                </span>
                <p className="font-sans text-caption text-[rgb(var(--muted-foreground))]">Zentralbartagame</p>
              </div>
            </div>

            <p className="txt-body text-[rgb(var(--muted-foreground))] max-w-[55ch] leading-relaxed">
              A digital field guide for the Central Bearded Dragon.
              Built with the rigor of herpetological science and the care of dedicated keepers.
            </p>

            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social, index) => (
                <Button
                  key={social.label}
                  variant="ghost"
                  size="icon"
                  className={`w-10 h-10 rounded-xl bg-[rgb(var(--muted))]/30 border border-border/30 hover:bg-[rgb(var(--muted))]/50 hover:border-terracotta-500/20 transition-all duration-200 ${social.color}`}
                  asChild
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                    <social.icon className="h-5 w-5 group-hover:scale-105 transition-transform duration-200" aria-hidden="true" />
                    <span className="sr-only">{social.label}</span>
                  </a>
                </Button>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-2 text-caption text-[rgb(var(--muted-foreground))]/60">
              <Heart className="h-4 w-4 text-terracotta-500 animate-pulse" aria-hidden="true" />
              <span>Built with scientific rigor & care</span>
            </div>
          </div>

          <nav className="space-y-3" aria-label="Footer navigation">
            <h4 className="font-display text-heading-sm text-[rgb(var(--foreground))] mb-2">Navigation</h4>
            <ul className="space-y-2 stagger">
              {navLinks.map((item, index) => (
                <li key={item} style={{ transitionDelay: `${index * 40}ms` }}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2 px-3 py-2 text-body-sm rounded-xl bg-[rgb(var(--muted))]/30 border border-border/30 hover:bg-[rgb(var(--muted))]/50 hover:border-terracotta-500/30 hover:text-[rgb(var(--accent))] transition-all duration-200"
                    asChild
                    style={{ transitionDelay: `${index * 40}ms` }}
                  >
                    <a href={`#${item.toLowerCase()}`} className="group-hover:translate-x-1 transition-transform">
                      {item}
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="space-y-3" aria-label="Resources">
            <h4 className="font-display text-heading-sm text-[rgb(var(--foreground))] mb-2">Resources</h4>
            <ul className="space-y-2 stagger">
              {resources.map((item, index) => (
                <li key={item.label} style={{ transitionDelay: `${index * 40}ms` }}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2 px-3 py-2 text-body-sm rounded-xl bg-[rgb(var(--muted))]/30 border border-border/30 hover:bg-[rgb(var(--muted))]/50 hover:border-terracotta-500/30 hover:text-[rgb(var(--accent))] transition-all duration-200"
                    asChild
                    style={{ transitionDelay: `${index * 40}ms` }}
                  >
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="group-hover:translate-x-1 transition-transform">
                      {item.label}
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3" aria-label="Legal">
            <h4 className="font-display text-heading-sm text-[rgb(var(--foreground))] mb-2">Legal (DE)</h4>
            <ul className="space-y-2 stagger">
              {legalItems.map((item, index) => (
                <li key={item} className="group p-3 rounded-xl bg-[rgb(var(--muted))]/30 border border-border/30 hover:bg-[rgb(var(--muted))]/50 hover:border-terracotta-500/30 hover:translate-x-1 transition-all duration-200" style={{ transitionDelay: `${index * 40}ms` }}>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center">
                      <Leaf className="h-4 w-4 text-terracotta-500" />
                    </div>
                    <span className="font-sans text-body-sm text-[rgb(var(--foreground))] group-hover:text-terracotta-600 transition-colors">{item}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-10 stagger" style={{ transitionDelay: "400ms" }} />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 stagger" style={{ transitionDelay: "500ms" }}>
          <p className="text-caption text-[rgb(var(--muted-foreground))] text-center md:text-left">
            © {currentYear} Pogona vitticeps Field Guide.
            <span className="hidden sm:inline"> Crafted for herpetoculture.</span>
          </p>

          <div className="flex items-center gap-3">
            <span className="text-caption text-[rgb(var(--muted-foreground))]">Theme</span>
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 rounded-xl bg-[rgb(var(--muted))]/30 border border-border/30 hover:bg-[rgb(var(--muted))]/50 hover:border-terracotta-500/20 transition-all duration-200"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              aria-label={resolvedTheme === "dark" ? "Light mode" : "Dark mode"}
              aria-pressed={resolvedTheme === "dark"}
            >
              <div className="absolute inset-0 flex items-center justify-center transition-all duration-300 group-hover:rotate-180">
                {resolvedTheme === "dark" ? (
                  <Sun className="h-5 w-5 text-terracotta-500 group-hover:rotate-90 transition-transform duration-300" aria-hidden="true" />
                ) : (
                  <Moon className="h-5 w-5 text-terracotta-500 group-hover:-rotate-90 transition-transform duration-300" aria-hidden="true" />
                )}
              </div>
            </Button>
          </div>

          <p className="text-caption-sm text-[rgb(var(--muted-foreground))]/60 text-center md:text-right flex items-center justify-end gap-2">
            <Sparkles className="h-3 w-3 text-terracotta-500 animate-pulse" aria-hidden="true" />
            <span>Not veterinary advice · Consult a qualified reptile veterinarian</span>
          </p>
        </div>
      </div>
    </footer>
  )
}