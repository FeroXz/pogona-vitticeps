import { linkTo } from "@/lib/paths"
import { ArrowUpRight } from "lucide-react"
import { pages } from "@/lib/navigation"
import { useLanguage } from "@/i18n/language-provider"

export function SectionDirectory() {
  const { lang, isDe } = useLanguage()
  return (
    <section id="directory" className="bg-surface-warm/60 py-10 sm:py-16">
      <div className="editorial-container">
        <h2 className="font-serif text-display-md mb-6">{isDe ? "Themen im Überblick" : "Browse the guide"}</h2>
        <div className="grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {pages.slice(1).map((page, i) => (
            <section key={page.id} className="border-t border-border pt-3">
              <h3><a href={linkTo("#/" + page.id, lang)} className="flex items-center gap-3 hover:text-accent font-serif text-heading-lg">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                {page[lang]}<ArrowUpRight size={18} className="ml-auto" aria-hidden="true" />
              </a></h3>
              <div className="flex flex-wrap gap-x-4 mt-2 text-body-sm text-muted-foreground">
                {page.chapters.map(([id, de, en]) => <a key={id} href={linkTo("#" + id, lang)}
                  className="py-2 hover:underline hover:text-accent">{isDe ? de : en}</a>)}
              </div>
            </section>
          ))}
          <a href={linkTo("#emergency", lang)} className="border-t border-accent py-4 text-accent">
            <h3 className="font-serif text-heading-lg">{isDe ? "Notfallkarte" : "Emergency card"}</h3>
            <p className="text-body-sm mt-2">{isDe ? "Warnzeichen, Anruf in der Tierklinik und Transport" : "Warning signs, calling the vet and transport"}</p>
          </a>
        </div>
      </div>
    </section>
  )
}
