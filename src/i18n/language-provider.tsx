"use client"

import * as React from "react"
import { createContext, useContext, useEffect, useState, useCallback } from "react"

export type Language = "de" | "en"

interface LanguageContextType {
  lang: Language
  setLang: (lang: Language) => void
  toggleLang: () => void
  isDe: boolean
}

const STORAGE_KEY = "pogona-lang"

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

function getInitialLanguage(): Language {
  if (typeof window === "undefined") return "de"
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === "en" || stored === "de") return stored
  } catch {
    // Ignore storage access errors
  }
  return "de"
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage)

  const setLang = useCallback((next: Language) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage access errors
    }
  }, [])

  const toggleLang = useCallback(() => {
    setLang(lang === "de" ? "en" : "de")
  }, [lang, setLang])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === "de"
        ? "Pogona vitticeps — Naturkundlicher Feldführer"
        : "Pogona vitticeps — Naturalist Field Guide"
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, isDe: lang === "de" }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
