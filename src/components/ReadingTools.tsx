import { useEffect, useRef } from "react"
import { List, TriangleAlert } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"
import type { PageId } from "./SectionDirectory"

const chapters = {
  overview: [["taxonomy", "Steckbrief", "Facts"], ["directory", "Kapitel", "Chapters"]],
  naturgeschichte: [["habitat", "Lebensraum", "Habitat"], ["diet", "Ernährung", "Diet"], ["behavior", "Verhalten", "Behavior"], ["biology", "Biologie", "Biology"]],
  genetik: [["genetics", "Genetik-Rechner", "Calculator"], ["morphs", "Morphenlexikon", "Morphs"], ["inheritance", "Kreuzungsschema", "Punnett square"], ["morph-traits", "Merkmale", "Traits"]],
  haltung: [["care", "Haltung", "Husbandry"], ["planner", "Planer", "Planner"], ["sitter", "Urlaubsblatt", "Sitter sheet"], ["brumation", "Winterruhe", "Brumation"], ["arrival", "Einzug", "Arrival"]],
  gesundheit: [["health", "Warnzeichen", "Warning signs"], ["emergency", "Notfallkarte", "Emergency"], ["reproduction", "Fortpflanzung", "Breeding"]],
  praxis: [["tools", "Checklisten", "Checklists"], ["care-log", "Pflegeprotokoll", "Care log"], ["quiz", "Quiz", "Quiz"], ["glossary", "Glossar", "Glossary"], ["conservation", "Artenschutz", "Conservation"], ["sources", "Quellen", "Sources"]],
}

export function ReadingTools({ page, onNavigate }: { page: PageId, onNavigate: (href: string) => void }) {
  const { isDe } = useLanguage()
  const progress = useRef<HTMLDivElement>(null)
  const menu = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - innerHeight
      if (progress.current) progress.current.style.transform = "scaleX(" + Math.max(0, Math.min(1, scrollY / (height || 1))) + ")"
    }
    function close(e: Event) {
      if (menu.current?.open && !menu.current.contains(e.target as Node)) menu.current.open = false
    }
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    window.addEventListener("scroll", update, { passive: true })
    document.addEventListener("pointerdown", close)
    document.addEventListener("focusin", close)
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", update)
      document.removeEventListener("pointerdown", close)
      document.removeEventListener("focusin", close)
    }
  }, [])
  return <>
    <div aria-hidden="true" ref={progress} className="fixed top-0 inset-x-0 h-1 origin-left bg-accent z-50 pointer-events-none print:hidden" />
    <div className="fixed bottom-4 left-3 z-30 flex gap-2 print:hidden">
      <details ref={menu} onKeyDown={e => {
        if (e.key === "Escape" && menu.current) {
          menu.current.open = false
          menu.current.querySelector("summary")?.focus()
        }
      }}>
        <summary className="cursor-pointer list-none rounded-full border border-border bg-surface shadow-md p-3" aria-label={isDe ? "Kapitelmenü" : "Chapter menu"}><List size={18} /></summary>
        <nav aria-label={isDe ? "Auf dieser Seite" : "On this page"} className="absolute left-0 bottom-14 w-60 max-h-[60dvh] overflow-auto rounded-xl border border-border bg-surface p-2 shadow-lg">
          {chapters[page].map(([id, de, en]) => <button key={id} className="block p-3 text-left w-full hover:bg-surface-warm" onClick={() => {
            if (menu.current) menu.current.open = false
            onNavigate("#" + id)
          }}>{isDe ? de : en}</button>)}
        </nav>
      </details>
      <button className="flex items-center gap-2 rounded-full bg-surface border border-accent text-accent px-3 text-body-sm shadow-md" onClick={() => onNavigate("#emergency")}>
        <TriangleAlert size={16} aria-hidden="true" />{isDe ? "Notfall" : "Emergency"}
      </button>
    </div>
  </>
}
