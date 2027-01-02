import { ChevronRight } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"
import { resolveRoute, type pages, type Chapter } from "@/lib/navigation"

export function SubpageHeader({ page, active, onNavigate }: {
  page: typeof pages[number], active: Chapter, onNavigate: (href: string) => void
}) {
  const { lang, isDe } = useLanguage()
  const current = page.chapters.find(([id]) => id === active) ?? page.chapters[0]
  const label = isDe ? 1 : 2
  return (
    <header className="border-b border-border bg-surface-warm/60 py-5 sm:py-7 print:hidden">
      <div className="editorial-container">
        <div className="flex items-center gap-2 text-caption text-muted-foreground">
          <a className="hover:underline" href="#/">{isDe ? "Startseite" : "Home"}</a>
          <ChevronRight size={14} aria-hidden="true" />
          <span>{page[lang]}</span>
        </div>
        <h1 className="font-serif text-display-md leading-tight mt-2 mb-4">{current[label]}</h1>
        <nav className="chapter-links" aria-label={isDe ? "Kapitel in diesem Bereich" : "Chapters in this section"}>
          {page.chapters.map(([id, de, en]) => (
            <a key={id} href={resolveRoute("#" + id).href} aria-current={active === id ? "page" : undefined}
              onClick={e => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                e.preventDefault()
                onNavigate("#" + id)
              }}>{isDe ? de : en}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
