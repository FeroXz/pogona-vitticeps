import { ReadingTools } from "@/components/ReadingTools"
import { lazy, Suspense, useCallback, useEffect, useState } from "react"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { SectionDirectory } from "@/components/SectionDirectory"
import { SubpageHeader } from "@/components/SubpageHeader"
import { BackToTop } from "@/components/BackToTop"
import { Footer } from "@/components/Footer"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider, useLanguage } from "@/i18n/language-provider"

import { resolveRoute } from "@/lib/navigation"

import { linkTo, readLocation, type Lang } from "@/lib/paths"
import { updateHead } from "@/lib/head"

const TaxonomyCard = import.meta.env.SSR
  ? (await import("@/components/TaxonomyCard")).TaxonomyCard
  : lazy(() => import("@/components/TaxonomyCard").then(m => ({ default: m.TaxonomyCard })))
const InfoSections = import.meta.env.SSR
  ? (await import("@/components/InfoSections")).InfoSections
  : lazy(() => import("@/components/InfoSections").then(m => ({ default: m.InfoSections })))
const MorphGuide = import.meta.env.SSR
  ? (await import("@/components/MorphGuide")).MorphGuide
  : lazy(() => import("@/components/MorphGuide").then(m => ({ default: m.MorphGuide })))
const Genetics = import.meta.env.SSR
  ? (await import("@/components/Genetics")).Genetics
  : lazy(() => import("@/components/Genetics").then(m => ({ default: m.Genetics })))
const CareGuide = import.meta.env.SSR
  ? (await import("@/components/CareGuide")).CareGuide
  : lazy(() => import("@/components/CareGuide").then(m => ({ default: m.CareGuide })))
const EnclosurePlanner = import.meta.env.SSR
  ? (await import("@/components/EnclosurePlanner")).EnclosurePlanner
  : lazy(() => import("@/components/EnclosurePlanner").then(m => ({ default: m.EnclosurePlanner })))
const WeeklyCareSheet = import.meta.env.SSR
  ? (await import("@/components/WeeklyCareSheet")).WeeklyCareSheet
  : lazy(() => import("@/components/WeeklyCareSheet").then(m => ({ default: m.WeeklyCareSheet })))
const ConservationStatus = import.meta.env.SSR
  ? (await import("@/components/ConservationStatus")).ConservationStatus
  : lazy(() => import("@/components/ConservationStatus").then(m => ({ default: m.ConservationStatus })))
const HealthAmpel = import.meta.env.SSR
  ? (await import("@/components/HealthAmpel")).HealthAmpel
  : lazy(() => import("@/components/HealthAmpel").then(m => ({ default: m.HealthAmpel })))
const Reproduction = import.meta.env.SSR
  ? (await import("@/components/Reproduction")).Reproduction
  : lazy(() => import("@/components/Reproduction").then(m => ({ default: m.Reproduction })))
const EmergencyCard = import.meta.env.SSR
  ? (await import("@/components/EmergencyCard")).EmergencyCard
  : lazy(() => import("@/components/EmergencyCard").then(m => ({ default: m.EmergencyCard })))
const BrumationGuide = import.meta.env.SSR
  ? (await import("@/components/BrumationGuide")).BrumationGuide
  : lazy(() => import("@/components/BrumationGuide").then(m => ({ default: m.BrumationGuide })))
const ArrivalTimeline = import.meta.env.SSR
  ? (await import("@/components/ArrivalTimeline")).ArrivalTimeline
  : lazy(() => import("@/components/ArrivalTimeline").then(m => ({ default: m.ArrivalTimeline })))
const SexingGuide = import.meta.env.SSR
  ? (await import("@/components/SexingGuide")).SexingGuide
  : lazy(() => import("@/components/SexingGuide").then(m => ({ default: m.SexingGuide })))
const InteractiveChecklists = import.meta.env.SSR
  ? (await import("@/components/InteractiveChecklists")).InteractiveChecklists
  : lazy(() => import("@/components/InteractiveChecklists").then(m => ({ default: m.InteractiveChecklists })))
const CareLog = import.meta.env.SSR
  ? (await import("@/components/CareLog")).CareLog
  : lazy(() => import("@/components/CareLog").then(m => ({ default: m.CareLog })))
