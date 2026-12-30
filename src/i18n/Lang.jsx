import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const Ctx = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('arwe_lang') || (navigator.language?.startsWith('de') ? 'de' : 'en')
    } catch {
      return 'de'
    }
  })
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('arwe_lang', lang) } catch { /* ignore */ }
  }, [lang])

  const locale = lang === 'de' ? 'de-DE' : 'en-GB'
  // L('Deutscher Text', 'English text')
  const L = useCallback((de, en) => (lang === 'de' ? de : en), [lang])
  const money = useCallback((n) => new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(n), [locale])
  const fmtDate = useCallback((d, opts) => new Intl.DateTimeFormat(locale, opts || { dateStyle: 'medium' }).format(d), [locale])

  return <Ctx.Provider value={{ lang, setLang, L, money, fmtDate }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)
