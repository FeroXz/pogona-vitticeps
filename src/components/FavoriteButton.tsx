"use client"

import { useCallback, useEffect, useState } from "react"
import { useLanguage } from "@/i18n/language-provider"
import { isFavorite, toggleFavorite, type FavoriteKind } from "@/lib/favorites"

interface FavoriteButtonProps {
  kind: FavoriteKind
  key: string
  label: string
  className?: string
}

export function FavoriteButton({ kind, key, label, className }: FavoriteButtonProps) {
  const { isDe } = useLanguage()
  const [active, setActive] = useState(() => isFavorite(kind, key))

  // React to changes from other tabs/windows
  useEffect(() => {
    const onChange = () => setActive(isFavorite(kind, key))
    window.addEventListener("pogona-favorites-changed", onChange)
    return () => window.removeEventListener("pogona-favorites-changed", onChange)
  }, [kind, key])

  const onClick = useCallback(() => {
    const lang = isDe ? "de" : "en"
    const next = toggleFavorite(kind, key, label, lang)
    setActive(next)
  }, [kind, key, label, isDe])

  const title = active
    ? (isDe ? "Aus Favoriten entfernen" : "Remove from favorites")
    : (isDe ? "Zu Favoriten hinzufügen" : "Add to favorites")

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={title}
      className={`rounded-full p-1.5 text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors focus-visible:outline-accent ${className || ""}`}
    >
      <svg
        width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
        className={`transition-all duration-200 ease-out ${active ? "fill-accent stroke-accent scale-110" : ""}`}>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3.05 1.56-3.694 3.997C12.362 4.562 11 6.18 11 8.25 11 10.22 13 16 13 16c0 0-1 1-1.5 1.5S11.5 16 11 16c0 0-2-3.78-2-7.75A5.5 5.5 0 0 1 5 7.5c0-2.29 1.51-4.04 3-5.5l0 0c1.49-1.46 3-3.21 3-5.5 0 0 1.49 0 3 5.5 0 2.29 1.51 4.04 3 5.5z" />
      </svg>
      <span className="sr-only">{title}</span>
    </button>
  )
}
