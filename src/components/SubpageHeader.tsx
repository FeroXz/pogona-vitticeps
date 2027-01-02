import { ArrowLeft } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"

interface SubpageLink {
  label: string
  href: string
}

interface SubpageHeaderProps {
  kicker: string
  title: string
  description: string
  links?: SubpageLink[]
  onNavigate: (href: string) => void
}

export function SubpageHeader({ kicker, title, description, links = [], onNavigate }: SubpageHeaderProps) {
  const { isDe } = useLanguage()

  return (
    <div className="bg-surface-warm/60 border-b border-border py-10 sm:py-12 print:hidden">
      <div className="editorial-container">
        <button
          type="button"
          onClick={() => onNavigate("#/")}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground hover:text-accent transition-colors mb-5"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isDe ? "Zurück zur Übersicht" : "Back to overview"}</span>
        </button>

        <div className="grid lg:grid-cols-12 gap-5 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="folio-kicker mb-2 text-accent">{kicker}</p>
            <h1 className="font-serif text-display-md text-foreground font-normal leading-tight">
              {title}
            </h1>
          </div>
          <p className="lg:col-span-5 text-body text-muted-foreground max-w-[46ch]">
            {description}
          </p>
        </div>

        {links.length > 0 && (
          <div className="mt-6 pt-4 border-t border-border/70 flex flex-wrap gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
                  e.preventDefault()
                  onNavigate(link.href)
                }}
                className="rounded-full border border-foreground/20 bg-surface px-3.5 py-1.5 text-body-sm text-foreground hover:border-accent hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
