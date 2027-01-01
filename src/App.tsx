import { useCallback, useEffect, useState } from "react"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { TaxonomyCard } from "@/components/TaxonomyCard"
import { InfoSections, type InfoTabId } from "@/components/InfoSections"
import { CareGuide } from "@/components/CareGuide"
import { ConservationStatus } from "@/components/ConservationStatus"
import { Footer } from "@/components/Footer"
import { ThemeProvider } from "@/components/theme-provider"

const INFO_TABS: readonly InfoTabId[] = ["habitat", "diet", "behavior", "biology"]

function isInfoTab(value: string): value is InfoTabId {
  return (INFO_TABS as readonly string[]).includes(value)
}

function App() {
  const [activeInfoTab, setActiveInfoTab] = useState<InfoTabId>("habitat")

  const navigateToSection = useCallback((href: string) => {
    const id = href.replace(/^#/, "")
    if (isInfoTab(id)) {
      setActiveInfoTab(id)
      window.history.replaceState(null, "", `#${id}`)
      requestAnimationFrame(() => {
        document.getElementById("biology")?.scrollIntoView({ behavior: "smooth" })
      })
      return
    }
    window.history.replaceState(null, "", `#${id}`)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => {
    const handleHash = () => {
      const id = window.location.hash.replace(/^#/, "")
      if (isInfoTab(id)) {
        setActiveInfoTab(id)
        requestAnimationFrame(() => {
          document.getElementById("biology")?.scrollIntoView({ behavior: "smooth" })
        })
      }
    }
    handleHash()
    window.addEventListener("hashchange", handleHash)
    return () => window.removeEventListener("hashchange", handleHash)
  }, [])

  return (
    <ThemeProvider defaultTheme="system" storageKey="pogona-theme">
      <div className="paper-grain min-h-screen bg-background text-foreground font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:px-4 focus:py-2 focus:rounded-card focus:bg-accent focus:text-accent-foreground focus:font-sans focus:text-label"
        >
          Skip to main content
        </a>
        <Header onNavigate={navigateToSection} />
        <main id="main-content">
          <Hero onNavigate={navigateToSection} />
          <TaxonomyCard />
          <InfoSections activeTab={activeInfoTab} onTabChange={setActiveInfoTab} />
          <CareGuide />
          <ConservationStatus />
        </main>
        <Footer onNavigate={navigateToSection} />
      </div>
    </ThemeProvider>
  )
}

export default App