const Quiz = import.meta.env.SSR
  ? (await import("@/components/Quiz")).Quiz
  : lazy(() => import("@/components/Quiz").then(m => ({ default: m.Quiz })))
const Glossary = import.meta.env.SSR
  ? (await import("@/components/Glossary")).Glossary
  : lazy(() => import("@/components/Glossary").then(m => ({ default: m.Glossary })))
const SourcesLibrary = import.meta.env.SSR
  ? (await import("@/components/SourcesLibrary")).SourcesLibrary
  : lazy(() => import("@/components/SourcesLibrary").then(m => ({ default: m.SourcesLibrary })))
const GlobalSearch = import.meta.env.SSR
  ? (await import("@/components/GlobalSearch")).GlobalSearch
  : lazy(() => import("@/components/GlobalSearch").then(m => ({ default: m.GlobalSearch })))
const NoteSearch = import.meta.env.SSR
  ? (await import("@/components/FieldNotes")).NoteSearch
  : lazy(() => import("@/components/FieldNotes").then(m => ({ default: m.NoteSearch })))
const FoodComparison = import.meta.env.SSR
  ? (await import("@/components/FoodComparison")).FoodComparison
  : lazy(() => import("@/components/FoodComparison").then(m => ({ default: m.FoodComparison })))
const AnimalDashboard = import.meta.env.SSR
  ? (await import("@/components/AnimalDashboard")).AnimalDashboard
  : lazy(() => import("@/components/AnimalDashboard").then(m => ({ default: m.AnimalDashboard })))
const LampTracker = import.meta.env.SSR
  ? (await import("@/components/LampTracker")).LampTracker
  : lazy(() => import("@/components/LampTracker").then(m => ({ default: m.LampTracker })))
const FavoritesPage = import.meta.env.SSR
  ? (await import("@/components/FavoritesPage")).FavoritesPage
  : lazy(() => import("@/components/FavoritesPage").then(m => ({ default: m.FavoritesPage })))

