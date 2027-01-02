import { useCallback, useEffect, useState } from "react"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { TaxonomyCard } from "@/components/TaxonomyCard"
import { InfoSections, type InfoTabId } from "@/components/InfoSections"
import { MorphGuide } from "@/components/MorphGuide"
import { Genetics } from "@/components/Genetics"
import { CareGuide } from "@/components/CareGuide"
import { ConservationStatus } from "@/components/ConservationStatus"
import { HealthAmpel } from "@/components/HealthAmpel"
import { Reproduction } from "@/components/Reproduction"
import { EmergencyCard } from "@/components/EmergencyCard"
import { BrumationGuide } from "@/components/BrumationGuide"
import { ArrivalTimeline } from "@/components/ArrivalTimeline"
import { SexingGuide } from "@/components/SexingGuide"
import { InteractiveChecklists } from "@/components/InteractiveChecklists"
import { CareLog } from "@/components/CareLog"
import { SourcesLibrary } from "@/components/SourcesLibrary"
import { GlobalSearch } from "@/components/GlobalSearch"
import { BackToTop } from "@/components/BackToTop"
import { Footer } from "@/components/Footer"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider, useLanguage } from "@/i18n/language-provider"

const INFO_TABS: readonly InfoTabId[] = ["habitat", "diet", "behavior", "biology"]

function isInfoTab(value: string): value is InfoTabId {
  return (INFO_TABS as readonly string[]).includes(value)
}

function AppContent() {
  const { isDe } = useLanguage()
  const [guide, setGuide] = useState({ name: "Hypo", key: 0 })
  const [activeInfoTab, setActiveInfoTab] = useState<InfoTabId>("habitat")
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setSearchOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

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
      if (["genetics", "morphs", "inheritance"].includes(id)) {
        requestAnimationFrame(async () => {
          await document.fonts.ready
          if (window.location.hash === "#" + id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" })
        })
      } else if (isInfoTab(id)) {
        setActiveInfoTab(id)
        requestAnimationFrame(() => {
          document.getElementById("biology")?.scrollIntoView({ behavior: "smooth" })
        })
      } else if (id) {
        // Sections are rendered by React, so the browser cannot resolve deep links itself
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
      }
    }
    handleHash()
    window.addEventListener("hashchange", handleHash)
    return () => window.removeEventListener("hashchange", handleHash)
  }, [])

  return (
    <div className="paper-grain min-h-screen bg-background text-foreground font-sans antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:px-4 focus:py-2 focus:rounded-full focus:bg-accent focus:text-accent-foreground focus:font-sans focus:text-label"
      >
        {isDe ? "Zum Hauptinhalt springen" : "Skip to main content"}
      </a>
      <Header onNavigate={navigateToSection} onOpenSearch={() => setSearchOpen(true)} />
      <main id="main-content">
        <Hero onNavigate={navigateToSection} />
        <TaxonomyCard />
        <InfoSections activeTab={activeInfoTab} onTabChange={(tab) => {
          setActiveInfoTab(tab)
          window.history.replaceState(null, "", `#${tab}`)
        }} />
        <Genetics onProfile={name => setGuide(prev => ({ name, key: prev.key + 1 }))} />
        <MorphGuide guide={guide} />
        <CareGuide />
        <BrumationGuide />
        <section id="arrival" className="editorial-section scroll-mt-16 bg-surface-warm/50">
          <div className="editorial-container grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <ArrivalTimeline />
            <SexingGuide />
          </div>
        </section>
        <ConservationStatus />
        <HealthAmpel />
        <EmergencyCard />
        <section id="tools" className="editorial-section scroll-mt-16">
          <div className="editorial-container space-y-10">
            <header className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <p className="folio-kicker mb-3">{isDe ? "Praxis-Werkzeuge" : "Practical tools"}</p>
                <h2 className="font-serif text-display-md text-foreground font-normal">
                  {isDe ? "Checklisten & Pflegeprotokoll" : "Checklists & Care Log"}
                </h2>
              </div>
              <p className="lg:col-span-5 text-body text-muted-foreground max-w-[46ch]">
                {isDe
                  ? "Alle Angaben werden ausschließlich lokal in deinem Browser gespeichert und lassen sich drucken oder als CSV exportieren."
                  : "All data is saved strictly locally in your browser and can be printed or exported as CSV."}
              </p>
            </header>
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <InteractiveChecklists />
              <CareLog />
            </div>
          </div>
        </section>
        <Reproduction />
        <SourcesLibrary />
      </main>
      <Footer onNavigate={navigateToSection} />
      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigateToSection} />
      <BackToTop />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="pogona-theme">
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
