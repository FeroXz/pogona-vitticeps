"use client"

import { useEffect, useRef, useState } from "react"
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, NavigationMenuIndicator } from "@/components/ui/navigation-menu"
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

export function Header() {
  const { setTheme, resolvedTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    const id = href.slice(1)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMobileOpen(false)
  }

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-[200] w-full transition-all duration-300 ease-out ${
        scrolled
          ? "bg-[rgb(var(--background))]/95 backdrop-blur-xl border-b border-border/50 shadow-lg"
          : "bg-transparent border-b border-transparent"
      }`}
      aria-label="Main navigation"
    >
      <div className="container-wide">
        <div className="flex items-center justify-between gap-6 h-16 lg:h-18">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <a href="/" className="flex items-center gap-3 group" aria-label="Pogona vitticeps - Home">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500 to-ochre-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_-5px_rgba(var(--accent),0.4)]">
                <span className="text-white font-display text-xl">◈</span>
              </div>
              <div className="hidden lg:block text-left">
                <span className="font-display text-heading-sm text-[rgb(var(--foreground))]">
                  <i className="species-name shiny-text">Pogona vitticeps</i>
                </span>
                <span className="block font-sans text-caption-sm text-[rgb(var(--muted-foreground))]">Zentralbartagame</span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex flex-1 justify-center" aria-label="Main navigation">
            <NavigationMenu>
              <NavigationMenuList>
                {navItems.map((item) => (
                  <NavigationMenuItem key={item.label}>
                    <NavigationMenuTrigger className="relative px-4 py-2.5 text-label-sm font-medium text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] transition-colors duration-200 rounded-lg group">
                      {item.label}
                      <div className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-gradient-to-r from-terracotta-500 to-ochre-500 group-hover:w-full transition-all duration-300 ease-out origin-center" />
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <NavigationMenuLink
                        onClick={() => scrollToSection(item.href)}
                        className="px-4 py-3 text-body-sm hover:bg-[rgb(var(--accent))]/10 rounded-lg transition-colors"
                      >
                        {item.label}
                      </NavigationMenuLink>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
              <NavigationMenuIndicator className="h-[2px] bg-gradient-to-r from-terracotta-500 to-ochre-500" />
            </NavigationMenu>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="relative w-10 h-10 rounded-xl glass card-hover group hover:bg-terracotta-500/10 hover:border-terracotta-500/20 transition-all duration-300"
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
              {/* Tooltip */}
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-caption-sm text-[rgb(var(--foreground))] bg-[rgb(var(--card))] rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                {resolvedTheme === "dark" ? "Light mode" : "Dark mode"}
              </span>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden w-10 h-10 rounded-xl glass card-hover"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="lg:hidden overflow-hidden transition-all duration-300 ease-out glass-strong border-t border-border/30 mt-2 -mx-4 px-4 pb-4 animate-fade-in-down">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="w-full text-left px-4 py-3 text-label font-medium text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] hover:bg-[rgb(var(--accent))]/5 rounded-xl transition-all duration-200"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}