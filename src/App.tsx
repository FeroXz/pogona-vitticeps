import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { TaxonomyCard } from "@/components/TaxonomyCard"
import { InfoSections } from "@/components/InfoSections"
import { CareGuide } from "@/components/CareGuide"
import { ConservationStatus } from "@/components/ConservationStatus"
import { Footer } from "@/components/Footer"
import { GlowCursor } from "@/components/GlowCursor"
import { ThemeProvider } from "@/components/theme-provider"

function App() {
  return (
    <ThemeProvider
      defaultTheme="system"
      storageKey="pogona-theme"
    >
      <div className="min-h-screen bg-[rgb(var(--background))] font-sans antialiased relative">
        <GlowCursor />
        <Header />
        <main>
          <Hero />
          <TaxonomyCard />
          <InfoSections />
          <CareGuide />
          <ConservationStatus />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App