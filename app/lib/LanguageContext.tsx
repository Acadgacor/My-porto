"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { dictionaries, type Dictionary } from "./data"

export type Locale = "id" | "en"

interface LanguageContextType {
  lang: Locale
  setLang: (lang: Locale) => void
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Locale>("id")
  const [mounted, setMounted] = useState(false)

  // Load language from localStorage if you want it to persist
  useEffect(() => {
    setMounted(true)
    const savedLang = localStorage.getItem("portfolio_lang") as Locale
    if (savedLang && (savedLang === "id" || savedLang === "en")) {
      setLang(savedLang)
    }
  }, [])

  const handleSetLang = (newLang: Locale) => {
    setLang(newLang)
    localStorage.setItem("portfolio_lang", newLang)
  }

  // Prevent hydration mismatch by returning null or a generic state until mounted,
  // but for a smooth SPA, returning default ID is fine, and we rely on useEffect for Client Component.
  const t = mounted ? dictionaries[lang] : dictionaries["id"]

  return (
    <LanguageContext.Provider value={{ lang, setLang: handleSetLang, t }}>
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
