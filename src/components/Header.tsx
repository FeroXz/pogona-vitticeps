"use client"

import { useEffect, useState } from "react"
import { Sun, Moon, Menu, X, Search } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { useLanguage } from "@/i18n/language-provider"
import type { PageId } from "@/components/SectionDirectory"

interface HeaderProps {
  activePage: PageId
  onNavigate: (href: string) => void
  onOpenSearch: () => void
}

export function Header({ activePage, onNavigate, onOpenSearch }: HeaderProps) {
  const { setTheme, resolvedTheme } = useTheme()
  const { lang, setLang, isDe } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems: { id: PageId; label: string; href: string }[] = [
    { id: "overview", label: isDe ? "Übersicht" : "Overview", href: "#/" },
    { id: "naturgeschichte", label: isDe ? "Naturgeschichte" : "Natural History", href: "#/naturgeschichte" },
    { id: "genetik", label: isDe ? "Genetik" : "Genetics", href: "#/genetik" },
    { id: "haltung", label: isDe ? "Haltung" : "Husbandry", href: "#/haltung" },
    { id: "gesundheit", label: isDe ? "Gesundheit" : "Health", href: "#/gesundheit" },
    { id: "praxis", label: isDe ? "Praxis & Quellen" : "Tools & Sources", href: "#/praxis" },
  ]

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false)
        document.getElementById("menu-trigger")?.focus()
      }
    }
    window.addEventListener("keydown", escape)
    return () => window.removeEventListener("keydown", escape)
  }, [mobileOpen])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
    e.preventDefault()
    onNavigate(href)
    setMobileOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "bg-background/95 backdrop-blur-sm border-b border-border"
          : "bg-background border-b border-border/60"
      }`}
      aria-label={isDe ? "Hauptnavigation" : "Main navigation"}
    >
      <div className="editorial-container">
        <div className="flex items-center justify-between gap-4 h-16">
          <a
            href="#/"
            onClick={(e) => handleLinkClick(e, "#/")}
            className="flex items-baseline gap-2.5 group shrink-0"
            aria-label={isDe ? "Pogona vitticeps — Übersicht" : "Pogona vitticeps — Overview"}
          >
            <span className="species-italic text-[1.2rem] text-foreground tracking-[-0.01em] group-hover:text-accent transition-colors">
              <span className="max-[420px]:hidden">Pogona vitticeps</span><span className="hidden max-[420px]:inline text-base">P. vitticeps</span>
            </span>
            <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              {isDe ? "Feldführer" : "Field Guide"}
            </span>
          </a>

          <nav
            className="hidden xl:flex items-center gap-5"
            aria-label={isDe ? "Hauptbereiche" : "Primary sections"}
          >
            {navItems.map((item) => {
              const isActive = activePage === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`font-sans text-label-sm transition-colors duration-150 py-1 relative after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-accent after:origin-left after:transition-transform after:duration-200 ${
                    isActive
                      ? "text-foreground font-medium after:scale-x-100"
                      : "text-muted-foreground hover:text-foreground after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => { setMobileOpen(false); onOpenSearch() }}
              aria-label={isDe ? "Suche öffnen (Strg+K)" : "Open search (Ctrl+K)"}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-warm/60 px-2.5 py-1.5 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
            >
              <Search className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.06em]">
                {isDe ? "Suche" : "Search"}
              </span>
            </button>

            <div
              className="inline-flex items-center rounded-full border border-border bg-surface-warm/60 p-0.5 font-mono text-[11px] uppercase tracking-[0.06em]"
              role="group"
              aria-label={isDe ? "Sprache wählen" : "Select language"}
            >
              <button
                type="button"
                onClick={() => setLang("de")}
                aria-pressed={lang === "de"}
                className={`px-2.5 py-1 rounded-full transition-colors duration-150 ${
                  lang === "de"
                    ? "bg-foreground text-background font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                DE
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`px-2.5 py-1 rounded-full transition-colors duration-150 ${
                  lang === "en"
                    ? "bg-foreground text-background font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              aria-label={
                resolvedTheme === "dark"
                  ? isDe
                    ? "Zum hellen Papier-Modus wechseln"
                    : "Switch to light paper theme"
                  : isDe
                  ? "Zum dunklen Nacht-Modus wechseln"
                  : "Switch to dark notebook theme"
              }
              aria-pressed={resolvedTheme === "dark"}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-muted-foreground hover:text-foreground hover:bg-surface-warm transition-colors duration-150"
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={
                mobileOpen
                  ? isDe
                    ? "Menü schließen"
                    : "Close navigation menu"
                  : isDe
                  ? "Menü öffnen"
                  : "Open navigation menu"
              }
              id="menu-trigger" aria-controls={mobileOpen ? "mobile-menu" : undefined} aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-muted-foreground hover:text-foreground hover:bg-surface-warm transition-colors duration-150"
            >
              {mobileOpen ? (
                <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
              ) : (
                <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-menu" className="xl:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border py-4 animate-fade-in"
            aria-label={isDe ? "Mobile Navigation" : "Mobile navigation"}
          >
            <div className="flex flex-col divide-y divide-border/60">
              {navItems.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={activePage === item.id ? "page" : undefined}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`flex items-baseline justify-between py-3 transition-colors ${
                    activePage === item.id ? "text-accent" : "text-foreground hover:text-accent"
                  }`}
                >
                  <span className="font-serif text-heading-md">{item.label}</span>
                  <span className="font-mono text-[11px] text-muted-foreground tabular">
                    0{idx}
                  </span>
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
