import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useLang } from '../i18n/Lang'

// This site sets no tracking or advertising cookies; it only stores language, saved cars and your latest search on your device.
export default function CookieNotice() {
  const { L } = useLang()
  const [show, setShow] = useState(false)
  useEffect(() => {
    try { setShow(!localStorage.getItem('arwe_notice')) } catch { setShow(false) }
  }, [])
  const close = () => {
    try { localStorage.setItem('arwe_notice', '1') } catch { /* ignore */ }
    setShow(false)
  }
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} className="no-print fixed bottom-4 left-4 right-4 z-[60] mx-auto max-w-xl rounded-xl border border-asphalt-600 bg-asphalt-900 p-5 text-white shadow-2xl" role="dialog" aria-label={L('Hinweis zum Speicher', 'Storage notice')}>
          <p className="text-[15px] leading-relaxed text-asphalt-200">
            {L('Wir nutzen keine Tracking- oder Werbe-Cookies. Auf Ihrem Gerät speichern wir nur Ihre Sprache, gemerkte Fahrzeuge und Ihre letzte Suche.', 'We use no tracking or advertising cookies. We only store your language, saved cars and your latest search on your device.')}{' '}
            <Link to="/datenschutz" className="underline hover:text-sign-500">{L('Mehr erfahren', 'Learn more')}</Link>
          </p>
          <button onClick={close} className="btn-sign mt-4 !py-2.5">{L('Verstanden', 'Got it')}</button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
