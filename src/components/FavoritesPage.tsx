"use client"

import { useCallback, useEffect, useState } from "react"
import { useLanguage } from "@/i18n/language-provider"
import { linkTo } from "@/lib/paths"
import { resolveRoute } from "@/lib/navigation"
import { clearFavorites, getFavorites, type FavoriteEntry } from "@/lib/favorites"
import { FavoriteButton } from "./FavoriteButton"

function groupByKind(entries: FavoriteEntry[]) {
  const byKind: Record<string, FavoriteEntry[]> = {}
  for (const e of entries) {
    if (!byKind[e.kind]) byKind[e.kind] = []
    byKind[e.kind].push(e)
  }
  return byKind
}

const kindLabels: Record<string, [string, string]> = {
  morph: ["Morphen", "Morphs"],
  chapter: ["Kapitel", "Chapters"],
  food: ["Futtermittel", "Foods"],
}

export function FavoritesPage() {
  const { lang, isDe } = useLanguage()
  const [entries, setEntries] = useState<FavoriteEntry[]>(() => getFavorites())

  useEffect(() => {
    const onChange = () => setEntries(getFavorites())
    window.addEventListener("pogona-favorites-changed", onChange)
    return () => window.removeEventListener("pogona-favorites-changed", onChange)
  }, [])

  const byKind = groupByKind(entries)

  const removeFavorite = useCallback((kind: string, key: string) => {
    const next = entries.filter((e) => !(e.kind === kind && e.key === key))
    setEntries(next)
    try { localStorage.setItem("pogona-favorites-v1", JSON.stringify(next)) } catch { /* ignore */ }
    try { window.dispatchEvent(new Event("pogona-favorites-changed")) } catch { /* ignore */ }
  }, [entries])

  const empty = entries.length === 0

  return (
    <section className="editorial-container py-8 space-y-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
        <h3 className="font-serif text-heading-lg text-foreground">
          {isDe ? "Favoriten & Merkliste" : "Favorites & bookmarks"}
        </h3>
        <p className="font-mono text-[11px] text-muted-foreground tabular">
          {isDe ? "Morphen, Kapitel und Futtermittel merken" : "Save morphs, chapters and foods"}
        </p>
      </div>

      {empty ? (
        <div className="border border-border rounded-xl bg-surface p-8 sm:p-12 text-center">
          <p className="folio-kicker mb-3">{isDe ? "Noch keine Favoriten" : "No favorites yet"}</p>
          <p className="text-body text-muted-foreground leading-relaxed max-w-[60ch] mx-auto">
            {isDe
              ? "Klicke auf das Herz-Symbol bei einer Morphe, einem Kapitel oder einem Futtermittel, um es hier zu merken. Favoriten bleiben auf deinem Gerät gespeichert."
              : "Tap the heart icon next to a morph, chapter or food to save it here. Favorites stay on your device."}
          </p>
          {isDe ? (
            <p className="mt-4 text-body-sm text-muted-foreground">Tipp: Im Morphenlexikon, bei den Kapiteln und im Futtervergleich findest du Herz-Symbole zum Merken.</p>
          ) : (
            <p className="mt-4 text-body-sm text-muted-foreground">Tip: Heart icons appear in the morph guide, chapter pages and food comparison.</p>
          )}
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(byKind).map(([kind, items]) => {
              const [labelDe, labelEn] = kindLabels[kind] ?? [kind, kind]
              return (
                <section key={kind} className="border border-border rounded-xl p-5 sm:p-6 bg-surface-warm/50">
                  <div className="flex items-baseline justify-between gap-2 mb-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                      {isDe ? labelDe : labelEn}
                    </p>
                    <span className="font-mono text-data-sm font-medium tabular">{items.length}</span>
                  </div>
                  <ul className="space-y-2">
                    {items.map((item) => {
                      const route = resolveRoute("#" + item.key)
                      const isMorph = item.kind === "morph"
                      const href = isMorph
                        ? linkTo("#morphs?item=" + encodeURIComponent(item.key), lang)
                        : chapterPathFor(item.key, lang)
                      const targetId = isMorph ? "guide-title" : route.target === "directory" ? "directory" : route.target
                      return (
                        <li key={item.key} className="flex items-center gap-3 py-2 border-b border-border/60 last:border-b-0">
                          <FavoriteButton kind={item.kind as any} key={item.key} label={item.label} className="shrink-0" />
                          <a
                            href={href}
                            className={`flex-1 min-w-0 text-body-sm ${targetId ? "hover:text-accent" : "text-muted-foreground"}`}
                            title={item.label}
                          >
                            {item.label}
                          </a>
                          <button
                            type="button"
                            onClick={() => removeFavorite(item.kind, item.key)}
                            className="p-1 text-muted-foreground hover:text-accent shrink-0"
                            aria-label={isDe ? "Entfernen" : "Remove"}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M3 6h18M18 6l2 4M6 6l2 4M13 18h-8L8 6h8z" />
                            </svg>
                            <span className="sr-only">{isDe ? "Entfernen" : "Remove"}</span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </section>
              )
            })}
          </div>

          <div className="mt-6 flex justify-between items-center">
            <button
              type="button"
              onClick={() => {
                if (window.confirm(isDe ? "Alle Favoriten löschen?" : "Delete all favorites?")) clearFavorites()
              }}
              className="text-body-sm text-accent underline underline-offset-4 hover:text-accent/80"
            >
              {isDe ? "Alle Favoriten löschen" : "Delete all favorites"}
            </button>
            <p className="text-caption text-muted-foreground">
              {isDe ? `Gespeichert auf deinem Gerät (localStorage).` : `Stored on your device (localStorage).`}
            </p>
          </div>
        </>
      )}
    </section>
  )
}

function chapterPathFor(chapterId: string, lang: "de" | "en"): string {
  return linkTo("#" + chapterId, lang)
}
