import { edition } from "@/lib/edition"
import { linkTo } from "@/lib/paths"
import { ChevronRight } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"
import { type pages, type Chapter } from "@/lib/navigation"

export function SubpageHeader({ page, active, onNavigate }: {
  page: typeof pages[number], active: Chapter, onNavigate: (href: string) => void
}) {
  const { lang, isDe } = useLanguage()
  const current = page.chapters.find(([id]) => id === active) ?? page.chapters[0]
  const label = isDe ? 1 : 2
  return (
    <header className="border-b border-border bg-surface-warm/60 py-5 sm:py-7 print:hidden">
      <div className="editorial-container">
        <div className="flex flex-wrap items-center gap-2 text-caption text-muted-foreground">
          <a className="hover:underline" href={linkTo("#/", lang)}>{isDe ? "Startseite" : "Home"}</a>
          <ChevronRight size={14} aria-hidden="true" />
          <span>{page[lang]}</span>
          <span className="ml-auto">{isDe ? "Ausgabe" : "Edition"} <time dateTime={edition}>
            {isDe ? edition.split("-").reverse().join(".") : edition}
          </time></span>
        </div>
        <h1 className="font-serif text-display-md leading-tight mt-2 mb-4">{current[label]}</h1>
        <nav className="chapter-links" aria-label={isDe ? "Kapitel in diesem Bereich" : "Chapters in this section"}>
          {page.chapters.map(([id, de, en]) => (
            <a key={id} href={linkTo("#" + id, lang)} aria-current={active === id ? "page" : undefined}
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
