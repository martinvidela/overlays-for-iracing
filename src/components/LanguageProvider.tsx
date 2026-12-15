import { useEffect, useState, type ReactNode } from 'react'
import {
  LanguageContext,
  STORAGE_KEY,
  TRANSLATIONS,
  type Language,
} from '../i18n'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored === 'es' || stored === 'en' ? stored : 'en'
    } catch {
      return 'en'
    }
  })

  const setLang = (next: Language) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage write errors in restricted privacy modes
    }
  }

  const t = TRANSLATIONS[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
  }, [lang, t.meta.title])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
