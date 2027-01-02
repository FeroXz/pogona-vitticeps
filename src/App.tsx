import { ReadingTools } from "@/components/ReadingTools"
import { useCallback, useEffect, useState } from "react"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { TaxonomyCard } from "@/components/TaxonomyCard"
import { SectionDirectory, type PageId } from "@/components/SectionDirectory"
import { SubpageHeader } from "@/components/SubpageHeader"
import { InfoSections, type InfoTabId } from "@/components/InfoSections"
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

const INFO_TABS: readonly InfoTabId[] = ["habitat", "diet", "behavior", "biology"]
const PAGES: readonly PageId[] = ["overview", "naturgeschichte", "genetik", "haltung", "gesundheit", "praxis"]

function isInfoTab(value: string): value is InfoTabId {
  return (INFO_TABS as readonly string[]).includes(value)
}

function isPageId(value: string): value is PageId {
  return (PAGES as readonly string[]).includes(value)
}

const ANCHOR_TO_PAGE: Record<string, PageId> = {
  hero: "overview",
  taxonomy: "overview",
  directory: "overview",
  habitat: "naturgeschichte",
  diet: "naturgeschichte",
  behavior: "naturgeschichte",
  biology: "naturgeschichte",
  genetics: "genetik",
  "genetic-results": "genetik",
  morphs: "genetik",
  inheritance: "genetik",
  "morph-traits": "genetik",
  care: "haltung",
  planner: "haltung",
  sitter: "haltung",
  "care-log": "praxis",
  brumation: "haltung",
  arrival: "haltung",
  health: "gesundheit",
  emergency: "gesundheit",
  reproduction: "gesundheit",
  tools: "praxis",
  learn: "praxis",
  quiz: "praxis",
  glossary: "praxis",
  conservation: "praxis",
  sources: "praxis",
}

