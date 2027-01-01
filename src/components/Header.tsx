"use client"

import { useEffect, useState } from "react"
import { Sun, Moon, Menu, X } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

const navItems = [
  { label: "Taxonomy", href: "#taxonomy" },
  { label: "Natural History", href: "#habitat" },
  { label: "Diet", href: "#diet" },
  { label: "Behavior", href: "#behavior" },
  { label: "Husbandry", href: "#care" },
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
    const handleScroll = () => setScrolled(window.scrollY > 12)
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
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "bg-background/95 backdrop-blur-sm border-b border-border"
          : "bg-background border-b border-border/60"
      }`}
      aria-label="Main navigation"
    >
      <div className="editorial-container">
        <div className="flex items-center justify-between gap-6 h-16">
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, "#hero")}
            className="flex items-baseline gap-2.5 group shrink-0"
            aria-label="Pogona vitticeps — Back to top"
          >
            <span className="species-italic text-[1.2rem] text-foreground tracking-[-0.01em] group-hover:text-accent transition-colors">
              Pogona vitticeps
            </span>
            <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Field Guide
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary sections">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="font-sans text-label-sm text-muted-foreground hover:text-foreground transition-colors duration-150 py-1 relative after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-accent after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              aria-label={resolvedTheme === "dark" ? "Switch to light paper theme" : "Switch to dark notebook theme"}
              aria-pressed={resolvedTheme === "dark"}
              className="inline-flex items-center justify-center w-9 h-9 rounded-tight text-muted-foreground hover:text-foreground hover:bg-surface-warm transition-colors duration-150"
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
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-tight text-muted-foreground hover:text-foreground hover:bg-surface-warm transition-colors duration-150"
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
            className="lg:hidden border-t border-border py-4 animate-fade-in"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col divide-y divide-border/60">
              {navItems.map((item, idx) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="flex items-baseline justify-between py-3 text-body-sm text-foreground hover:text-accent transition-colors"
                >
                  <span className="font-serif text-heading-md">{item.label}</span>
                  <span className="font-mono text-[11px] text-muted-foreground tabular">
                    0{idx + 1}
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