function AppContent({ initialHash }: { initialHash: string }) {
  const { isDe, lang, setLang } = useLanguage()
  const [locationHash, setLocationHash] = useState(initialHash)
  const { page, chapter, detail, target } = resolveRoute(locationHash)
  const activePage = page.id
  const id = chapter[0]
  // Keep visited forms mounted within a section without loading unrelated tools up front.
  const [visited, setVisited] = useState<Set<string>>(() => new Set([id]))
  const changeChapter = useCallback((hash: string) => {
    const next = resolveRoute(hash)
    setVisited(previous => {
      const keys = new Set<string>([next.chapter[0]])
      for (const [key] of next.page.chapters) if (previous.has(key)) keys.add(key)
      return keys
    })
    setLocationHash(hash)
  }, [])
  const mounted = (key: string) => visited.has(key)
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
    const route = resolveRoute(href)
    const next = linkTo(href, lang)
    if (location.pathname + location.search + location.hash !== next) history.pushState(null, "", next)
    changeChapter(route.href)
    setRevision(n => n + 1)
  }, [lang, changeChapter])

  useEffect(() => {
    const sync = () => {
      const current = readLocation(window.location)
      if (current.lang) setLang(current.lang)
      changeChapter(current.hash)
      setSearchOpen(false)
    }
    window.addEventListener("hashchange", sync)
    window.addEventListener("popstate", sync)
    return () => {
      window.removeEventListener("hashchange", sync)
      window.removeEventListener("popstate", sync)
    }
  }, [setLang, changeChapter])

  useEffect(() => {
    const next = linkTo(locationHash, lang)
    if (location.pathname + location.search + location.hash !== next) history.replaceState(null, "", next)
    updateHead(id, lang)
  }, [id, lang, locationHash])

  useEffect(() => {
    if (!detail && revision === 0 && locationHash === initialHash && target === id) return
    let observer: MutationObserver | undefined
    const focusTarget = () => {
      const match = detail && id === "diet" ? "food-check"
        : detail && id === "conditions" ? "biology-" + detail
        : detail && id === "behavior" ? "behavior-" + detail
        : detail && id === "morphs" ? "guide-title"
        : target === "directory" || target === "genetic-results" ? target : ""
      if (match && !document.getElementById(match) && document.getElementById("chapter-loading")) {
        observer ??= new MutationObserver(focusTarget)
        observer.observe(document.getElementById("main-content")!, { subtree: true, childList: true })
        return
      }
      observer?.disconnect()
      const el = document.getElementById(match) ?? document.getElementById("main-content")
      if (!el) return
      if (el instanceof HTMLDetailsElement) el.open = true
      el.tabIndex = -1
      el.focus({ preventScroll: true })
      if (match) el.scrollIntoView({ behavior: "instant", block: "start" })
      else window.scrollTo({ top: 0, behavior: "instant" })
    }
    const frame = requestAnimationFrame(focusTarget)
    return () => { cancelAnimationFrame(frame); observer?.disconnect() }
  }, [locationHash, revision, id, detail, target, initialHash])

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
          <Suspense fallback={<p role="status" id="chapter-loading" className="editorial-container py-8">{isDe ? "Kapitel wird geladen …" : "Loading chapter…"}</p>}>
          <div className="chapter-body">
            {id === "taxonomy" && <TaxonomyCard />}
            {(activePage === "ernaehrung" || ["habitat", "biology", "behavior", "routine", "conditions"].includes(id)) &&
              <InfoSections key={locationHash + revision} chapter={id} detail={detail} />}
            {activePage === "genetik" && <>
              {mounted("genetics") && <div hidden={id !== "genetics"}>
                <Genetics onProfile={name => navigateToSection("#morphs?item=" + encodeURIComponent(name))} />
              </div>}
              {["morphs", "inheritance", "morph-traits"].includes(id) &&
                <MorphGuide chapter={id} guide={{ name: detail || "Hypo", key: locationHash + revision }} />}
              {id === "reproduction" && <Reproduction />}
            </>}
            {["care", "lighting", "climate", "substrate", "standards", "hygiene"].includes(id) && <CareGuide key={id} chapter={id} />}
            {id === "compare" && <FoodComparison />}
            {id === "brumation" && <BrumationGuide />}
            {id === "health" && <HealthAmpel />}
            {id === "emergency" && <EmergencyCard />}
            {id === "conservation" && <ConservationStatus />}
            {id === "sources" && <SourcesLibrary />}
            {activePage === "meine-tiere" && <div className="editorial-container py-7">
              {mounted("care-log") && <div hidden={id !== "care-log"}><CareLog /></div>}
              {mounted("dashboard") && <div hidden={id !== "dashboard"} id="dashboard"><AnimalDashboard /></div>}
              {mounted("planner") && <div hidden={id !== "planner"} id="planner"><EnclosurePlanner /></div>}
              {mounted("lampen") && <div hidden={id !== "lampen"} id="lampen"><LampTracker /></div>}
              {mounted("sitter") && <div hidden={id !== "sitter"}><WeeklyCareSheet /></div>}
              {mounted("tools") && <div hidden={id !== "tools"} id="tools"><InteractiveChecklists /></div>}
            </div>}
            {["arrival", "sexing", "quiz", "glossary", "notes", "favorites"].includes(id) &&
              <div className="editorial-container py-8 max-w-4xl">
                {id === "arrival" && <ArrivalTimeline />}
                {id === "sexing" && <SexingGuide />}
                {id === "quiz" && <Quiz />}
                {id === "glossary" && <Glossary />}
                {id === "notes" && <NoteSearch />}
                {id === "favorites" && <FavoritesPage />}
              </div>}
          </div>
          </Suspense>
        </>}
      </main>

      <Footer onNavigate={navigateToSection} />
      {searchOpen && <Suspense fallback={<span role="status" className="sr-only">{isDe ? "Suche wird geladen" : "Loading search"}</span>}>
        <GlobalSearch open onClose={() => setSearchOpen(false)} onNavigate={navigateToSection} />
      </Suspense>}
      <ReadingTools page={page} onNavigate={navigateToSection} />
      <BackToTop />
    </div>
  )
}

function App({ initialHash, lang }: { initialHash: string, lang: Lang }) {
  return (
    <ThemeProvider defaultTheme="system" storageKey="pogona-theme">
      <LanguageProvider initial={lang}>
        <AppContent initialHash={initialHash} />
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
