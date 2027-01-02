import { ReadingTools } from "@/components/ReadingTools"
import { useCallback, useEffect, useState } from "react"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { TaxonomyCard } from "@/components/TaxonomyCard"
import { SectionDirectory } from "@/components/SectionDirectory"
import { SubpageHeader } from "@/components/SubpageHeader"
import { InfoSections } from "@/components/InfoSections"
import { MorphGuide } from "@/components/MorphGuide"
import { Genetics } from "@/components/Genetics"
import { CareGuide } from "@/components/CareGuide"
import { EnclosurePlanner } from "@/components/EnclosurePlanner"
import { WeeklyCareSheet } from "@/components/WeeklyCareSheet"
import { ConservationStatus } from "@/components/ConservationStatus"
import { HealthAmpel } from "@/components/HealthAmpel"
import { Reproduction } from "@/components/Reproduction"
import { EmergencyCard } from "@/components/EmergencyCard"
import { BrumationGuide } from "@/components/BrumationGuide"
import { ArrivalTimeline } from "@/components/ArrivalTimeline"
import { SexingGuide } from "@/components/SexingGuide"
import { InteractiveChecklists } from "@/components/InteractiveChecklists"
import { CareLog } from "@/components/CareLog"
import { Quiz } from "@/components/Quiz"
import { Glossary } from "@/components/Glossary"
import { SourcesLibrary } from "@/components/SourcesLibrary"
import { GlobalSearch } from "@/components/GlobalSearch"
import { BackToTop } from "@/components/BackToTop"
import { Footer } from "@/components/Footer"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider, useLanguage } from "@/i18n/language-provider"

import { resolveRoute } from "@/lib/navigation"
import { NoteSearch } from "@/components/FieldNotes"

function AppContent() {
  const { isDe } = useLanguage()
  const [locationHash, setLocationHash] = useState(window.location.hash)
  const { page, chapter, detail, target } = resolveRoute(locationHash)
  const activePage = page.id
  const id = chapter[0]
  const [revision, setRevision] = useState(0)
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
    const next = resolveRoute(href).href
    if (window.location.hash !== next) window.history.pushState(null, "", next)
    setLocationHash(next)
    setRevision(n => n + 1)
  }, [])

  useEffect(() => {
    const sync = () => setLocationHash(window.location.hash)
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  useEffect(() => {
    if (!locationHash && revision === 0) return
    const frame = requestAnimationFrame(() => {
      const match = detail && id === "diet" ? "food-check"
        : detail && id === "conditions" ? "biology-" + detail
        : detail && id === "behavior" ? "behavior-" + detail
        : detail && id === "morphs" ? "guide-title"
        : target === "directory" || target === "genetic-results" ? target : ""
      const el = document.getElementById(match) ?? document.getElementById("main-content")
      if (!el) return
      if (el instanceof HTMLDetailsElement) el.open = true
      el.tabIndex = -1
      el.focus({ preventScroll: true })
      if (match) el.scrollIntoView({ behavior: "instant", block: "start" })
      else window.scrollTo({ top: 0, behavior: "instant" })
    })
    return () => cancelAnimationFrame(frame)
  }, [locationHash, revision, id, detail, target])

  return (
    <div className="paper-grain min-h-screen bg-background text-foreground font-sans antialiased flex flex-col">
      <a
        href="#main-content"
        onClick={e => {
          e.preventDefault()
          document.getElementById("main-content")?.focus()
          window.scrollTo({ top: 0, behavior: "instant" })
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:px-4 focus:py-2 focus:rounded-full focus:bg-accent focus:text-accent-foreground focus:font-sans focus:text-label"
      >
        {isDe ? "Zum Hauptinhalt springen" : "Skip to main content"}
      </a>

      <Header activePage={activePage} onNavigate={navigateToSection} onOpenSearch={() => setSearchOpen(true)} />

      <main tabIndex={-1} id="main-content" className="flex-1">
        {activePage === "overview" ? <>
          <Hero onNavigate={navigateToSection} />
          <SectionDirectory />
        </> : <>
          <SubpageHeader page={page} active={id} onNavigate={navigateToSection} />
          <div className="chapter-body">
            {id === "taxonomy" && <TaxonomyCard />}
            {(activePage === "ernaehrung" || ["habitat", "biology", "behavior", "routine", "conditions"].includes(id)) &&
              <InfoSections key={locationHash + revision} chapter={id} detail={detail} />}
            {activePage === "genetik" && <>
              <div hidden={id !== "genetics"}>
                <Genetics onProfile={name => navigateToSection("#morphs?item=" + encodeURIComponent(name))} />
              </div>
              {["morphs", "inheritance", "morph-traits"].includes(id) &&
                <MorphGuide chapter={id} guide={{ name: detail || "Hypo", key: locationHash + revision }} />}
              {id === "reproduction" && <Reproduction />}
            </>}
            {["care", "lighting", "climate", "substrate", "standards", "hygiene"].includes(id) && <CareGuide key={id} chapter={id} />}
            {id === "brumation" && <BrumationGuide />}
            {id === "health" && <HealthAmpel />}
            {id === "emergency" && <EmergencyCard />}
            {id === "conservation" && <ConservationStatus />}
            {id === "sources" && <SourcesLibrary />}
            {activePage === "meine-tiere" && <div className="editorial-container py-7">
              <div hidden={id !== "care-log"}><CareLog /></div>
              <div hidden={id !== "planner"} id="planner"><EnclosurePlanner /></div>
              <div hidden={id !== "sitter"}><WeeklyCareSheet /></div>
              <div hidden={id !== "tools"} id="tools"><InteractiveChecklists /></div>
            </div>}
            {["arrival", "sexing", "quiz", "glossary", "notes"].includes(id) &&
              <div className="editorial-container py-8 max-w-4xl">
                {id === "arrival" && <ArrivalTimeline />}
                {id === "sexing" && <SexingGuide />}
                {id === "quiz" && <Quiz />}
                {id === "glossary" && <Glossary />}
                {id === "notes" && <NoteSearch />}
              </div>}
          </div>
        </>}
      </main>

      <Footer onNavigate={navigateToSection} />
      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigateToSection} />
      <ReadingTools page={page} onNavigate={navigateToSection} />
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