function parseHash(rawHash: string): { page: PageId; anchor: string } {
  const cleaned = rawHash.replace(/^#/, "")
  if (!cleaned || cleaned === "/") return { page: "overview", anchor: "" }

  if (cleaned.startsWith("/")) {
    const [routePart, anchorPart = ""] = cleaned.slice(1).split("#")
    const route = routePart || "overview"
    return {
      page: isPageId(route) ? route : "overview",
      anchor: anchorPart,
    }
  }

  if (isPageId(cleaned)) {
    return { page: cleaned, anchor: "" }
  }

  const mapped = ANCHOR_TO_PAGE[cleaned]
  if (mapped) {
    return { page: mapped, anchor: cleaned }
  }

  return { page: "overview", anchor: cleaned }
}

function AppContent() {
  const { isDe } = useLanguage()
  const [locationHash, setLocationHash] = useState(window.location.hash)
  const [route, query] = locationHash.split("?")
  const { page: activePage, anchor } = parseHash(route)
  const activeInfoTab = isInfoTab(anchor) ? anchor : "habitat"
  const detail = new URLSearchParams(query).get("item") ?? ""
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
    const [path, params] = href.split("?")
    const { page, anchor } = parseHash(path)
    const next = (page === "overview" ? (anchor ? "#" + anchor : "#/") :
      "#/" + page + (anchor ? "#" + anchor : "")) + (params ? "?" + params : "")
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
    if (!locationHash && revision === 0 && window.scrollY === 0) return
    if (isInfoTab(anchor) && document.activeElement?.getAttribute("role") === "tab" && document.activeElement.getAttribute("aria-selected") === "true" && !detail) return
    const frame = requestAnimationFrame(() => {
      const section = isInfoTab(anchor) ? "biology" : anchor
      const id = detail && anchor === "diet" ? "food-check"
        : detail && (anchor === "behavior" || anchor === "biology") ? anchor + "-" + detail
        : section
      const target = document.getElementById(id) ?? document.getElementById(section) ?? document.getElementById("main-content")
      if (!target) return
      target.tabIndex = -1
      target.focus({ preventScroll: true })
      if (anchor) target.scrollIntoView({ behavior: "instant", block: "start" })
      else window.scrollTo({ top: 0, behavior: "instant" })
    })
    return () => cancelAnimationFrame(frame)
  }, [locationHash, revision, anchor, detail])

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
        {activePage === "overview" && (
          <>
            <Hero onNavigate={navigateToSection} />
            <TaxonomyCard />
            <SectionDirectory onNavigate={navigateToSection} />
          </>
        )}

        {activePage === "naturgeschichte" && (
          <>
            <SubpageHeader
              kicker={isDe ? "Unterseite 01 · Naturgeschichte" : "Page 01 · Natural History"}
              title={isDe ? "Lebensraum, Ernährung, Verhalten & Biologie" : "Habitat, Diet, Behavior & Biology"}
              description={
                isDe
                  ? "Freilandökologie in Australien, Futter- & Giftpflanzen-Schnellcheck, Körpersprache und Embryonalentwicklung."
                  : "Australian ecology, quick food & toxic plant lookup, body language and embryonic development."
              }
              links={[
                { label: isDe ? "Lebensraum" : "Habitat", href: "#habitat" },
                { label: isDe ? "Ernährung & Schnellcheck" : "Diet & lookup", href: "#diet" },
                { label: isDe ? "Verhalten" : "Behavior", href: "#behavior" },
                { label: isDe ? "Anatomie & Entwicklung" : "Anatomy & embryo", href: "#biology" },
              ]}
              onNavigate={navigateToSection}
            />
            <InfoSections
              activeTab={activeInfoTab}
              detail={detail}
              revision={revision}
              onTabChange={tab => {
                const next = "#/naturgeschichte#" + tab
                if (window.location.hash !== next) window.history.pushState(null, "", next)
                setLocationHash(next)
              }}
            />
          </>
        )}

        {activePage === "genetik" && (
          <>
            <SubpageHeader
              kicker={isDe ? "Unterseite 02 · Genetik & Morphen" : "Page 02 · Genetics & Morphs"}
              title={isDe ? "Vererbung berechnen & Morphen vergleichen" : "Inheritance calculator & morph guide"}
              description={
                isDe
                  ? "9-Genort-Rechner, 42 bebilderte Profile mit Bild- und Merkmalsvergleich sowie interaktives Kreuzungsschema."
                  : "9-locus calculator, 42 illustrated profiles with visual & trait comparisons and an interactive Punnett square."
              }
              links={[
                { label: isDe ? "Genetik-Rechner" : "Calculator", href: "#genetics" },
                { label: isDe ? "Morphenlexikon" : "Morph guide", href: "#morphs" },
                { label: isDe ? "Kreuzungsschema" : "Punnett square", href: "#inheritance" },
                { label: isDe ? "Merkmals-Tabelle" : "Traits table", href: "#morph-traits" },
              ]}
              onNavigate={navigateToSection}
            />
            <Genetics
              onProfile={name => navigateToSection("#morphs?item=" + encodeURIComponent(name))}
            />
            <MorphGuide guide={{ name: detail || "Hypo", key: locationHash + revision }} />
          </>
        )}

        {activePage === "haltung" && (
          <>
            <SubpageHeader
              kicker={isDe ? "Unterseite 03 · Haltung & Jahreslauf" : "Page 03 · Husbandry & Annual Cycle"}
              title={isDe ? "Terrarium, Technik, Winterruhe & Einzug" : "Enclosure, lighting, brumation & arrival"}
              description={
                isDe
                  ? "Alle Haltungsparameter mit Luftfeuchte- und Photoperioden-Grafik, Jahreskalender, Quarantäne-Zeitstrahl und Geschlechtsbestimmung."
                  : "Husbandry specs with humidity & photoperiod charts, seasonal calendar, quarantine timeline and sexing notes."
              }
              links={[
                { label: isDe ? "Haltungsparameter" : "Husbandry", href: "#care" },
                { label: isDe ? "Planer & Urlaubsblatt" : "Planner & sitter sheet", href: "#planner" },
                { label: isDe ? "Winterruhe & Kalender" : "Brumation", href: "#brumation" },
                { label: isDe ? "Einzug & Geschlecht" : "Arrival & sexing", href: "#arrival" },
              ]}
              onNavigate={navigateToSection}
            />
            <CareGuide />
            <section id="planner" className="editorial-section scroll-mt-16">
              <div className="editorial-container space-y-10">
                <header className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end">
                  <div className="lg:col-span-7">
                    <p className="folio-kicker mb-3">{isDe ? "Planen & Drucken" : "Plan & print"}</p>
                    <h2 className="font-serif text-display-md text-foreground font-normal">
                      {isDe ? "Terrarien-Planer & Urlaubsblatt" : "Enclosure Planner & Sitter Sheet"}
                    </h2>
                  </div>
                  <p className="lg:col-span-5 text-body text-muted-foreground max-w-[46ch]">
                    {isDe
                      ? "Prüfe Maße und Grundfläche schematisch oder drucke einen Wochen-Futterplan für deine Urlaubsvertretung."
                      : "Check dimensions and floor area visually or print a weekly feeding plan for your holiday sitter."}
                  </p>
                </header>
                <div className="space-y-8">
                  <EnclosurePlanner />
                  <WeeklyCareSheet />
                </div>
              </div>
            </section>
            <BrumationGuide />
            <section id="arrival" className="editorial-section scroll-mt-16 bg-surface-warm/50">
              <div className="editorial-container grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                <ArrivalTimeline />
                <SexingGuide />
              </div>
            </section>
          </>
        )}

        {activePage === "gesundheit" && (
          <>
            <SubpageHeader
              kicker={isDe ? "Unterseite 04 · Gesundheit & Nachzucht" : "Page 04 · Health & Breeding"}
              title={isDe ? "Warnzeichen, Notfallkarte & Fortpflanzung" : "Warning signs, emergency card & breeding"}
              description={
                isDe
                  ? "Tägliche Kontrolle nach Dringlichkeit, druckbare Notfall-Kurzansicht und wissenschaftliche Hinweise zu Bruttemperatur und Gelegen."
                  : "Daily health triage by severity, printable emergency quick card and notes on incubation temperature and clutches."
              }
              links={[
                { label: isDe ? "Gesundheits-Check" : "Health check", href: "#health" },
                { label: isDe ? "Notfall-Kurzansicht" : "Emergency card", href: "#emergency" },
                { label: isDe ? "Fortpflanzung" : "Reproduction", href: "#reproduction" },
              ]}
              onNavigate={navigateToSection}
            />
            <HealthAmpel />
            <EmergencyCard />
            <Reproduction />
          </>
        )}

        {activePage === "praxis" && (
          <>
            <SubpageHeader
              kicker={isDe ? "Unterseite 05 · Praxis, Artenschutz & Quellen" : "Page 05 · Tools, Conservation & Sources"}
              title={isDe ? "Checklisten, Pflegeprotokoll, Schutzstatus & Studien" : "Checklists, care log, conservation & references"}
              description={
                isDe
                  ? "Lokale Werkzeuge zum Abhaken und Dokumentieren (inkl. CSV-Export), globaler Schutzstatus und die komplette Quellenbibliothek."
                  : "Local tools for tracking and checklists (with CSV export), global conservation status and the full sources library."
              }
              links={[
                { label: isDe ? "Checklisten & Protokoll" : "Tools & log", href: "#tools" },
                { label: isDe ? "Quiz & Glossar" : "Quiz & glossary", href: "#learn" },
                { label: isDe ? "Artenschutz" : "Conservation", href: "#conservation" },
                { label: isDe ? "Quellenbibliothek" : "Sources library", href: "#sources" },
              ]}
              onNavigate={navigateToSection}
            />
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
            <section id="learn" className="editorial-section scroll-mt-16 bg-surface-warm/50">
              <div className="editorial-container space-y-10">
                <header className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end">
                  <div className="lg:col-span-7">
                    <p className="folio-kicker mb-3">{isDe ? "Lernen & Nachschlagen" : "Learn & reference"}</p>
                    <h2 className="font-serif text-display-md text-foreground font-normal">
                      {isDe ? "Wissens-Quiz & Fachbegriff-Glossar" : "Quiz & Glossary"}
                    </h2>
                  </div>
                  <p className="lg:col-span-5 text-body text-muted-foreground max-w-[46ch]">
                    {isDe
                      ? "Teste dein Wissen zu Ernährung, Haltung, Verhalten und Genetik oder schlage wichtige Fachbegriffe kurz nach."
                      : "Test your knowledge of diet, husbandry, behaviour and genetics, or quickly look up key terms."}
                  </p>
                </header>
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  <Quiz />
                  <Glossary />
                </div>
              </div>
            </section>
            <ConservationStatus />
            <SourcesLibrary />
          </>
        )}
      </main>

      <Footer onNavigate={navigateToSection} />
      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigateToSection} />
      <ReadingTools page={activePage} onNavigate={navigateToSection} />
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
