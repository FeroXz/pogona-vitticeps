"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Sun, Moon, Menu, X } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

const navItems = [
  { label: "Taxonomy", href: "#taxonomy" },
  { label: "Habitat", href: "#habitat" },
  { label: "Diet", href: "#diet" },
  { label: "Behavior", href: "#behavior" },
  { label: "Biology", href: "#biology" },
  { label: "Care", href: "#care" },
  { label: "Conservation", href: "#conservation" },
] as const

interface HeaderProps {
  onNavigate: (href: string) => void
}

export function Header({ onNavigate }: HeaderProps) {
  const { setTheme, resolvedTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    onNavigate(href)
    setMobileOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-[200] w-full transition-all duration-300 ease-out ${
        scrolled || mobileOpen
          ? "bg-background/90 backdrop-blur-xl border-b border-border/60 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
      aria-label="Main navigation"
    >
      <div className="container-wide">
        <div className="flex items-center justify-between gap-4 h-16 lg:h-18">
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, "#hero")}
            className="flex items-center gap-3 group shrink-0"
            aria-label="Pogona vitticeps - Back to top"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500 to-ochre-500 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200">
              <span className="text-white font-display text-lg leading-none">◈</span>
            </div>
            <div className="text-left">
              <span className="block font-display text-heading-sm leading-tight text-foreground">
                <i className="species-name gradient-text">Pogona vitticeps</i>
              </span>
              <span className="block font-sans text-caption-sm leading-tight text-muted-foreground">
                Zentralbartagame
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary sections">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="relative px-3.5 py-2 text-label-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 rounded-lg transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className="group relative rounded-xl bg-muted/40 border border-border/50 hover:bg-muted/80 hover:border-terracotta-500/30"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              aria-label={resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={resolvedTheme === "dark"}
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-5 w-5 text-terracotta-400 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5 text-terracotta-600 transition-transform duration-300 group-hover:-rotate-12" aria-hidden="true" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden rounded-xl bg-muted/40 border border-border/50 hover:bg-muted/80"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            className="lg:hidden border-t border-border/60 py-3 animate-fade-in"
            aria-label="Mobile navigation"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="px-4 py-2.5 text-label-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/70 rounded-xl transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
