"use client"

import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, NavigationMenuIndicator } from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import { Sun, Moon } from "lucide-react"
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

  return (
    <header className="sticky top-0 z-[200] w-full border-b border-border bg-[rgb(var(--background))]/90 backdrop-blur supports-[backdrop-filter]:bg-[rgb(var(--background))]/80">
      <div className="container-wide py-4">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <a href="/" className="flex items-center gap-2" aria-label="Pogona vitticeps - Home">
              <span className="font-display text-heading-lg text-[rgb(var(--foreground))]">
                <i className="species-name">Pogona vitticeps</i>
              </span>
              <span className="hidden sm:inline font-sans text-caption text-[rgb(var(--muted-foreground))]">Zentralbartagame</span>
            </a>
          </div>

          <nav className="hidden lg:flex flex-1 justify-center" aria-label="Main navigation">
            <NavigationMenu>
              <NavigationMenuList>
                {navItems.map((item) => (
                  <NavigationMenuItem key={item.label}>
                    <NavigationMenuTrigger className="px-3 py-1.5 text-label-sm">{item.label}</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <NavigationMenuLink
                        onClick={() => document.getElementById(item.href.slice(1))?.scrollIntoView({ behavior: "smooth" })}
                        className="px-3 py-2 text-body-sm"
                      >
                        {item.label}
                      </NavigationMenuLink>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
              <NavigationMenuIndicator />
            </NavigationMenu>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="h-9 w-9 p-0"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              aria-label={resolvedTheme === "dark" ? "Light mode" : "Dark mode"}
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}